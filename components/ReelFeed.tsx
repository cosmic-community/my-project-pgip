import { Reel } from '@/types'
import ReelCard from '@/components/ReelCard'

export default function ReelFeed({ reels }: { reels: Reel[] }) {
  if (!reels || reels.length === 0) {
    return (
      <div className="text-center py-12 bg-white/5 rounded-2xl border border-white/10">
        <p className="text-gray-400">No reels yet. Check back soon! 🎬</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
      {reels.map((reel) => (
        <ReelCard key={reel.id} reel={reel} />
      ))}
    </div>
  )
}