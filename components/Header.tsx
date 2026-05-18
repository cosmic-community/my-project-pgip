import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-lg bg-black/60 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-black">
          <span className="gradient-text">DJ</span>
          <span className="text-white">Reels</span>
          <span className="ml-1">🎧</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/#reels" className="hover:text-neon-pink transition-colors">
            Reels
          </Link>
          <Link href="/#djs" className="hover:text-neon-cyan transition-colors">
            DJs
          </Link>
        </nav>
      </div>
    </header>
  )
}