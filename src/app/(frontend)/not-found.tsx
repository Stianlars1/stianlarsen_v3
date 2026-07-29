import Link from 'next/link'

export default function NotFoundPage() {
  return (
    <main className="standalone-message">
      <p className="mono-label">404</p>
      <h1>Page not found</h1>
      <p>The page may have moved or is not published.</p>
      <Link className="text-action" href="/">
        Return home
      </Link>
    </main>
  )
}

