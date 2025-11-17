import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext()

export const useTheme = () => {
	const context = useContext(ThemeContext)
	if (!context) {
		throw new Error('useTheme harus digunakan dalam ThemeProvider')
	}
	return context
}

export const ThemeProvider = ({ children }) => {
	const [theme, setTheme] = useState('light')
	const [isMounted, setIsMounted] = useState(false)

	// Inisialisasi tema saat pertama kali mount
	useEffect(() => {
		// Cek localStorage terlebih dahulu
		const savedTheme = localStorage.getItem('theme')
		
		if (savedTheme) {
			setTheme(savedTheme)
			applyTheme(savedTheme)
		} else {
			// Cek preferensi sistem
			const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
			const initialTheme = prefersDark ? 'dark' : 'light'
			setTheme(initialTheme)
			applyTheme(initialTheme)
		}
		
		setIsMounted(true)
	}, [])

	// Update tema ke DOM
	useEffect(() => {
		if (isMounted) {
			applyTheme(theme)
			localStorage.setItem('theme', theme)
		}
	}, [theme, isMounted])

	const applyTheme = (newTheme) => {
		const root = document.documentElement
		if (newTheme === 'dark') {
			root.classList.add('dark')
		} else {
			root.classList.remove('dark')
		}
	}

	const toggleTheme = () => {
		setTheme(prev => (prev === 'light' ? 'dark' : 'light'))
	}

	// Tunggu sampai mounted untuk menghindari hydration mismatch
	if (!isMounted) {
		return <>{children}</>
	}

	return (
		<ThemeContext.Provider value={{ theme, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	)
}
