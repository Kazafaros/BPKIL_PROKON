import { Link, useLocation } from 'react-router-dom'
import { Waves, Menu } from 'lucide-react'
import { motion } from 'framer-motion'

const Navbar = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Beranda' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/prediksi', label: 'Prediksi 2030' },
    { path: '/analitik', label: 'OLAP Analitik' },
    { path: '/tentang', label: 'Tentang' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white shadow-md sticky top-0 z-50"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Waves className="w-8 h-8 text-ocean" />
            <span className="text-xl font-bold text-ocean">BPKIL WaterInsight</span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-ocean text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <button className="md:hidden p-2">
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar

