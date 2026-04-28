export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-950 border-t border-white/5 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-white/25">
        <p>© {year} Arild Byberg AS · Rørlegger Voll</p>
        <a href="https://artemesis.no" target="_blank" rel="noopener noreferrer" className="hover:text-white/50 transition-colors">Webdesign av Artemesis</a>
      </div>
    </footer>
  )
}
