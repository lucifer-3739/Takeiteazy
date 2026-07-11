import CategoryPage from '@/components/CategoryPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Wedding Cakes — Take It Easy Patisserie',
  description: 'Timeless, bespoke multi-tier wedding cakes crafted for the most important day of your life.',
}

export default function WeddingPage() {
  return <CategoryPage category="wedding" />
}
