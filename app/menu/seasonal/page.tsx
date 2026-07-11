import CategoryPage from '@/components/CategoryPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Seasonal Cakes — Take It Easy Patisserie',
  description: 'Limited-edition seasonal cakes baked only when ingredients are at their peak — Sakura, Mango, Autumn Harvest and more.',
}

export default function SeasonalPage() {
  return <CategoryPage category="seasonal" />
}
