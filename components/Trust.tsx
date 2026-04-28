import Reveal from '@/components/Reveal'

const points = [
  { value: '25+', label: 'Års erfaring', sub: 'Etablert 1998' },
  { value: 'Voll', label: 'Rogaland', sub: 'Lokalt forankret' },
  { value: 'Direkte', label: 'kontakt', sub: 'Du snakker alltid med Arild' },
]

export default function Trust() {
  return (
    <section className="bg-navy-600 border-t border-white/5">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {points.map((point, i) => (
            <Reveal key={point.label} delay={i * 100}>
              <div className="py-8 sm:py-10 text-center sm:px-8">
                <p className="text-base sm:text-3xl font-black text-white tracking-tight">{point.value}</p>
                <p className="text-[11px] sm:text-sm font-semibold text-white/50 mt-1">{point.label}</p>
                <p className="text-[10px] sm:text-xs text-white/30 mt-0.5">{point.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
