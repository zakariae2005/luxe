'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import Image from 'next/image'

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden flex items-center justify-center">
  {/* Background Image */}
  <div className="absolute inset-0 -z-20">
    <Image
      src="/images/hero.png"
      alt="Cosmetics"
      fill
      className="object-cover"
      priority
    />
  </div>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/40 -z-10" />

  {/* Decorative Elements */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

  {/* Content */}
  <div className="max-w-7xl mx-auto px-4 md:px-6 text-center text-white">
    <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-semibold mb-6 text-balance">
      Beauté de Luxe
    </h1>

    <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-balance text-white/90">
      Découvrez notre collection exclusive de cosmétiques premium des plus grandes marques du monde
    </p>

    <Link href="/products">
      <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
        {t('explorer')}
      </Button>
    </Link>
  </div>
</section>

  )
}
