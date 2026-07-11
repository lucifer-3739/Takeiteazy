import CategoryPage from '@/components/CategoryPage'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Celebration Cakes — Take It Easy Patisserie',
  description: 'Birthdays, anniversaries, milestones — our celebration cakes are baked fresh for life\'s greatest moments.',
}

export default function CelebrationPage() {
  return <CategoryPage category="celebration" />
}
