import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-2 max-w-md text-slate-300">
        The page you are looking for has moved or does not exist.
      </p>
      <Link to="/" className="mt-6 inline-flex rounded-lg bg-white px-4 py-2 font-medium text-slate-950">
        Return Home
      </Link>
    </section>
  )
}
