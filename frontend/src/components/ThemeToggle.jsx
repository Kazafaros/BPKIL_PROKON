import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

const ThemeToggle = () => {
	const { theme, toggleTheme } = useTheme()

	return (
		<button
			onClick={toggleTheme}
			className="p-2 rounded-lg transition-all duration-300 hover:bg-gray-200 dark:hover:bg-gray-700"
			aria-label="Toggle theme"
			title={`Ubah ke mode ${theme === 'light' ? 'gelap' : 'terang'}`}
		>
			{theme === 'light' ? (
				<Sun className="w-5 h-5 text-yellow-500 transition-transform duration-300" />
			) : (
				<Moon className="w-5 h-5 text-blue-300 transition-transform duration-300" />
			)}
		</button>
	)
}

export default ThemeToggle
