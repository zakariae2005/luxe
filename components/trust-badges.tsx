'use client'

import { useLanguage } from '@/lib/language-context'
import { Truck, Headphones, Shield } from 'lucide-react'

export function TrustBadges() {
  const { t } = useLanguage()

  const badges = [
    {
      icon: Truck,
      title: t('freeShipping'),
      description: t('freeShippingDesc'),
    },
    {
      icon: Headphones,
      title: t('support24_7'),
      description: t('support24_7Desc'),
    },
    {
      icon: Shield,
      title: t('authentic'),
      description: t('authenticDesc'),
    },
  ]

  return (
    <section className="py-16 md:py-20 bg-background max-w-7xl mx-auto px-4 md:px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {badges.map((badge) => {
          const Icon = badge.icon
          return (
            <div key={badge.title} className="bg-card rounded-xl p-6 border border-border hover:shadow-md transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-primary rounded-lg flex-shrink-0">
                  <Icon size={24} className="text-accent" />
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg mb-2">{badge.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{badge.description}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
