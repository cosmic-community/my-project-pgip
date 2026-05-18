import Link from 'next/link'
import { Reel } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ReelCard({ reel }: { reel: Reel }) {
  const title = getMetafieldValue(reel.metadata?.title) || reel.title
  const cover = reel.metadata?.cover_image
  const dj = reel.metadata?.featured_dj
  const location = getMetafieldValue(reel.metadata?.event_location)

  const djName = dj ? (getMetafieldValue(dj.metadata?.name) || dj.title) : ''

  return (
    <Link href={`/reels/${reel.slug}`} className="group relative block aspect-[9/16] rounded-2xl overflow-hidden bg-gray-900 border border-white/10 hover:border-neon-pink/50 transition-all">
      {cover ? (
        <img
          src={`${cover.imgix_url}?w=600&h=1066&fit=crop&auto=format,compress`}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      ) : (
        <div className="w-full h-full gradient-bg flex items-center justify-center">
          <span className="text-4xl">🎬</span>
        </div>
      )}
      
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      
      <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center">
        <span className="text-white text-sm">▶</span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-3">
        <h3 className="font-bold text-white text-sm md:text-base line-clamp-2 mb-1">{title}</h3>
        {djName && (
          <p className="text-xs text-neon-pink font-semibold">🎧 {djName}</p>
        )}
        {location && (
          <p className="text-xs text-gray-300 mt-1 line-clamp-1">📍 {location}</p>
        )}
      </div>
    </Link>
  )
}