'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X, Heart, ShoppingCart, Search } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { useCart } from '@/lib/cart-context'

export function Header() {
  const { language, setLanguage, t, isRTL } = useLanguage()
  const { itemCount } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { label: t('home'), href: '/' },
    { label: t('products'), href: '/products' },
    { label: t('contact'), href: '/contact' },
  ]

  return (
    <header className={`fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50 ${isRTL ? 'rtl' : 'ltr'}`}>
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        {/* Top Navigation Bar */}
        <nav className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <div className="text-2xl font-serif font-semibold text-foreground tracking-tight">
              Luxe
            </div>
            <div className="text-xs text-accent font-medium">BEAUTÉ</div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 transform -translate-x-1/2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Language Toggle */}
            <div className="flex items-center gap-2 border-r border-border pr-4">
              <button
                onClick={() => setLanguage('fr')}
                className={`text-xs font-semibold transition-colors ${
                  language === 'fr' ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                FR
              </button>
              <div className="text-muted-foreground">/</div>
              <button
                onClick={() => setLanguage('ar')}
                className={`text-xs font-semibold transition-colors ${
                  language === 'ar' ? 'text-accent' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                AR
              </button>
            </div>

            {/* Icons */}
            <button
              className="p-2 hover:bg-primary rounded-lg transition-colors"
              title={t('search')}
            >
              <Search size={18} />
            </button>
            <button
              className="p-2 hover:bg-primary rounded-lg transition-colors"
              title={t('addWishlist')}
            >
              <Heart size={18} />
            </button>
            <Link
              href="/cart"
              className="p-2 hover:bg-primary rounded-lg transition-colors relative"
            >
              <ShoppingCart size={18} />
              {itemCount > 0 && (
                <span className="absolute top-1 right-1 bg-accent text-accent-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount > 9 ? '9+' : itemCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-primary rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-3 px-0 text-sm font-medium text-foreground hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
