'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { brands, categories } from '@/lib/products'

interface FiltersProps {
  onFilterChange: (filters: FilterState) => void
}

export interface FilterState {
  categories: string[]
  brands: string[]
  priceRange: [number, number]
  skinTypes: string[]
  productTypes: string[]
  rating: number
}

export function FiltersSidebar({ onFilterChange }: FiltersProps) {
  const { isRTL } = useLanguage()
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    brands: [],
    priceRange: [0, 200],
    skinTypes: [],
    productTypes: [],
    rating: 0,
  })

  const [expandedSections, setExpandedSections] = useState({
    category: true,
    brand: true,
    price: true,
    skinType: false,
    productType: false,
    rating: false,
  })

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }))
  }

  const handleCategoryChange = (categoryId: string) => {
    const newCategories = filters.categories.includes(categoryId)
      ? filters.categories.filter((c) => c !== categoryId)
      : [...filters.categories, categoryId]
    const newFilters = { ...filters, categories: newCategories }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handleBrandChange = (brand: string) => {
    const newBrands = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand]
    const newFilters = { ...filters, brands: newBrands }
    setFilters(newFilters)
    onFilterChange(newFilters)
  }

  return (
    <div className={`w-full md:w-80 space-y-4 ${isRTL ? 'rtl' : 'ltr'}`}>
      {/* Category Filter */}
      <div className="bg-card rounded-lg border border-border p-4">
        <button
          onClick={() => toggleSection('category')}
          className="w-full flex items-center justify-between mb-3 font-serif font-semibold"
        >
          <span>Catégories</span>
          <ChevronDown
            size={18}
            className={`transition-transform ${expandedSections.category ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.category && (
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.categories.includes(cat.id)}
                  onChange={() => handleCategoryChange(cat.id)}
                  className="rounded border-border"
                />
                <span className="text-sm">{cat.labelFr}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand Filter */}
      <div className="bg-card rounded-lg border border-border p-4">
        <button
          onClick={() => toggleSection('brand')}
          className="w-full flex items-center justify-between mb-3 font-serif font-semibold"
        >
          <span>Marques</span>
          <ChevronDown
            size={18}
            className={`transition-transform ${expandedSections.brand ? 'rotate-180' : ''}`}
          />
        </button>
        {expandedSections.brand && (
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                  className="rounded border-border"
                />
                <span className="text-sm">{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>
      {/* Clear Filters */}
      {(filters.categories.length > 0 ||
        filters.brands.length > 0 ||
        filters.skinTypes.length > 0 ||
        filters.rating > 0) && (
        <button
          onClick={() => {
            const emptyFilters: FilterState = {
              categories: [],
              brands: [],
              priceRange: [0, 200],
              skinTypes: [],
              productTypes: [],
              rating: 0,
            }
            setFilters(emptyFilters)
            onFilterChange(emptyFilters)
          }}
          className="w-full py-2 px-4 bg-muted hover:bg-primary text-foreground rounded-lg text-sm font-medium transition-colors"
        >
          Réinitialiser les filtres
        </button>
      )}
    </div>
  )
}
