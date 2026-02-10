'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'

import { Heart, ShoppingCart } from 'lucide-react'
import { FilterState } from '@/components/filters-sidebar'
import { useLanguage } from '@/lib/language-context'
import { products } from '@/lib/products'

interface ProductsGridProps {
  filters: FilterState
  sortBy: string
}

export function ProductsGrid({ filters, sortBy }: ProductsGridProps) {
  const { t } = useLanguage()

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(product.category)
      ) {
        return false
      }
      if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
        return false
      }
      if (
        product.price < filters.priceRange[0] ||
        product.price > filters.priceRange[1]
      ) {
        return false
      }
      if (
        filters.skinTypes.length > 0 &&
        !filters.skinTypes.includes(product.skinType)
      ) {
        return false
      }
      if (filters.rating > 0 && product.rating < filters.rating) {
        return false
      }
      return true
    })

    const sorted = [...filtered]
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        sorted.reverse()
        break
      case 'popularity':
      default:
        sorted.sort((a, b) => b.reviews - a.reviews)
        break
    }

    return sorted
  }, [filters, sortBy])

  return (
    <div>
      <div className="mb-4 text-sm text-muted-foreground">
        {filteredAndSortedProducts.length} produit{filteredAndSortedProducts.length !== 1 ? 's' : ''} trouvé{filteredAndSortedProducts.length !== 1 ? 's' : ''}
      </div>

      {filteredAndSortedProducts.length === 0 ? (
        <div className="col-span-full py-12 text-center">
          <p className="text-muted-foreground">Aucun produit ne correspond à vos critères.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredAndSortedProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.id}`}>
              <div className="group bg-card rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 h-full cursor-pointer">
                {/* Product Image */}
                <div className={`${product.image} h-48 md:h-56 relative overflow-hidden`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5" />
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                    }}
                    className="absolute top-3 right-3 p-2 bg-white/90 hover:bg-white rounded-lg transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Heart size={18} className="text-accent" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <p className="text-xs text-muted-foreground mb-1 font-medium">
                    {product.brand}
                  </p>
                  <h3 className="font-serif font-semibold text-base mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-lg font-semibold text-accent mb-3">
                    {product.price}€
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={i < Math.floor(product.rating) ? 'text-accent text-sm' : 'text-muted text-sm'}>
                        ★
                      </span>
                    ))}
                    <span className="text-xs text-muted-foreground ml-1">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2">
                    <button className="py-2 px-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1">
                      <ShoppingCart size={14} />
                      <span className="hidden sm:inline text-xs">Ajouter</span>
                    </button>
                    <button className="py-2 px-3 border border-border hover:bg-primary rounded-lg text-sm font-medium transition-colors">
                      {t('quickView')}
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
