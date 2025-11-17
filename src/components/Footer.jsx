import { Waves, Mail, Phone, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Waves className="w-6 h-6 text-teal" />
              <span className="text-lg font-bold">BPKIL WaterInsight</span>
            </div>
            <p className="text-gray-400 text-sm">
              Optimalisasi Layanan Digital BPKIL Serang melalui Prediksi Data Kualitas Air Pesisir Banten.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link to="/" className="hover:text-teal transition-colors">Beranda</Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-teal transition-colors">Dashboard</Link>
              </li>
              <li>
                <Link to="/prediksi" className="hover:text-teal transition-colors">Prediksi 2030</Link>
              </li>
              <li>
                <Link to="/analitik" className="hover:text-teal transition-colors">OLAP Analitik</Link>
              </li>
              <li>
                <Link to="/tentang" className="hover:text-teal transition-colors">Tentang</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Kontak</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>kontak@bpkil-waterinsight.id</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+62 123 456 789</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>BPKIL Serang, Banten</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
          <p>© 2024 BPKIL WaterInsight. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

