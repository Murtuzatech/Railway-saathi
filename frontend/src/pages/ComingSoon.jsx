import { Link, useLocation, useParams } from 'react-router-dom'

function ComingSoon() {
  const { slug } = useParams()
  const { state } = useLocation()
  // Option passed from the dashboard card (falls back to the url name)
  const option = state?.option
  const title = option?.title || slug.replace(/-/g, ' ')

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-brand-deep px-4 text-center">
      <span className="text-6xl">{option?.icon || '🚧'}</span>
      <h1 className="text-3xl font-bold capitalize">{title}</h1>
      <p className="max-w-md text-slate-400">This feature is being built. It will be available soon.</p>
      <Link
        to="/dashboard"
        className="rounded-xl bg-brand-gold px-6 py-3 font-semibold text-brand-navy no-underline"
      >
        ← Back to dashboard
      </Link>
    </div>
  )
}

export default ComingSoon