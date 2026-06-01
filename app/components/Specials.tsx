const daily = [
  { name: 'Salted Caramel Éclair',    price: 110, note: 'Limited — 20 per day',  icon: '🥐' },
  { name: 'Matcha Tiramisu Cup',       price: 150, note: 'New this week',         icon: '🍵' },
  { name: 'Taro Milk Bread Loaf',      price: 220, note: 'Whole / Half available', icon: '🍞' },
  { name: 'Lemon Curd Tart (mini)',    price: 65,  note: 'Gluten-free option',    icon: '🍋' },
  { name: 'Iced Brown Sugar Latte',    price: 130, note: 'Seasonal favourite',    icon: '☕' },
  { name: 'Mermaid Macarons (box 6)',  price: 280, note: 'Pre-order for events',  icon: '🫧' },
]

export default function Specials() {
  return (
    <section className="bg-lme-cream py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left: image */}
          <div className="reveal-left relative">
            <div className="rounded-4xl overflow-hidden h-[460px] shadow-xl shadow-lme-ocean/10">
              <img src="https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=800&q=80"
                alt="Fresh daily bakes" className="w-full h-full object-cover"/>
            </div>
            {/* Floating badge */}
            <div className="absolute -top-5 -right-5 bg-lme-yellow rounded-3xl px-5 py-4 shadow-lg shadow-lme-yellow/30 hidden lg:block">
              <div className="font-display font-bold text-2xl text-lme-text">Fresh</div>
              <div className="font-sans text-xs text-lme-text-mid">Every Morning</div>
            </div>
            {/* Dot pattern accent */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 dot-texture rounded-3xl -z-10 opacity-60 hidden lg:block"/>
          </div>

          {/* Right: specials list */}
          <div className="reveal-right">
            <div className="inline-flex items-center gap-2 bg-lme-yellow-pale border border-lme-sand/60 text-lme-text text-xs font-sans font-bold tracking-[0.2em] uppercase px-4 py-2 rounded-full mb-6">
              🌟 Fresh Today
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-lme-text leading-tight mb-3">
              What&rsquo;s Out of
              <span className="italic text-lme-ocean"> the Oven</span>
            </h2>
            <p className="font-sans text-lme-text-mid text-base leading-relaxed mb-8">
              Our daily specials rotate with the seasons and our bakers&rsquo; inspiration.
              Arrive early — these go fast.
            </p>

            <div className="space-y-3">
              {daily.map((item, i) => (
                <div key={item.name}
                  className={`reveal flex items-center justify-between bg-white rounded-2xl border border-lme-border/60 px-5 py-4 hover:border-lme-ocean/30 hover:shadow-md hover:shadow-lme-ocean/8 transition-all duration-200 group d${i+1}`}>
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xl shrink-0">{item.icon}</span>
                    <div className="min-w-0">
                      <div className="font-sans font-semibold text-lme-text text-sm group-hover:text-lme-ocean transition-colors truncate">
                        {item.name}
                      </div>
                      <div className="font-sans text-lme-text-soft text-xs">{item.note}</div>
                    </div>
                  </div>
                  <div className="font-display font-bold text-lg text-lme-ocean shrink-0 ml-4">
                    ฿{item.price}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a href="#contact"
                className="inline-flex items-center gap-2 bg-lme-ocean text-white font-sans font-bold text-sm px-8 py-3.5 rounded-full hover:bg-lme-ocean-dark transition-all duration-200 shadow-md shadow-lme-ocean/25">
                Pre-Order for Pick-Up
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
