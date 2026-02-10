'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Heart, ShoppingCart } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

export function FeaturedProducts() {
  const { t } = useLanguage()
  const [currentIndex, setCurrentIndex] = useState(0)

  const products = [
    { id: 1, name: 'Serum Luminous', brand: 'Dior', price: '85€', image: 'bg-primary' },
    { id: 2, name: 'Moisturizer Luxe', brand: 'Chanel', price: '120€', image: 'bg-secondary' },
    { id: 3, name: 'Lipstick Red', brand: "L'Oréal", price: '45€', image: 'bg-accent' },
    { id: 4, name: 'Eye Cream', brand: 'Estée Lauder', price: '95€', image: 'bg-primary/80' },
    { id: 5, name: 'Foundation Pro', brand: 'MAC', price: '65€', image: 'bg-secondary/80' },
    { id: 6, name: 'Perfume Gold', brand: 'Lancôme', price: '155€', image: 'bg-accent/80' },
  ]

  const itemsPerView = 4
  const maxIndex = Math.max(0, products.length - itemsPerView)

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < maxIndex ? prev + 1 : 0))
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : maxIndex))
  }

  const visibleProducts = products.slice(currentIndex, currentIndex + itemsPerView)

  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-serif">Produits en vedette</h2>
          <div className="flex gap-2">
            <button
              onClick={handlePrev}
              className="p-2 hover:bg-primary rounded-lg transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNext}
              className="p-2 hover:bg-primary rounded-lg transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {visibleProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Product Image */}
              <div className={`${product.image} h-48 md:h-56 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5" />
                <button className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-lg transition-all opacity-0 group-hover:opacity-100">
                  <Heart size={18} className="text-accent" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <p className="text-xs text-muted-foreground mb-1 font-medium">{product.brand}</p>
                <h3 className="font-serif font-semibold text-base mb-2 line-clamp-2">{product.name}</h3>
                <p className="text-lg font-semibold text-accent mb-3">{product.price}</p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent text-sm">
                      ★
                    </span>
                  ))}
                  <span className="text-xs text-muted-foreground ml-1">(24)</span>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2">
                  <button className="py-2 px-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1">
                    <ShoppingCart size={14} />
                    <span className="hidden sm:inline">{t('addToCart')}</span>
                  </button>
                  <button className="py-2 px-3 border border-border hover:bg-primary rounded-lg text-sm font-medium transition-colors">
                    {t('quickView')}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link href="/products">
            <Button variant="outline" size="lg">
              {t('viewAllProducts')}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
