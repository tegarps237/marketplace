import './globals.css'
import Link from 'next/link'
export const metadata = { title: 'GTech Marketplace - Final', description: 'Apple-like marketplace UI (Pexels/Burst ready)' }
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased bg-white text-slate-900">
        <header className="sticky top-0 z-50 backdrop-blur-sm bg-white/60 border-b border-slate-100">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="text-2xl font-semibold">GTech</span>
              <nav className="hidden md:flex gap-6 text-sm text-neutral">
                <Link href="/">Home</Link>
                <Link href="/search">Search</Link>
                <Link href="/login">Login</Link>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/cart" className="text-sm text-neutral">Cart</Link>
            </div>
          </div>
        </header>
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>
        <footer className="mt-20 border-t border-slate-100 py-8 text-center text-sm text-neutral">
          © {new Date().getFullYear()} GTech Digital Asia
        </footer>
      </body>
    </html>
  )
}
