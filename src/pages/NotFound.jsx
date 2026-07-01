import { Link } from 'react-router-dom'

const NotFound = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-10 text-center">
    <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 px-10 py-16 shadow-[0_20px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">
      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-yellow-400">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 max-w-lg text-slate-400">The page you’re looking for has moved or doesn’t exist. Return to the learning hub and continue your journey.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-yellow-400 px-6 py-3 font-semibold text-slate-950">Go Home</Link>
    </div>
  </div>
)

export default NotFound
