'use client'

export function BrandCarousel() {
  const brands = [
    { name: 'Dior', logo: '𝐃𝐈𝐎𝐑' },
    { name: 'Chanel', logo: '𝐂𝐇𝐀𝐍𝐄𝐋' },
    { name: "L'Oréal", logo: "𝐋'𝐎𝐑𝐄́𝐀𝐋" },
    { name: 'Estée Lauder', logo: '𝐄𝐒𝐓𝐄́𝐄 𝐋𝐀𝐔𝐃𝐄𝐑' },
    { name: 'MAC', logo: '𝐌𝐀𝐂' },
    { name: 'Lancôme', logo: '𝐋𝐀𝐍𝐂𝐎̂𝐌𝐄' },
  ]

  return (
    <section className="py-12 md:py-16 bg-background border-b border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-8 md:gap-16 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {[...brands, ...brands].map((brand, idx) => (
            <div
              key={idx}
              className="flex-shrink-0 px-6 py-3 text-xl font-serif text-muted-foreground hover:text-accent transition-colors"
            >
              {brand.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
