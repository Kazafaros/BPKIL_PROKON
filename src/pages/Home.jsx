import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Monitor, TrendingUp, BarChart3, ArrowRight } from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Monitor,
      title: 'Monitoring Kualitas Air',
      description: 'Pantau data kualitas air terkini dari berbagai titik lokasi secara real-time dengan update otomatis.',
    },
    {
      icon: TrendingUp,
      title: 'Prediksi Hingga 2030',
      description: 'Akses model prediktif berbasis machine learning untuk melihat proyeksi tren kualitas air di masa depan.',
    },
    {
      icon: BarChart3,
      title: 'Analisis OLAP Interaktif',
      description: 'Lakukan analisis data multidimensi secara interaktif untuk mendapatkan insight mendalam dan pengambilan keputusan berbasis data.',
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <section className="gradient-ocean-light text-white py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 1200 600" fill="none">
            <path
              d="M0,300 Q300,250 600,300 T1200,300 L1200,600 L0,600 Z"
              fill="currentColor"
            />
            <path
              d="M0,350 Q400,300 800,350 T1200,350 L1200,600 L0,600 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 relative z-10"
        >
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              BPKIL WaterInsight
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg md:text-xl mb-8 text-white/90"
            >
              Digitalisasi Layanan Analitik & Prediksi Kualitas Air Pesisir oleh BPKIL Serang.
              Sistem canggih untuk optimalisasi pengawasan kualitas air di wilayah Banten.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 bg-white text-ocean px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Masuk ke Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fitur Utama Kami
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Jelajahi kemampuan canggih platform kami untuk mendapatkan wawasan mendalam tentang kualitas air pesisir Banten.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-ocean to-teal rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-ocean to-teal text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Siap Menjelajahi Data Kualitas Air?
            </h2>
            <p className="text-lg mb-8 text-white/90 max-w-2xl mx-auto">
              Masuk ke dashboard untuk melihat prediksi dan analisis data secara mendalam.
            </p>
            <Link
              to="/dashboard"
              className="inline-flex items-center gap-2 bg-white text-ocean px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl"
            >
              Mulai Sekarang
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home

