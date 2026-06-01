const reviews = [
  {
    name: 'Sineenart P.',
    role: 'Regular customer',
    initials: 'SP', color: '#78C4E0',
    stars: 5,
    text: 'The butter croissant here is the best in Bangkok — hands down. I come every Saturday morning and it sets the tone for my whole weekend. The café is also the prettiest space, perfect for photos.',
    item: 'Butter Croissant',
  },
  {
    name: 'James W.',
    role: 'Food blogger',
    initials: 'JW', color: '#F5C1D0',
    stars: 5,
    text: 'I have tried every ocean-themed café in Bangkok. Little Mermaid Emporium is the only one that actually delivers on both concept AND quality. The Mermaid Cheesecake is genuinely stunning. 10/10.',
    item: 'Mermaid Cheesecake',
  },
  {
    name: 'Akemi T.',
    role: 'Japanese expat, Bangkok',
    initials: 'AT', color: '#F7E05C',
    stars: 5,
    text: 'As someone from Japan, the pastry standard here is impressive. The lamination on their croissants is proper — real layers, real butter. The ocean latte is also incredibly photogenic and delicious.',
    item: 'Ocean Latte',
  },
]

function Stars() {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_,i)=>(
        <svg key={i} className="w-4 h-4 text-lme-yellow fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section className="bg-lme-ocean-pale py-24">
      {/* Top wave */}
      <div className="absolute -mt-20 inset-x-0 overflow-hidden leading-none rotate-180 h-20" style={{ position: 'relative', marginTop: '-72px' }}>
        <svg viewBox="0 0 1440 72" preserveAspectRatio="none" className="block w-full h-full">
          <path d="M0,32 C360,64 720,0 1080,32 C1260,48 1380,16 1440,32 L1440,72 L0,72 Z" fill="#F5EDDA"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="reveal inline-flex items-center gap-2 bg-white border border-lme-border text-lme-ocean text-xs font-sans font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-5">
            💬 Guest Reviews
          </div>
          <h2 className="reveal font-display text-4xl sm:text-5xl font-semibold text-lme-text d1">
            What Our <span className="italic text-lme-ocean">Regulars</span> Say
          </h2>
          <div className="reveal flex items-center justify-center gap-2 mt-3 d2">
            <Stars/>
            <span className="font-sans text-lme-text-mid text-sm ml-1">
              <strong className="text-lme-text">4.9</strong> · hundreds of happy guests
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div key={i}
              className={`reveal bg-white rounded-3xl border border-lme-border/60 p-7 shadow-sm hover:shadow-lg hover:shadow-lme-ocean/10 hover:-translate-y-1 transition-all duration-300 d${i+1}`}>
              {/* Quote mark */}
              <div className="font-display text-5xl leading-none text-lme-ocean/10 -mt-2 mb-3 select-none">&ldquo;</div>
              <Stars/>
              <p className="font-sans text-lme-text-mid text-sm leading-relaxed mt-4 mb-6 italic">{r.text}</p>
              <div className="pt-4 border-t border-lme-border/50 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-lme-text text-xs font-bold font-sans shrink-0"
                  style={{ backgroundColor: r.color }}>
                  {r.initials}
                </div>
                <div>
                  <div className="font-sans font-semibold text-lme-text text-sm">{r.name}</div>
                  <div className="font-sans text-lme-text-soft text-xs">{r.role}</div>
                </div>
              </div>
              <div className="mt-3 inline-flex items-center gap-1.5 bg-lme-ocean-pale border border-lme-border text-lme-ocean text-xs font-sans font-medium px-3 py-1 rounded-full">
                <span>🥐</span> Tried: {r.item}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="https://www.facebook.com/littlemermaid.th/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-white border border-lme-border text-lme-text-mid font-sans font-semibold text-sm px-7 py-3.5 rounded-full hover:text-[#1877F2] hover:border-[#1877F2]/30 transition-all duration-200 shadow-sm">
            <svg className="w-5 h-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            See more reviews on Facebook
          </a>
        </div>
      </div>
    </section>
  )
}
