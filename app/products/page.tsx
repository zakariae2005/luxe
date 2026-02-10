'use client'

import { useState } from 'react'
import { Search } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { FiltersSidebar, FilterState } from '@/components/filters-sidebar'
import { ProductsGrid } from '@/components/products-grid'

export default function ProductsPage() {
  const { t, isRTL } = useLanguage()
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    brands: [],
    priceRange: [0, 200],
    skinTypes: [],
    productTypes: [],
    rating: 0,
  })
  const [sortBy, setSortBy] = useState('popularity')

  return (
    <div className={`min-h-screen bg-background ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl font-serif font-semibold mb-4">
            Tous les produits
          </h1>
          <p className="text-muted-foreground">
            Découvrez notre collection complète de cosmétiques premium
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8 relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Rechercher des produits..."
            className="w-full pl-12 pr-4 py-3 bg-card border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent text-sm"
          />
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8">
          {/* Filters Sidebar */}
          <aside className="md:col-span-1">
            <FiltersSidebar onFilterChange={setFilters} />
          </aside>

          {/* Products Section */}
          <div className="md:col-span-3">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-6">
              <div className="text-sm text-muted-foreground">
                Trier par:
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-card border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              >
                <option value="popularity">Popularité</option>
                <option value="newest">Nouveautés</option>
                <option value="price-asc">Prix: faible à élevé</option>
                <option value="price-desc">Prix: élevé à faible</option>
                <option value="rating">Évaluation</option>
              </select>
            </div>

            {/* Products Grid */}
            <ProductsGrid filters={filters} sortBy={sortBy} />
          </div>
        </div>
      </div>
    </div>
  )
}
