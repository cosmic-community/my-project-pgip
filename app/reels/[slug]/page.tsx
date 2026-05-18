// app/reels/[slug]/page.tsx
import { getReel, getReels } from '@/lib/cosmic'
import Header from '@/components/Header'
import ReelPlayer from '@/components/ReelPlayer'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function ReelPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const reel = await getReel(slug)

  if (!reel) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Header />
      <div className="max-w-2xl mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-neon-cyan hover:text-neon-pink transition-colors mb-6">
          ← Back to feed
        </Link>
        <ReelPlayer reel={reel} />
      </div>
    </main>
  )
}

export async function generateStaticParams() {
  const reels = await getReels()
  return reels.map((reel) => ({ slug: reel.slug }))
}