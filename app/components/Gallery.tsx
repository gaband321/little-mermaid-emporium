const photos = [
  { src: 'photo-1509440159596-0249088772ff', alt: 'Pastry display case',  cls: 'row-span-2' },
  { src: 'photo-1555507036-ab1f4038808a',    alt: 'Butter croissants',    cls: '' },
  { src: 'photo-1559620192-032c4bc4674e',    alt: 'Layer cake',           cls: '' },
  { src: 'photo-1517433670267-08bbd4be890f', alt: 'Café interior',        cls: 'col-span-2' },
  { src: 'photo-1578985545062-69928b1d9587', alt: 'Celebration cake',     cls: 'row-span-2' },
  { src: 'photo-1495474472287-4d71bcdd2085', alt: 'Latte art',            cls: '' },
  { src: 'photo-1464349095431-e9a21285b5f3', alt: 'Fresh pastry tray',    cls: '' },
  { src: 'photo-1549007994-cb92caebd54b',    alt: 'Colourful cupcakes',   cls: 'col-span-2' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="bg-lme-cream-warm py-24 relative overflow-hidden">
      {/* Dot texture bg */}
      <div className="absolute inset-0 dot-texture opacity-40"/>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12">
          <div className="reveal inline-flex items-center gap-2 bg-white border border-lme-border text-lme-ocean text-xs font-sans font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-5">
            📸 Gallery
          </div>
          <h2 className="reveal font-display text-4xl sm:text-5xl font-semibold text-lme-text d1">
            A Feast for the <span className="italic text-lme-ocean">Eyes</span>
          </h2>
          <p className="reveal text-lme-text-mid font-sans text-lg mt-3 d2">
            Follow{' '}
            <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
              className="text-lme-ocean underline underline-offset-2 hover:text-lme-ocean-dark transition-colors">
              Little Mermaid Emporium
            </a>{' '}
            on Facebook for daily updates.
          </p>
        </div>

        <div className="reveal grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] gap-4">
          {photos.map((p, i) => (
            <div key={i} className={`relative overflow-hidden rounded-3xl group ${p.cls}`}>
              <img
                src={`https://images.unsplash.com/${p.src}?auto=format&fit=crop&w=600&q=80`}
                alt={p.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"
                loading="lazy" decoding="async"
              />
              {/* Soft overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-lme-ocean-dark/0 group-hover:from-lme-ocean-dark/50 to-transparent transition-all duration-300 flex items-end p-5">
                <span className="text-white font-sans font-semibold text-sm opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  {p.alt}
                </span>
              </div>
              {/* Rounded border on hover */}
              <div className="absolute inset-0 rounded-3xl ring-0 group-hover:ring-2 group-hover:ring-lme-ocean/40 transition-all duration-300"/>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
