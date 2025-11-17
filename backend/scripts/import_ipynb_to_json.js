import fs from 'fs'
import path from 'path'

const repoRoot = path.resolve(new URL(import.meta.url).pathname, '../../..')
// But above path logic won't work in Windows; instead compute relative to this file
const scriptDir = path.dirname(process.argv[1] || '.')
const projectRoot = path.resolve(scriptDir, '..')

const ipynbPath = path.join(projectRoot, '..', 'Bismillah_Fix_Prokon-Copy1.ipynb')
const dataFile = path.join(projectRoot, 'data', 'water_quality_data.json')

function cleanupLiteral(lit) {
  // Remove trailing commas before } or ]
  return lit.replace(/,\s*([}\]])/g, '$1')
}

function tryParseObject(text) {
  try {
    const cleaned = cleanupLiteral(text)
    return JSON.parse(cleaned)
  } catch (err) {
    console.error('JSON.parse failed:', err.message)
    return null
  }
}

function extractDataframesFromCell(sourceText) {
  const joined = sourceText.join('\n')
  const dfPattern = /([a-zA-Z0-9_]+)\s*=\s*pd\.DataFrame\(\{([\s\S]*?)\}\)/g
  const matches = []
  let m
  while ((m = dfPattern.exec(joined)) !== null) {
    const varName = m[1]
    const inner = `{${m[2]}}`
    matches.push({ varName, inner })
  }
  return matches
}

function toRecordsFromDF(dfObj, varName, lokasiName = null, tahun = 2025) {
  // dfObj expected to have keys like "Parameter", "Titik_1", "Nilai_Optimal", "Satuan" (optional)
  const params = dfObj['Parameter'] || dfObj['Parameter'.toLowerCase()] || []
  const nilai = dfObj['Titik_1'] || dfObj['Titik_1'.toLowerCase()] || []
  const nilaiOptimal = dfObj['Nilai_Optimal'] || dfObj['Nilai_Optimal'.toLowerCase()] || []
  const satuan = dfObj['Satuan'] || dfObj['satuan'] || []

  const parameters = {}
  for (let i = 0; i < params.length; i++) {
    const p = params[i]
    if (!p) continue
    parameters[p] = {
      nilai: typeof nilai[i] === 'number' ? nilai[i] : (nilai[i] ? Number(nilai[i]) : null),
      nilaiOptimal: typeof nilaiOptimal[i] === 'number' ? nilaiOptimal[i] : (nilaiOptimal[i] ? Number(nilaiOptimal[i]) : null),
      satuan: satuan[i] || ''
    }
  }

  const lokasi = lokasiName || (varName.toLowerCase().includes('cibeureum') ? 'Pantai Palm Cibeureum' : (varName.toLowerCase().includes('pasir') ? 'Pantai Pasir Putih' : varName))

  return {
    lokasi,
    tahun,
    koordinat: { lat: null, lng: null },
    sumber: 'imported-from-notebook',
    parameters
  }
}

async function main() {
  if (!fs.existsSync(ipynbPath)) {
    console.error('Notebook not found at', ipynbPath)
    process.exit(1)
  }

  const ipynbRaw = fs.readFileSync(ipynbPath, 'utf-8')
  let ipynb
  try {
    ipynb = JSON.parse(ipynbRaw)
  } catch (err) {
    console.error('Failed to parse ipynb JSON:', err.message)
    process.exit(1)
  }

  const cells = ipynb.cells || []
  const found = []

  for (const cell of cells) {
    if (!cell.source) continue
    const matches = extractDataframesFromCell(cell.source)
    for (const m of matches) {
      const obj = tryParseObject(m.inner)
      if (obj) found.push({ varName: m.varName, obj })
    }
  }

  if (found.length === 0) {
    console.log('No DataFrame literals found in notebook cells.\nTip: run the notebook and export a cleaned table to JSON from Python, or ensure DataFrame is defined as pd.DataFrame({...}) literal in a cell.')
    process.exit(0)
  }

  // read existing data file
  let existing = { records: [], historical: {} }
  if (fs.existsSync(dataFile)) {
    try {
      existing = JSON.parse(fs.readFileSync(dataFile, 'utf-8'))
    } catch (err) {
      console.error('Failed to parse existing data file:', err.message)
      process.exit(1)
    }
  }

  for (const item of found) {
    const rec = toRecordsFromDF(item.obj, item.varName)
    existing.records.push(rec)

    // update historical
    const loc = rec.lokasi
    existing.historical[loc] = existing.historical[loc] || { years: [] }
    existing.historical[loc].years = Array.from(new Set([...(existing.historical[loc].years || []), rec.tahun])).sort()
    Object.entries(rec.parameters).forEach(([p, d]) => {
      existing.historical[loc][p] = existing.historical[loc][p] || []
      existing.historical[loc][p].push(d.nilai)
    })
  }

  fs.writeFileSync(dataFile, JSON.stringify(existing, null, 2), 'utf-8')
  console.log('Imported', found.length, 'dataframes from notebook into', dataFile)
}

main()
