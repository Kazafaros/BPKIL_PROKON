import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Target, Brain, Satellite, Mail, Phone, MapPin, Users, ArrowRight } from 'lucide-react'

const Tentang = () => {
	const teamMembers = [
		{
			name: 'Ahmad Fauzi',
			role: 'Project Manager',
			image: 'https://ui-avatars.com/api/?name=Ahmad+Fauzi&background=0077b6&color=fff&size=200',
		},
		{
			name: 'Siti Aminah',
			role: 'Lead Data Scientist',
			image: 'https://ui-avatars.com/api/?name=Siti+Aminah&background=00b4d8&color=fff&size=200',
		},
		{
			name: 'Budi Santoso',
			role: 'UI/UX Designer',
			image: 'https://ui-avatars.com/api/?name=Budi+Santoso&background=0077b6&color=fff&size=200',
		},
		{
			name: 'Dewi Lestari',
			role: 'Backend Developer',
			image: 'https://ui-avatars.com/api/?name=Dewi+Lestari&background=00b4d8&color=fff&size=200',
		},
	]

	const features = [
		{
			icon: Target,
			title: 'Tujuan Kami',
			description: 'Mengoptimalkan pengawasan kualitas air pesisir untuk BPKIL Serang melalui digitalisasi dan analitik data yang canggih.',
		},
		{
			icon: Brain,
			title: 'Metodologi',
			description: 'Analisis data historis dan pemodelan prediktif menggunakan machine learning dengan regresi linear untuk proyeksi jangka panjang.',
		},
		{
			icon: Satellite,
			title: 'Sumber Data',
			description: 'Data dari BMKG (cuaca dan iklim), LAPAN/BRIN (citra satelit), dan satelit lingkungan untuk oseanografi.',
		},
	]

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Hero Section */}
			<section className="gradient-ocean text-white py-20 relative overflow-hidden">
				<div className="absolute inset-0 opacity-20">
					<div className="absolute inset-0" style={{
						backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 50 Q25 30 50 50 T100 50' stroke='white' fill='none' stroke-width='2'/%3E%3C/svg%3E")`,
						backgroundSize: '100px 100px',
					}} />
				</div>
				<motion.div
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8 }}
					className="container mx-auto px-4 relative z-10"
				>
					<div className="max-w-3xl mx-auto text-center">
						<h1 className="text-4xl md:text-5xl font-bold mb-6">
							Tentang Sistem BPKIL WaterInsight
						</h1>
						<p className="text-lg md:text-xl text-white/90">
							Membantu BPKIL Serang dalam optimalisasi pengawasan kualitas air pesisir melalui analitik dan prediksi canggih.
						</p>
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
							Tujuan dan Metodologi Kami
						</h2>
						<p className="text-lg text-gray-600 max-w-2xl mx-auto">
							Sistem kami dirancang untuk memberikan wawasan mendalam tentang kualitas air pesisir Banten dengan menggabungkan analisis data historis dan prediksi machine learning.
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
									className="bg-white p-6 rounded-xl shadow-lg border border-gray-200"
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

			{/* Team Section */}
			<section className="py-20 bg-gray-100">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="text-center mb-12"
					>
						<div className="flex items-center justify-center gap-3 mb-4">
							<Users className="w-8 h-8 text-ocean" />
							<h2 className="text-3xl md:text-4xl font-bold text-gray-900">
								Tim Pengembang
							</h2>
						</div>
						<p className="text-lg text-gray-600">
							Tim profesional yang berdedikasi untuk mengembangkan sistem analitik kualitas air terbaik
						</p>
					</motion.div>

					<div className="grid grid-cols-2 md:grid-cols-4 gap-6">
						{teamMembers.map((member, index) => (
							<motion.div
								key={member.name}
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: true }}
								transition={{ delay: index * 0.1, duration: 0.6 }}
								className="bg-white p-6 rounded-xl shadow-lg text-center"
							>
								<div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-ocean">
									<img
										src={member.image}
										alt={member.name}
										className="w-full h-full object-cover"
									/>
								</div>
								<h3 className="text-lg font-bold text-gray-900 mb-1">
									{member.name}
								</h3>
								<p className="text-sm text-teal font-medium">
									{member.role}
								</p>
							</motion.div>
						))}
					</div>
				</div>
			</section>

			{/* Contact Section */}
			<section className="py-20 bg-white">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="max-w-2xl mx-auto text-center"
					>
						<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
							Hubungi Kami
						</h2>
						<p className="text-lg text-gray-600 mb-8">
							Untuk pertanyaan lebih lanjut mengenai sistem atau kolaborasi, silakan hubungi kami
						</p>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							<div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl">
								<Mail className="w-8 h-8 text-ocean mb-3" />
								<h3 className="font-semibold text-gray-900 mb-2">Email</h3>
								<p className="text-sm text-gray-600">kontak@bpkil-waterinsight.id</p>
							</div>
							<div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl">
								<Phone className="w-8 h-8 text-ocean mb-3" />
								<h3 className="font-semibold text-gray-900 mb-2">Telepon</h3>
								<p className="text-sm text-gray-600">+62 123 456 789</p>
							</div>
							<div className="flex flex-col items-center p-6 bg-gray-50 rounded-xl">
								<MapPin className="w-8 h-8 text-ocean mb-3" />
								<h3 className="font-semibold text-gray-900 mb-2">Alamat</h3>
								<p className="text-sm text-gray-600">BPKIL Serang, Banten</p>
							</div>
						</div>
					</motion.div>
				</div>
			</section>

			{/* CTA Section - Navigate to other pages */}
			<section className="py-20 bg-gradient-ocean-light text-white">
				<div className="container mx-auto px-4">
					<motion.div
						initial={{ opacity: 0, y: 30 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true }}
						transition={{ duration: 0.6 }}
						className="max-w-4xl mx-auto"
					>
						<h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
							Jelajahi Fitur Kami
						</h2>

						<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
							<Link
								to="/dashboard"
								className="group bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all rounded-xl p-6 text-center hover:scale-105 hover:shadow-2xl"
							>
								<div className="text-4xl mb-4">📊</div>
								<h3 className="text-xl font-bold mb-2">Dashboard</h3>
								<p className="text-white/80 text-sm mb-4">Monitoring data kualitas air real-time dengan visualisasi interaktif</p>
								<div className="flex items-center justify-center gap-2 text-white group-hover:gap-3 transition-all">
									Lihat Dashboard <ArrowRight className="w-4 h-4" />
								</div>
							</Link>

							<Link
								to="/prediksi"
								className="group bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all rounded-xl p-6 text-center hover:scale-105 hover:shadow-2xl"
							>
								<div className="text-4xl mb-4">🔮</div>
								<h3 className="text-xl font-bold mb-2">Prediksi 2030</h3>
								<p className="text-white/80 text-sm mb-4">Proyeksi indeks mutu air (WQI) berdasarkan model machine learning</p>
								<div className="flex items-center justify-center gap-2 text-white group-hover:gap-3 transition-all">
									Lihat Prediksi <ArrowRight className="w-4 h-4" />
								</div>
							</Link>

							<Link
								to="/analitik"
								className="group bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all rounded-xl p-6 text-center hover:scale-105 hover:shadow-2xl"
							>
								<div className="text-4xl mb-4">📈</div>
								<h3 className="text-xl font-bold mb-2">OLAP Analitik</h3>
								<p className="text-white/80 text-sm mb-4">Analisis multidimensi untuk insight mendalam tentang tren parameter</p>
								<div className="flex items-center justify-center gap-2 text-white group-hover:gap-3 transition-all">
									Lihat Analitik <ArrowRight className="w-4 h-4" />
								</div>
							</Link>
						</div>
					</motion.div>
				</div>
			</section>
		</div>
	)
}

export default Tentang