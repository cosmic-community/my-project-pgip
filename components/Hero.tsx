export default function Hero({ reelCount, djCount }: { reelCount: number; djCount: number }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg opacity-20 blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24 text-center">
        <div className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1 text-xs font-semibold mb-6">
          🔥 LIVE FROM THE BOOTH
        </div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
          Feel the <span className="gradient-text">Beat</span>
          <br />
          One Reel at a Time
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Discover the hottest DJ event reels, follow your favorite artists, and never miss a drop.
        </p>
        <div className="flex justify-center gap-6 text-sm">
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-3">
            <div className="text-2xl font-black gradient-text">{reelCount}</div>
            <div className="text-gray-400">Reels</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-2xl px-6 py-3">
            <div className="text-2xl font-black gradient-text">{djCount}</div>
            <div className="text-gray-400">DJs</div>
          </div>
        </div>
      </div>
    </section>
  )
}