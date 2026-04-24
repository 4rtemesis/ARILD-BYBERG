export default function MobileCallButton() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden p-4 bg-gradient-to-t from-white/80 to-transparent">
      <a
        href="tel:51421173"
        className="flex items-center justify-center gap-3 bg-warm-500 hover:bg-warm-400 active:bg-warm-600 text-white font-bold text-base px-6 py-4 rounded-2xl shadow-xl shadow-warm-900/30 w-full transition-colors"
      >
        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        Ring 51 42 11 73
      </a>
    </div>
  )
}
