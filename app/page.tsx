import { HeroSection } from '@/components/hero-section'
import { BrandCarousel } from '@/components/brand-carousel'
import { FeaturedProducts } from '@/components/featured-products'
import { SplitBanner } from '@/components/split-banner'
import { TrustBadges } from '@/components/trust-badges'
import { CategoryTiles } from '@/components/category-tiles'
import { ReviewsCarousel } from '@/components/reviews-carousel'

export default function Home() {
  return (
    <>
      <HeroSection />
      <BrandCarousel />
      <FeaturedProducts />
      <SplitBanner />
      <TrustBadges />
      <CategoryTiles />
      <ReviewsCarousel />
    </>
  )
}
