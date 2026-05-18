// app/djs/[slug]/page.tsx
import { getDJ, getDJs, getReels } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import Header from '@/components/Header'
import ReelFeed from '@/components/ReelFeed'
import Link from 'next/link'
import { notFound } from 'next/navigation'

export default async function DJPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const dj = await getDJ(slug)

  if (!dj) {
    notFound()
  }

  const allReels = await getReels()
  const djReels = allReels.filter(
    (reel) => reel.metadata?.featured_dj?.id === dj.id
  )

  const name = getMetafieldValue(dj.metadata?.name) || dj.title
  const bio = getMetafieldValue(dj.metadata?.bio)
  const genre = getMetafieldValue(dj.metadata?.genre)
  const instagram = getMetafieldValue(dj.metadata?.instagram_handle)
  const photo = dj.metadata?.profile_photo

  return (
    <main className="min-h-screen pb-20">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link href="/" className="inline-flex items-center text-neon-cyan hover:text-neon-pink transition-colors mb-6">
          ← Back
        </Link>

        <div className="flex flex-col md:flex-row gap-8 items-start mb-12">
          {photo && (
            <div className="w-full md:w-64 flex-shrink-0">
              <img
                src={`${photo.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                alt={name}
                className="w-full aspect-square object-cover rounded-2xl border-4 border-neon-purple/30"
              />
            </div>
          )}
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-black mb-2">
              <span className="gradient-text">{name}</span>
            </h1>
            {genre && (
              <span className="inline-block bg-neon-purple/20 text-neon-purple px-3 py-1 rounded-full text-sm font-semibold mb-4">
                {genre}
              </span>
            )}
            {bio && <p className="text-gray-300 mb-4 leading-relaxed">{bio}</p>}
            {instagram && (
              <a
                href={`https://instagram.com/${instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 gradient-bg px-4 py-2 rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                📸 @{instagram.replace('@', '')}
              </a>
            )}
          </div>
        </div>

        {djReels.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">🎬 Reels by {name}</h2>
            <ReelFeed reels={djReels} />
          </div>
        )}
      </div>
    </main>
  )
}

export async function generateStaticParams() {
  const djs = await getDJs()
  return djs.map((dj) => ({ slug: dj.slug }))
}