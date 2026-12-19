import { Link, useLocation } from 'react-router-dom'

// Floating SOS button shown on logged-in pages
function SosButton() {
  const { pathname } = useLocation()

  // Hide on welcome, login and on the emergency pages themselves
  const show = pathname.startsWith('/dashboard') && !pathname.includes('emergency')
  if (!show) return null

  return (
    <Link
      to="/emergency"
      aria-label="Emergency help"
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 rounded-full bg-red-600 px-5 py-4 text-base font-extrabold text-white no-underline shadow-[0_10px_30px_rgba(220,38,38,0.5)] transition hover:scale-105 hover:bg-red-500"
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-red-500/40" />
      🚨 SOS
    </Link>
  )
}

export default SosButton