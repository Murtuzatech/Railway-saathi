  // Upload Ticket buttons now open the My Journey page
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API_URL } from '../config.js'

// --------------------------------------------------
// ICON COMPONENT - No external icon package required
// -------------------------------------------------
function Icon({ name, size = 20, className = '' }) {
  const paths = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    train: <><rect x="5" y="2" width="14" height="17" rx="4" /><path d="M5 10h14M8 19l-2 3m10-3 2 3M8 6h.01M16 6h.01M8 15h8" /><path d="m7 19-2 2m12-2 2 2" /></>,
    luggage: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M8 11v6m8-6v6M7 21v1m10-1v1" /></>,
    map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z" /><path d="M9 3v15m6-12v15" /></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    bot: <><rect x="3" y="7" width="18" height="14" rx="3" /><path d="M12 3v4m-4 6h.01M16 13h.01M8 17h8M2 12H3m18 0h1" /></>,
    compass: <><circle cx="12" cy="12" r="10" /><path d="m16.2 7.8-2.8 6.4-6.4 2.8 2.8-6.4z" /></>,
    message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 3.9a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z" /></>,
    shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" /><path d="m9 12 2 2 4-4" /></>,
    accessibility: <><circle cx="12" cy="4" r="2" /><path d="M4 8h16M12 8v5m0 0-5 8m5-8 5 8" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    upload: <><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m17 8-5-5-5 5m5-5v12" /></>,
    clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" /></>,
    moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />,
    logout: <><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><path d="m16 17 5-5-5-5m5 5H9" /></>,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    ticket: <><path d="M2 9a3 3 0 0 0 0 6v4h20v-4a3 3 0 0 0 0-6V5H2z" /><path d="M13 5v2m0 4v2m0 4v2" /></>,
    sparkle: <><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z" /><path d="m19 14 1 2 2 1-2 1-1 2-1-2-2-1 2-1z" /></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
    close: <><path d="m18 6-12 12M6 6l12 12" /></>,
    refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3" /></>,
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name] || paths.dashboard}
    </svg>
  )
}

// --------------------------------------------------
// DASHBOARD CONFIGURATION
// --------------------------------------------------

const iconMap = {
  'my-journey': 'train',
  'my-travel': 'luggage',
  'station-navigation': 'map',
  notifications: 'bell',
  'my-account': 'user',
  'ai-assistant': 'bot',
  'ai-journey-planner': 'compass',
  'ai-passenger-help': 'message',
  'emergency-safety': 'shield',
  'special-assistance': 'accessibility',
}

const cardGradients = [
  'from-blue-500/20 to-cyan-500/5',
  'from-violet-500/20 to-purple-500/5',
  'from-cyan-500/20 to-blue-500/5',
  'from-amber-500/20 to-orange-500/5',
  'from-emerald-500/20 to-green-500/5',
  'from-indigo-500/25 to-blue-500/5',
  'from-fuchsia-500/20 to-pink-500/5',
  'from-teal-500/20 to-cyan-500/5',
  'from-red-500/20 to-rose-500/5',
  'from-sky-500/20 to-indigo-500/5',
]

// --------------------------------------------------
// GREETING
// --------------------------------------------------

function getGreeting() {
  const hour = new Date().getHours()

  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

// --------------------------------------------------
// MAIN DASHBOARD
// --------------------------------------------------

function Dashboard() {
  const navigate = useNavigate()

  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [now, setNow] = useState(new Date())
  const [search, setSearch] = useState('')
  const [darkMode, setDarkMode] = useState(true)
  const [mobileMenu, setMobileMenu] = useState(false)

  // All Upload Ticket buttons open the My Journey page
  const openUploadPage = () => navigate('/dashboard/my-journey')

  // Live clock
  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  // Fetch dashboard data from backend
  useEffect(() => {
    const token = localStorage.getItem('token')

    if (!token) {
      navigate('/login', { replace: true })
      return
    }

    let cancelled = false

    async function loadDashboard() {
      try {
        setError('')

        const response = await fetch(`${API_URL}/api/dashboard`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        if (response.status === 401) {
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          navigate('/login', { replace: true })
          return
        }

        if (!response.ok) {
          throw new Error('Unable to load dashboard data')
        }

        const result = await response.json()

        if (!cancelled) {
          setData(result)
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            'Cannot connect to RailwaySaathi server. Please check your backend.'
          )
        }
      }
    }

    loadDashboard()

    return () => {
      cancelled = true
    }
  }, [navigate])

  // Logout
  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  // Search all 10 backend options
  const filteredOptions = (data?.options || []).filter((option) => {
    const term = search.toLowerCase().trim()

    return (
      option.title.toLowerCase().includes(term) ||
      option.desc.toLowerCase().includes(term) ||
      option.slug.toLowerCase().includes(term)
    )
  })

  const firstName = data?.user?.name?.split(' ')[0] || 'Passenger'

  const formattedTime = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  })

  const formattedDate = now.toLocaleDateString('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  // Theme colors
  const page = darkMode
    ? 'bg-[#071426] text-white'
    : 'bg-slate-100 text-slate-900'

  const panel = darkMode
    ? 'bg-[#101f35] border-white/[0.07]'
    : 'bg-white border-slate-200'

  const muted = darkMode ? 'text-slate-400' : 'text-slate-500'

  const sidebarText = darkMode
    ? 'text-slate-300 hover:bg-white/[0.06]'
    : 'text-slate-600 hover:bg-slate-100'

  return (
    <div className={`min-h-screen ${page} transition-colors duration-300`}>
      {/* =========================================
          MOBILE TOP BAR
      ========================================== */}
      <div
        className={`sticky top-0 z-40 flex items-center justify-between border-b px-4 py-4 backdrop-blur-xl lg:hidden ${
          darkMode
            ? 'border-white/10 bg-[#071426]/90'
            : 'border-slate-200 bg-white/90'
        }`}
      >
        <Link to="/dashboard" className="flex items-center gap-2 no-underline">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20">
            <Icon name="train" size={21} />
          </div>
          <span className="text-lg font-extrabold tracking-tight">
            Railway<span className="text-amber-400">Saathi</span>
          </span>
        </Link>

        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className={`rounded-xl border p-2 ${panel}`}
          aria-label="Toggle menu"
        >
          <Icon name={mobileMenu ? 'close' : 'menu'} />
        </button>
      </div>

      {/* =========================================
          MAIN LAYOUT
      ========================================== */}
      <div className="flex min-h-screen">
        {/* =======================================
            SIDEBAR
        ======================================== */}
        <aside
          className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
            darkMode
              ? 'border-white/[0.07] bg-[#0b192c]'
              : 'border-slate-200 bg-white'
          } ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}`}
        >
          {/* Brand */}
          <div className="flex h-[82px] items-center gap-3 border-b border-white/[0.07] px-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/30">
              <Icon name="train" size={24} />
            </div>

            <div>
              <h2 className="text-lg font-extrabold tracking-tight">
                Railway<span className="text-amber-400">Saathi</span>
              </h2>
              <p className={`text-xs font-medium uppercase tracking-[1.5px] ${muted}`}>
                Travel with confidence
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto px-4 py-7">
            <p className={`mb-4 px-3 text-xs font-bold uppercase tracking-[2px] ${muted}`}>
              Workspace
            </p>

            <a
              href="#overview"
              onClick={() => setMobileMenu(false)}
              className="mb-2 flex items-center gap-3 rounded-xl bg-blue-500/15 px-4 py-3 text-sm font-semibold text-blue-400 no-underline ring-1 ring-blue-400/20"
            >
              <Icon name="dashboard" size={19} />
              Dashboard
            </a>

            <a
              href="#services"
              onClick={() => setMobileMenu(false)}
              className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium no-underline transition ${sidebarText}`}
            >
              <Icon name="compass" size={19} />
              All Services
            </a>

            {/* Opens the My Journey page */}
            <button
              type="button"
              onClick={() => {
                setMobileMenu(false)
                openUploadPage()
              }}
              className={`mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${sidebarText}`}
            >
              <Icon name="ticket" size={19} />
              Ticket Upload
            </button>

            <div className="my-7 border-t border-white/[0.07]" />

            <p className={`mb-4 px-3 text-xs font-bold uppercase tracking-[2px] ${muted}`}>
              Your Account
            </p>

            <Link
              to="/dashboard/my-account"
              className={`mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium no-underline transition ${sidebarText}`}
            >
              <Icon name="user" size={19} />
              My Account
            </Link>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`mb-2 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${sidebarText}`}
            >
              <Icon name={darkMode ? 'sun' : 'moon'} size={19} />
              {darkMode ? 'Light Appearance' : 'Dark Appearance'}
            </button>

            <button
              onClick={logout}
              className="mt-5 flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
            >
              <Icon name="logout" size={19} />
              Sign Out
            </button>
          </div>

          {/* Sidebar bottom profile */}
          <div className="border-t border-white/[0.07] p-4">
            <div className={`flex items-center gap-3 rounded-2xl border p-3 ${panel}`}>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 font-bold text-slate-950">
                {firstName.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold">
                  {data?.user?.name || 'Loading...'}
                </p>
                <p className={`truncate text-xs ${muted}`}>
                  RailwaySaathi Member
                </p>
              </div>

              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
            </div>
          </div>
        </aside>

        {/* Mobile sidebar overlay */}
        {mobileMenu && (
          <button
            aria-label="Close menu"
            onClick={() => setMobileMenu(false)}
            className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          />
        )}

        {/* =======================================
            MAIN CONTENT
        ======================================== */}
        <main className="min-w-0 flex-1">
          {/* TOP HEADER (large screens) */}
          <header
            className={`sticky top-0 z-30 hidden h-[82px] items-center justify-between border-b px-6 backdrop-blur-xl sm:px-8 lg:flex ${
              darkMode
                ? 'border-white/[0.07] bg-[#071426]/85'
                : 'border-slate-200 bg-white/85'
            }`}
          >
            {/* Search */}
            <div
              className={`flex w-full max-w-md items-center gap-3 rounded-xl border px-4 py-3 ${
                darkMode
                  ? 'border-white/10 bg-white/[0.04]'
                  : 'border-slate-200 bg-slate-50'
              }`}
            >
              <Icon name="search" size={19} className={muted} />

              <input
                type="text"
                placeholder="Search services, journeys, assistance..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  document.getElementById('services')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                  })
                }}
                className={`w-full bg-transparent text-sm outline-none placeholder:text-slate-500 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              />

              <span className={`hidden rounded border px-2 py-1 text-xs sm:block ${muted}`}>
                SEARCH
              </span>
            </div>

            {/* Header right */}
            <div className="ml-5 flex shrink-0 items-center gap-5">
              <div className="hidden text-right xl:block">
                <p className="text-sm font-bold text-amber-400">
                  <Icon name="clock" size={14} className="mr-1 inline" />
                  {formattedTime}
                </p>
                <p className={`mt-1 text-xs ${muted}`}>{formattedDate}</p>
              </div>

              <div className="h-9 w-px bg-white/10" />

              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`rounded-xl border p-2.5 transition hover:scale-105 ${panel}`}
                aria-label="Toggle theme"
              >
                <Icon name={darkMode ? 'sun' : 'moon'} size={19} />
              </button>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 font-bold text-slate-950 shadow-lg">
                  {firstName.charAt(0).toUpperCase()}
                </div>
                <div className="hidden xl:block">
                  <p className="text-sm font-bold">{firstName}</p>
                  <p className={`text-xs ${muted}`}>Passenger</p>
                </div>
              </div>
            </div>
          </header>

          {/* PAGE CONTENT (pb-28 keeps the floating SOS button off the content) */}
          <div className="mx-auto max-w-[1500px] px-4 pb-28 pt-7 sm:px-7 lg:px-9">
            {/* Search box for phones and tablets */}
            <div
              className={`mb-6 flex items-center gap-3 rounded-xl border px-4 py-3 lg:hidden ${
                darkMode
                  ? 'border-white/10 bg-white/[0.04]'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <Icon name="search" size={19} className={muted} />
              <input
                type="text"
                placeholder="Search services..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  document.getElementById('services')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'nearest',
                  })
                }}
                className={`w-full bg-transparent text-base outline-none placeholder:text-slate-500 ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}
              />
            </div>

            {/* ===================================
                HERO SECTION
            ==================================== */}
            <section
              id="overview"
              className="relative mb-8 overflow-hidden rounded-[28px] border border-blue-400/20 bg-gradient-to-br from-[#102d57] via-[#123e78] to-[#075985] p-6 shadow-2xl shadow-blue-950/30 sm:p-9 lg:p-10"
            >
              {/* Decorative background */}
              <div className="pointer-events-none absolute -right-16 -top-28 h-80 w-80 rounded-full border-[35px] border-white/[0.04]" />
              <div className="pointer-events-none absolute -bottom-36 right-28 h-80 w-80 rounded-full border-[1px] border-cyan-300/10" />
              <div className="pointer-events-none absolute right-12 top-10 hidden rotate-[-12deg] opacity-[0.09] lg:block">
                <Icon name="train" size={190} />
              </div>

              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-200">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    YOUR JOURNEY, OUR PRIORITY
                  </div>

                  <p className="mb-2 text-base font-medium text-blue-200">
                    {getGreeting()},
                  </p>

                  <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Hello, <span className="text-amber-400">{firstName}</span>
                    <span className="ml-2 inline-block animate-bounce">👋</span>
                  </h1>

                  <p className="mt-4 max-w-lg text-base leading-7 text-blue-100/80">
                    Your smarter railway travel companion. Manage your journeys,
                    explore stations and get intelligent travel assistance — all
                    in one place.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href="#services"
                      className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-base font-bold text-slate-950 no-underline shadow-lg shadow-amber-500/20 transition hover:-translate-y-1 hover:bg-amber-300"
                    >
                      Explore Services
                      <Icon name="chevron" size={17} />
                    </a>

                    {/* Opens the My Journey page */}
                    <button
                      type="button"
                      onClick={openUploadPage}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-base font-semibold text-white backdrop-blur transition hover:-translate-y-1 hover:bg-white/15"
                    >
                      <Icon name="upload" size={17} />
                      Upload Ticket
                    </button>
                  </div>
                </div>

                {/* Current time card inside hero (uses this device's clock) */}
                <div className="rounded-2xl border border-white/15 bg-black/25 p-5 backdrop-blur-md lg:min-w-[260px]">
                  <p className="text-xs font-semibold uppercase tracking-[2px] text-blue-200">
                    Current Time
                  </p>
                  <p className="mt-2 font-mono text-2xl font-extrabold text-amber-400 sm:text-3xl">
                    {formattedTime}
                  </p>
                  <p className="mt-1 text-sm text-blue-100/80">{formattedDate}</p>
                </div>
              </div>
            </section>

            {/* ===================================
                ERROR MESSAGE
            ==================================== */}
            {error && (
              <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-red-400/40 bg-red-500/10 px-5 py-4 text-sm text-red-300">
                <span>{error}</span>
                <button
                  onClick={() => setError('')}
                  className="rounded-lg p-1 hover:bg-red-500/20"
                  aria-label="Dismiss error"
                >
                  <Icon name="close" size={16} />
                </button>
              </div>
            )}

            {/* ===================================
                SERVICES GRID (10 BACKEND OPTIONS)
            ==================================== */}
            <section id="services" className="mb-10 scroll-mt-24">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[2px] text-blue-400">
                    Railway Services
                  </p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight">
                    What do you need help with today?
                  </h2>
                </div>

                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/15 px-3 py-1.5 text-sm font-medium transition hover:bg-white/10"
                  >
                    <Icon name="refresh" size={14} />
                    Clear search
                  </button>
                )}
              </div>

              {/* Loading Skeletons */}
              {!data && !error && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                  {Array.from({ length: 10 }).map((_, index) => (
                    <div
                      key={index}
                      className={`h-44 animate-pulse rounded-2xl border ${panel}`}
                    />
                  ))}
                </div>
              )}

              {/* Empty Search State */}
              {data && filteredOptions.length === 0 && (
                <div className={`rounded-2xl border p-8 text-center ${panel}`}>
                  <p className="text-base font-bold">No matching services found</p>
                  <p className={`mt-1 text-sm ${muted}`}>
                    Try searching with another keyword like &quot;ticket&quot;, &quot;AI&quot;, or &quot;safety&quot;.
                  </p>
                </div>
              )}

              {/* 10 Service Cards */}
              {data && filteredOptions.length > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
                  {filteredOptions.map((option, index) => {
                    const iconName = iconMap[option.slug] || 'dashboard'
                    const gradient = cardGradients[index % cardGradients.length]

                    return (
                      <Link
                        key={option.id}
                        to={`/dashboard/${option.slug}`}
                        state={{ option }}
                        className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-5 no-underline transition-all duration-300 hover:-translate-y-1.5 ${
                          option.urgent
                            ? 'border-red-500/40 bg-red-500/10 hover:border-red-400 hover:shadow-xl hover:shadow-red-500/15'
                            : `${panel} hover:border-blue-400/50 hover:shadow-xl hover:shadow-blue-500/10`
                        }`}
                      >
                        {/* Subtle gradient tint */}
                        <div
                          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-60 transition-opacity group-hover:opacity-100`}
                        />

                        <div className="relative z-10">
                          <div className="mb-4 flex items-center justify-between">
                            <div
                              className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                                option.urgent
                                  ? 'bg-red-500/20 text-red-400'
                                  : darkMode
                                  ? 'bg-white/[0.07] text-blue-300'
                                  : 'bg-blue-50 text-blue-600'
                              }`}
                            >
                              <Icon name={iconName} size={22} />
                            </div>

                            {option.ai && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-xs font-extrabold text-slate-950">
                                <Icon name="sparkle" size={11} />
                                AI
                              </span>
                            )}

                            {option.urgent && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/20 px-2.5 py-0.5 text-xs font-bold text-red-300">
                                <span className="h-2 w-2 animate-ping rounded-full bg-red-400" />
                                SOS
                              </span>
                            )}
                          </div>

                          <h3
                            className={`text-base font-bold leading-snug ${
                              darkMode ? 'text-white' : 'text-slate-900'
                            }`}
                          >
                            {option.title}
                          </h3>

                          <p className={`mt-1.5 text-sm leading-relaxed ${muted}`}>
                            {option.desc}
                          </p>
                        </div>

                        <div className="relative z-10 mt-5 flex items-center gap-1 text-sm font-semibold text-blue-400 transition-transform group-hover:translate-x-1">
                          Open service
                          <Icon name="arrow" size={14} />
                        </div>
                      </Link>
                    )
                  })}
                </div>
              )}
            </section>

            {/* ===================================
                QUICK TICKET SECTION
            ==================================== */}
            <section
              id="ticket-upload"
              className={`rounded-[26px] border p-6 sm:p-8 ${panel}`}
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-xl">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-3 py-1 text-xs font-semibold text-blue-400">
                    <Icon name="ticket" size={14} />
                    My Tickets
                  </div>

                  <h3 className="text-xl font-extrabold sm:text-2xl">
                    Keep your train tickets safe
                  </h3>

                  {/* Honest text: reading the ticket is not built yet */}
                  <p className={`mt-2 text-base leading-relaxed ${muted}`}>
                    Save a PDF or photo of your ticket. Reading the ticket
                    details is coming soon.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={openUploadPage}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-5 py-3 text-base font-bold text-white shadow-lg shadow-blue-500/25 transition hover:bg-blue-400"
                >
                  <Icon name="upload" size={18} />
                  <span>Add Ticket</span>
                </button>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  )
}

export default Dashboard