'use client'

import { useState } from 'react'
import Link from 'next/link'

import { Heart, ShoppingCart, Share2, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import { products } from '@/lib/products'

interface PageProps {
  params: {
    id: string
  }
}

export default function ProductDetailPage({ params }: PageProps) {
  const { t } = useLanguage()
  const product = products.find((p) => p.id === Number(params.id))
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif font-semibold mb-2">Produit non trouvé</h1>
          <p className="text-muted-foreground mb-4">Ce produit n&apos;existe pas ou a été supprimé.</p>
          <Link href="/products">
            <Button>Retour aux produits</Button>
          </Link>
        </div>
      </div>
    )
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
        {/* Breadcrumb */}
        <Link href="/products" className="flex items-center gap-2 text-sm text-muted-foreground mb-6 hover:text-foreground transition-colors">
          <ChevronLeft size={16} />
          Retour aux produits
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Image Gallery */}
          <div>
            <div className={`${product.image} h-96 md:h-[500px] rounded-xl mb-4 flex items-center justify-center relative overflow-hidden`}>
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-black/5" />
              <button className="absolute top-4 right-4 p-3 bg-white/90 hover:bg-white rounded-lg transition-all">
                <Heart size={20} className="text-accent" />
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map((idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`${product.image} h-24 rounded-lg border-2 transition-colors ${
                    selectedImage === idx ? 'border-accent' : 'border-border'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center">
            <p className="text-xs text-muted-foreground font-medium mb-2">{product.brand}</p>
            <h1 className="text-4xl md:text-5xl font-serif font-semibold mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={i < Math.floor(product.rating) ? 'text-accent text-lg' : 'text-muted text-lg'}>
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                {product.rating} ({product.reviews} avis)
              </span>
            </div>

            {/* Price */}
            <p className="text-3xl font-semibold text-accent mb-6">{product.price}€</p>

            {/* Description */}
            <p className="text-muted-foreground leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Quantité</label>
              <div className="flex items-center gap-4 bg-primary rounded-lg w-fit px-4 py-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="text-lg font-semibold hover:opacity-60"
                >
                  −
                </button>
                <span className="w-8 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="text-lg font-semibold hover:opacity-60"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <div className="flex gap-3 mb-8">
              <Button size="lg" className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                <ShoppingCart size={20} className="mr-2" />
                {t('addToCart')}
              </Button>
              <Button size="lg" variant="outline">
                <Share2 size={20} />
              </Button>
            </div>

            {/* Product Details Tabs */}
            <div className="border-t border-border pt-6">
              <h3 className="font-serif font-semibold mb-4">Détails du produit</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Catégorie:</span>
                  <span className="font-medium capitalize">{product.category}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Type de produit:</span>
                  <span className="font-medium capitalize">{product.type}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Type de peau:</span>
                  <span className="font-medium capitalize">{product.skinType}</span>
                </li>
                <li className="flex justify-between">
                  <span className="text-muted-foreground">Marque:</span>
                  <span className="font-medium">{product.brand}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-serif font-semibold mb-8">Produits similaires</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((relProduct) => (
                <Link key={relProduct.id} href={`/products/${relProduct.id}`}>
                  <div className="group bg-card rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300">
                    <div className={`${relProduct.image} h-48 md:h-56 relative overflow-hidden`}>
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

                    <div className="p-4">
                      <p className="text-xs text-muted-foreground mb-1 font-medium">
                        {relProduct.brand}
                      </p>
                      <h3 className="font-serif font-semibold text-base mb-2 line-clamp-2">
                        {relProduct.name}
                      </h3>
                      <p className="text-lg font-semibold text-accent mb-3">
                        {relProduct.price}€
                      </p>

                      <div className="flex items-center gap-1 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className={i < Math.floor(relProduct.rating) ? 'text-accent text-sm' : 'text-muted text-sm'}>
                            ★
                          </span>
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">
                          ({relProduct.reviews})
                        </span>
                      </div>

                      <button className="w-full py-2 px-3 bg-accent hover:bg-accent/90 text-accent-foreground rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-1">
                        <ShoppingCart size={14} />
                        <span className="hidden sm:inline text-xs">Ajouter</span>
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Section */}
        <div className="mt-16 pt-8 border-t border-border">
          <h2 className="text-3xl font-serif font-semibold mb-8">Avis clients</h2>
          <div className="space-y-6">
            {[1, 2, 3].map((idx) => (
              <div key={idx} className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center text-sm font-semibold text-accent">
                    SM
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold">Sophie Martin</p>
                    <p className="text-xs text-muted-foreground">Achat vérifié</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent">★</span>
                  ))}
                </div>
                <p className="text-muted-foreground">Produit exceptionnels et livraison très rapide. Je suis ravie de la qualité!</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
