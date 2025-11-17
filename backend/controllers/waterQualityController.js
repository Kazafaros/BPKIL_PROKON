import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const dataPath = path.join(__dirname, '../data/water_quality_data.json')

let waterQualityData = { records: [], historical: {} }
try {
  const raw = fs.readFileSync(dataPath, 'utf-8')
  waterQualityData = JSON.parse(raw)
} catch (error) {
  console.error('Failed to load water quality data file:', error.message)
}

const parameterWeights = {
  Salinitas: 0.15,
  Kecerahan: 0.15,
  DO: 0.2,
  TSS: 0.2,
  Amonia: 0.15,
  Ortofosfat: 0.15
}

const regressionCoefficients = {
  Salinitas: -0.176144,
  Kecerahan: -0.185085,
  DO: 1.927017,
  TSS: -0.306889,
  Amonia: 0.405462,
  Ortofosfat: 0.000046
}
const regressionIntercept = 90.71

const kategoriMutu = (value) => {
  if (value >= 90) return 'Sangat Baik'
  if (value >= 75) return 'Baik'
  if (value >= 60) return 'Sedang'
  if (value >= 25) return 'Buruk'
  return 'Sangat Buruk'
}

const calculateScore = (parameter, nilai, nilaiOptimal) => {
  if (nilai === undefined || nilaiOptimal === undefined || nilaiOptimal === 0) return null

  if (parameter === 'TSS') {
    return Math.min(100, (nilaiOptimal / nilai) * 100)
  }

  return Math.min(100, (nilai / nilaiOptimal) * 100)
}

const calculateStatus = (nilai, nilaiOptimal) => {
  if (nilai === undefined || nilaiOptimal === undefined) return '-'
  return nilai > nilaiOptimal ? 'Melebihi Baku Mutu' : 'Di Bawah Baku Mutu'
}

const calculateWQIFromParameters = (parameters) => {
  const results = []
  let totalWeighted = 0
  let totalWeight = 0

  Object.entries(parameters).forEach(([parameter, detail]) => {
    if (!parameterWeights[parameter]) return

    const score = calculateScore(parameter, detail.nilai, detail.nilaiOptimal)
    if (score !== null) {
      const weight = parameterWeights[parameter]
      const weighted = score * weight
      totalWeighted += weighted
      totalWeight += weight

      results.push({
        parameter,
        nilai: detail.nilai,
        nilaiOptimal: detail.nilaiOptimal,
        satuan: detail.satuan,
        skorMutu: Math.round(score * 100) / 100,
        weight,
        weighted: Math.round(weighted * 100) / 100,
        status: calculateStatus(detail.nilai, detail.nilaiOptimal)
      })
    }
  })

  const wqiRaw = totalWeight > 0 ? totalWeighted / totalWeight : 0
  const wqi = Math.round(wqiRaw * 100) / 100

  return {
    parameters: results,
    wqi,
    kategori: kategoriMutu(wqi)
  }
}

const linearRegression = (x, y) => {
  if (x.length !== y.length || x.length === 0) return { slope: 0, intercept: y[0] || 0 }

  let sumX = 0
  let sumY = 0
  let sumXY = 0
  let sumXX = 0

  for (let i = 0; i < x.length; i++) {
    sumX += x[i]
    sumY += y[i]
    sumXY += x[i] * y[i]
    sumXX += x[i] * x[i]
  }

  const denominator = (x.length * sumXX) - (sumX * sumX)
  const slope = denominator === 0 ? 0 : ((x.length * sumXY) - (sumX * sumY)) / denominator
  const intercept = (sumY - slope * sumX) / x.length

  return { slope, intercept }
}

const getParameterDetail = (lokasi, parameter) => {
  const byLocation = waterQualityData.records.find(
    rec => rec.lokasi === lokasi && rec.parameters && rec.parameters[parameter]
  )
  if (byLocation) {
    return byLocation.parameters[parameter]
  }

  const fallback = waterQualityData.records.find(
    rec => rec.parameters && rec.parameters[parameter]
  )
  return fallback ? fallback.parameters[parameter] : null
}

const getOptimalValue = (lokasi, parameter) => {
  const detail = getParameterDetail(lokasi, parameter)
  return detail ? detail.nilaiOptimal : null
}

export const calculateWQI = (req, res) => {
  try {
    const { parameters, lokasi, tahun } = req.body
    let sourceParameters = parameters

    if ((!sourceParameters || Object.keys(sourceParameters).length === 0) && lokasi && tahun) {
      const record = waterQualityData.records.find(rec => rec.lokasi === lokasi && rec.tahun === tahun)
      if (!record) {
        return res.status(404).json({
          success: false,
          message: `Data untuk ${lokasi} tahun ${tahun} tidak ditemukan`
        })
      }
      sourceParameters = record.parameters
    }

    if (!sourceParameters || Object.keys(sourceParameters).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Parameter kualitas air tidak ditemukan'
      })
    }

    const result = calculateWQIFromParameters(sourceParameters)

    res.json({
      success: true,
      data: result
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const predictWQI = (req, res) => {
  try {
    const {
      lokasi = 'Pantai Palm Cibeureum',
      years = [2026, 2027, 2028, 2029, 2030],
      historicalData
    } = req.body

    const historical = historicalData || waterQualityData.historical[lokasi]
    if (!historical) {
      return res.status(404).json({
        success: false,
        message: `Data historis untuk ${lokasi} tidak ditemukan`
      })
    }

    const baseYears = historical.years || []
    const baseIndices = baseYears.map((_, idx) => idx)
    const predictions = years.map(targetYear => {
      const futureIndex = baseYears.length > 0 ? targetYear - baseYears[0] : 0
      const predictedParameters = {}

      Object.keys(parameterWeights).forEach(param => {
        const values = historical[param]
        if (values && values.length > 0) {
          const { slope, intercept } = linearRegression(baseIndices, values)
          predictedParameters[param] = Math.max(0, intercept + slope * futureIndex)
        }
      })

      const parameterInput = {}
      Object.entries(predictedParameters).forEach(([param, value]) => {
        const meta = getParameterDetail(lokasi, param)
        parameterInput[param] = {
          nilai: value,
          nilaiOptimal: meta ? meta.nilaiOptimal : null,
          satuan: meta ? meta.satuan : ''
        }
      })

      const { wqi, kategori } = calculateWQIFromParameters(parameterInput)
      const yearIndex = baseYears.length > 0 ? futureIndex - baseIndices[baseIndices.length - 1] : 0

      return {
        tahun: targetYear,
        wqi,
        kategori,
        confidence: Math.max(70, Math.min(99, 95 - (yearIndex * 2))),
        parameters: Object.entries(parameterInput).map(([param, detail]) => ({
          parameter: param,
          nilai: Math.round((detail.nilai || 0) * 100) / 100,
          nilaiOptimal: detail.nilaiOptimal,
          satuan: detail.satuan || ''
        }))
      }
    })

    res.json({
      success: true,
      data: predictions
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const getDataKualitasAir = (req, res) => {
  try {
    const { lokasi, tahun } = req.query

    let filtered = waterQualityData.records

    if (lokasi) {
      const keyword = lokasi.toLowerCase()
      filtered = filtered.filter(rec => rec.lokasi.toLowerCase().includes(keyword))
    }

    if (tahun) {
      const yearInt = parseInt(tahun, 10)
      filtered = filtered.filter(rec => rec.tahun === yearInt)
    }

    const enriched = filtered.map(record => {
      const summary = calculateWQIFromParameters(record.parameters)
      return {
        ...record,
        summary: {
          wqi: summary.wqi,
          kategori: summary.kategori
        },
        parametersDetail: summary.parameters
      }
    })

    res.json({
      success: true,
      count: enriched.length,
      data: enriched
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const getOLAPData = (req, res) => {
  try {
    const { lokasi, parameter, tahun } = req.query
    const results = []

    const targetLocations = lokasi
      ? Object.keys(waterQualityData.historical).filter(loc => loc.toLowerCase().includes(lokasi.toLowerCase()))
      : Object.keys(waterQualityData.historical)

    targetLocations.forEach(loc => {
      const historical = waterQualityData.historical[loc]
      if (!historical) return

      const years = historical.years || []
      if (parameter) {
        const values = historical[parameter]
        if (!values) return
        years.forEach((yr, idx) => {
          if (tahun && parseInt(tahun, 10) !== yr) return
          results.push({
            tahun: yr,
            lokasi: loc,
            parameter,
            nilai: values[idx]
          })
        })
      } else {
        Object.keys(parameterWeights).forEach(param => {
          const values = historical[param]
          if (!values) return
          years.forEach((yr, idx) => {
            if (tahun && parseInt(tahun, 10) !== yr) return
            results.push({
              tahun: yr,
              lokasi: loc,
              parameter: param,
              nilai: values[idx]
            })
          })
        })
      }
    })

    const cleanResults = results.filter(item => item.nilai !== undefined && item.nilai !== null)
    const average = cleanResults.length > 0
      ? Math.round((cleanResults.reduce((sum, item) => sum + item.nilai, 0) / cleanResults.length) * 100) / 100
      : 0

    res.json({
      success: true,
      count: cleanResults.length,
      data: cleanResults,
      average
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

