export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Navigation Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">KOMINFO</h1>
          <ul className="hidden md:flex gap-8">
            <li><a href="#features" className="text-gray-700 hover:text-blue-600 transition">Layanan</a></li>
            <li><a href="#about" className="text-gray-700 hover:text-blue-600 transition">Tentang</a></li>
            <li><a href="#contact" className="text-gray-700 hover:text-blue-600 transition">Kontak</a></li>
          </ul>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Selamat Datang di Platform <span className="text-blue-600">KOMINFO</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Platform digital terpadu untuk komunikasi dan informasi publik. Kami memudahkan akses informasi dan layanan pemerintah.
            </p>
            <div className="flex gap-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition">
                Mulai Sekarang
              </button>
              <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-400 to-blue-600 h-80 rounded-2xl shadow-lg flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-6xl mb-4">📱</div>
              <p className="text-xl font-semibold">Platform Digital</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-4xl font-bold text-center mb-16 text-gray-900">
            Layanan Unggulan Kami
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "📡",
                title: "Broadcast Informasi",
                desc: "Penyebaran informasi publik yang cepat dan terpercaya ke seluruh masyarakat",
              },
              {
                icon: "🔐",
                title: "Keamanan Data",
                desc: "Sistem keamanan berlapis untuk melindungi data pribadi Anda",
              },
              {
                icon: "🌐",
                title: "Akses 24/7",
                desc: "Layanan tersedia kapan saja untuk kemudahan akses informasi",
              },
              {
                icon: "👥",
                title: "Partisipasi Publik",
                desc: "Forum diskusi dan channel untuk masukan masyarakat",
              },
              {
                icon: "📊",
                title: "Analytics Real-time",
                desc: "Dashboard untuk monitoring informasi dan engagement publik",
              },
              {
                icon: "🚀",
                title: "Inovasi Teknologi",
                desc: "Teknologi terkini untuk pengalaman pengguna terbaik",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-xl hover:shadow-lg transition"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h4>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-gradient-to-br from-green-400 to-blue-500 h-80 rounded-2xl shadow-lg flex items-center justify-center">
            <div className="text-white text-center">
              <div className="text-6xl mb-4">🎯</div>
              <p className="text-xl font-semibold">Visi & Misi</p>
            </div>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-gray-900 mb-6">
              Tentang KOMINFO
            </h3>
            <p className="text-lg text-gray-600 mb-4">
              Kementerian Komunikasi dan Informasi berkomitmen untuk menyediakan layanan informasi publik yang berkualitas dan mudah diakses oleh seluruh masyarakat Indonesia.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              Dengan teknologi terdepan, kami membangun ekosistem digital yang transparan, responsif, dan berorientasi pada kepuasan pengguna.
            </p>
            <ul className="space-y-3">
              {["Transparansi", "Inovasi", "Aksesibilitas", "Keandalan"].map(
                (item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <span className="text-green-500 font-bold">✓</span>
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-20 mt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-4xl font-bold text-white mb-6">
            Siap Memulai Perjalanan Digital Anda?
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Bergabunglah dengan ribuan pengguna yang telah merasakan manfaat layanan KOMINFO
          </p>
          <button className="bg-white text-blue-600 hover:bg-blue-50 px-10 py-4 rounded-lg font-bold text-lg transition">
            Daftar Sekarang
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold mb-4">KOMINFO</h4>
              <p className="text-gray-400">Platform Digital Komunikasi dan Informasi Publik</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Layanan</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Informasi Publik</a></li>
                <li><a href="#" className="hover:text-white transition">Broadcast</a></li>
                <li><a href="#" className="hover:text-white transition">Analytics</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Perusahaan</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Tentang Kami</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Karir</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Kontak</h5>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@kominfo.go.id</li>
                <li>Phone: +62-21-XXXX-XXXX</li>
                <li>Jakarta, Indonesia</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2026 Kementerian Komunikasi dan Informasi. Semua hak cipta dilindungi.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}