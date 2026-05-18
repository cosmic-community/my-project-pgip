import { getReels, getDJs } from '@/lib/cosmic'
import Header from '@/components/Header'
import ReelFeed from '@/components/ReelFeed'
import DJGrid from '@/components/DJGrid'
import Hero from '@/components/Hero'

export default async function HomePage() {
  const [reels, djs] = await Promise.all([getReels(), getDJs()])

  return (
    <main className="min-h-screen pb-20">
      <Header />
      <Hero reelCount={reels.length} djCount={djs.length} />
      
      <section id="reels" className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-black">
            🎬 Latest <span className="gradient-text">Reels</span>
          </h2>
        </div>
        <ReelFeed reels={reels} />
      </section>

      <section id="djs" className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-black">
            🎧 Featured <span className="gradient-text">DJs</span>
          </h2>
        </div>
        <DJGrid djs={djs} />
      </section>
    </main>
  )
}