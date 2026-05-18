import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-black gradient-text mb-4">404</h1>
        <p className="text-xl text-gray-400 mb-8">This reel doesn&apos;t exist 🎬</p>
        <Link
          href="/"
          className="inline-block gradient-bg px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
        >
          Back to feed
        </Link>
      </div>
    </main>
  )
}