import Link from 'next/link'
import { DJ } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function DJGrid({ djs }: { djs: DJ[] }) {
  if (!djs || djs.length === 0) {
    return (
      <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10">
        <p className="text-gray-400">No DJs yet. Check back soon! 🎧</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {djs.map((dj) => {
        const name = getMetafieldValue(dj.metadata?.name) || dj.title
        const genre = getMetafieldValue(dj.metadata?.genre)
        const photo = dj.metadata?.profile_photo

        return (
          <Link
            key={dj.id}
            href={`/djs/${dj.slug}`}
            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-neon-purple/50 transition-all"
          >
            <div className="aspect-square relative overflow-hidden">
              {photo ? (
                <img
                  src={`${photo.imgix_url}?w=500&h=500&fit=crop&auto=format,compress`}
                  alt={name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full gradient-bg flex items-center justify-center">
                  <span className="text-5xl">🎧</span>
                </div>
              )}
            </div>
            <div className="p-3">
              <h3 className="font-bold text-white truncate">{name}</h3>
              {genre && (
                <span className="inline-block mt-1 text-xs text-neon-purple font-semibold">
                  {genre}
                </span>
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}