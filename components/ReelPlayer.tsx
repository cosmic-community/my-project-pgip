import Link from 'next/link'
import { Reel } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ReelPlayer({ reel }: { reel: Reel }) {
  const title = getMetafieldValue(reel.metadata?.title) || reel.title
  const caption = getMetafieldValue(reel.metadata?.caption)
  const cover = reel.metadata?.cover_image
  const video = reel.metadata?.video_file
  const dj = reel.metadata?.featured_dj
  const music = getMetafieldValue(reel.metadata?.music_track)
  const hashtags = getMetafieldValue(reel.metadata?.hashtags)
  const eventDate = getMetafieldValue(reel.metadata?.event_date)
  const location = getMetafieldValue(reel.metadata?.event_location)

  const djName = dj ? (getMetafieldValue(dj.metadata?.name) || dj.title) : ''
  const djPhoto = dj?.metadata?.profile_photo
  const djInstagram = dj ? getMetafieldValue(dj.metadata?.instagram_handle) : ''

  const formattedDate = eventDate
    ? new Date(eventDate).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <div className="space-y-6">
      <div className="relative aspect-[9/16] max-w-md mx-auto rounded-3xl overflow-hidden bg-gray-900 border border-white/10 shadow-2xl shadow-neon-purple/20">
        {video ? (
          <video
            src={video.url}
            poster={cover ? `${cover.imgix_url}?w=600&h=1066&fit=crop&auto=format,compress` : undefined}
            controls
            autoPlay
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : cover ? (
          <img
            src={`${cover.imgix_url}?w=600&h=1066&fit=crop&auto=format,compress`}
            alt={title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full gradient-bg flex items-center justify-center">
            <span className="text-6xl">🎬</span>
          </div>
        )}
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <h1 className="text-2xl md:text-3xl font-black mb-3">{title}</h1>

        {dj && (
          <Link
            href={`/djs/${dj.slug}`}
            className="flex items-center gap-3 mb-4 group"
          >
            {djPhoto && (
              <img
                src={`${djPhoto.imgix_url}?w=120&h=120&fit=crop&auto=format,compress`}
                alt={djName}
                className="w-12 h-12 rounded-full object-cover border-2 border-neon-pink"
              />
            )}
            <div>
              <p className="text-xs text-gray-400">Featured DJ</p>
              <p className="font-bold text-neon-pink group-hover:text-neon-cyan transition-colors">
                🎧 {djName}
              </p>
            </div>
          </Link>
        )}

        {caption && (
          <p className="text-gray-200 mb-4 leading-relaxed whitespace-pre-wrap">
            {caption}
          </p>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {formattedDate && (
            <div className="bg-black/40 rounded-xl p-3">
              <div className="text-gray-400 text-xs mb-1">📅 Event Date</div>
              <div className="font-semibold">{formattedDate}</div>
            </div>
          )}
          {location && (
            <div className="bg-black/40 rounded-xl p-3">
              <div className="text-gray-400 text-xs mb-1">📍 Location</div>
              <div className="font-semibold">{location}</div>
            </div>
          )}
          {music && (
            <div className="bg-black/40 rounded-xl p-3 sm:col-span-2">
              <div className="text-gray-400 text-xs mb-1">🎵 Music Track</div>
              <div className="font-semibold">{music}</div>
            </div>
          )}
        </div>

        {hashtags && (
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-neon-cyan text-sm font-medium">{hashtags}</p>
          </div>
        )}

        {djInstagram && (
          <a
            href={`https://instagram.com/${djInstagram.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 gradient-bg px-4 py-2 rounded-full font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            📸 Follow on Instagram
          </a>
        )}
      </div>
    </div>
  )
}