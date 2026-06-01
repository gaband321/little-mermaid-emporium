const features = [
  {
    emoji: '🌊',
    title: 'Baked Fresh Daily',
    body: 'Every croissant, loaf, and tart leaves our oven in the early hours of the morning. Nothing sits overnight — ever.',
    color: 'bg-lme-ocean-pale border-lme-border',
  },
  {
    emoji: '🐚',
    title: 'Ocean-Inspired Flavours',
    body: 'From sea-salt caramel to teal-glazed choux, our menu is a love letter to the ocean — beautiful, surprising, and unforgettable.',
    color: 'bg-lme-pink-pale border-lme-pink/30',
  },
  {
    emoji: '☕',
    title: 'Specialty Coffee',
    body: 'Single-origin beans, precision-brewed by trained baristas. Espresso, filter, matcha, and seasonal specials — every cup crafted with care.',
    color: 'bg-lme-yellow-pale border-lme-sand/60',
  },
  {
    emoji: '💛',
    title: 'Made with Love',
    body: 'Small batch, handcrafted, never rushed. We believe the best things take time — and we never compromise on quality.',
    color: 'bg-lme-teal/10 border-lme-teal/20',
  },
]

export default function Features() {
  return (
    <section className="bg-lme-cream pt-4 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <div key={i}
              className={`reveal rounded-3xl border p-7 hover:shadow-lg hover:shadow-lme-ocean/8 hover:-translate-y-1 transition-all duration-300 ${f.color} d${i+1}`}>
              <div className="text-3xl mb-4">{f.emoji}</div>
              <h3 className="font-display font-semibold text-xl text-lme-text mb-2">{f.title}</h3>
              <p className="font-sans text-lme-text-mid text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
