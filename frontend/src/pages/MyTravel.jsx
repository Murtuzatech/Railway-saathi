import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API_URL } from '../config.js'

// Today's date as YYYY-MM-DD in the user's own time zone
const todayString = () => new Date().toLocaleDateString('en-CA')

// Show 2026-12-25 as 25 Dec 2026
const prettyDate = (value) =>
  new Date(`${value}T00:00:00`).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

const emptyForm = { trainNumber: '', trainName: '', fromStation: '', toStation: '', travelDate: '' }

function MyTravel() {
  const navigate = useNavigate()
  const [trips, setTrips] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)
  const [tab, setTab] = useState('upcoming')
  // Trip waiting for delete confirmation
  const [confirmId, setConfirmId] = useState(null)
  // Changing this number reloads the list
  const [reload, setReload] = useState(0)

  // Calls the backend with the saved login token
  const authFetch = (path = '', options = {}) =>
    fetch(`${API_URL}/api/trips${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    })

  const goToLogin = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  // Load my journeys
  useEffect(() => {
    authFetch()
      .then(async (res) => {
        if (res.status === 401) return goToLogin()
        const data = await res.json()
        setTrips(data.trips)
      })
      .catch(() => setError('Cannot reach the server. Is the backend running?'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reload])

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const addTrip = async (e) => {
    e.preventDefault()
    setError('')
    setInfo('')
    if (form.fromStation.trim().length < 2) return setError('Enter the starting station')
    if (form.toStation.trim().length < 2) return setError('Enter the destination station')
    if (!form.travelDate) return setError('Choose the travel date')

    setBusy(true)
    try {
      const res = await authFetch('', { method: 'POST', body: JSON.stringify(form) })
      if (res.status === 401) return goToLogin()
      const data = await res.json().catch(() => ({}))
      if (!res.ok) return setError(data.message || 'Could not save the journey')
      setForm(emptyForm)
      setInfo('Journey saved')
      // Show the tab where the new journey will appear
      setTab(form.travelDate >= todayString() ? 'upcoming' : 'completed')
      setReload((n) => n + 1)
    } catch {
      setError('Cannot reach the server. Is the backend running?')
    } finally {
      setBusy(false)
    }
  }

  const removeTrip = async (id) => {
    setError('')
    setInfo('')
    try {
      const res = await authFetch(`/${id}`, { method: 'DELETE' })
      if (res.status === 401) return goToLogin()
      if (!res.ok) return setError('Could not delete the journey')
      setConfirmId(null)
      setInfo('Journey deleted')
      setReload((n) => n + 1)
    } catch {
      setError('Cannot reach the server')
    }
  }

  // Split journeys by date: today and later is upcoming
  const today = todayString()
  const upcoming = (trips || []).filter((t) => t.travelDate >= today)
  const completed = (trips || []).filter((t) => t.travelDate < today).reverse()
  const shown = tab === 'upcoming' ? upcoming : completed

  const inputClass =
    'h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-base text-white outline-none placeholder:text-slate-500 focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/20'

  return (
    <div className="min-h-dvh bg-brand-deep bg-[radial-gradient(circle_at_50%_-10%,#16409a_0%,transparent_45%)]">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-4 sm:px-8">
        <Link to="/dashboard" className="text-base font-medium text-slate-300 no-underline hover:text-white">
          ← Dashboard
        </Link>
        <span className="text-lg font-bold">
          Railway<span className="text-brand-gold">Saathi</span>
        </span>
      </header>

      <main className="mx-auto max-w-3xl px-4 pb-28 sm:px-8">
        <section className="animate-auth-rise py-4 text-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl">🧳 My Travel</h1>
          <p className="mt-2 text-lg text-slate-300">Your journeys, past and planned</p>
        </section>

        {/* Add journey form */}
        <form onSubmit={addTrip} className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-xl font-bold">Add a journey</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="fromStation" className={inputClass} placeholder="From station *" value={form.fromStation} onChange={handleChange} />
            <input name="toStation" className={inputClass} placeholder="To station *" value={form.toStation} onChange={handleChange} />
            <input name="trainNumber" className={inputClass} placeholder="Train number (optional)" value={form.trainNumber} onChange={handleChange} />
            <input name="trainName" className={inputClass} placeholder="Train name (optional)" value={form.trainName} onChange={handleChange} />
          </div>
          <div>
            <label htmlFor="travelDate" className="mb-1.5 block text-sm font-medium text-slate-300">
              Travel date *
            </label>
            <input id="travelDate" name="travelDate" type="date" className={inputClass} value={form.travelDate} onChange={handleChange} />
          </div>
          <button
            type="submit"
            disabled={busy}
            className="h-12 w-full cursor-pointer rounded-xl bg-brand-gold text-base font-semibold text-brand-navy disabled:cursor-wait disabled:opacity-70"
          >
            {busy ? 'Saving...' : 'Save journey'}
          </button>
          <p className="text-sm text-slate-400">You type the train details yourself. The app does not look them up yet.</p>
        </form>

        {error && (
          <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-base text-red-200">{error}</p>
        )}
        {info && (
          <p className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-base text-emerald-200">
            {info}
          </p>
        )}

        {/* Tabs */}
        <div className="mt-8 grid grid-cols-2 gap-2 rounded-xl bg-white/5 p-1">
          {[
            ['upcoming', `Upcoming (${upcoming.length})`],
            ['completed', `Completed (${completed.length})`],
          ].map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`h-11 cursor-pointer rounded-lg text-base font-semibold transition ${
                tab === key ? 'bg-brand-gold text-brand-navy' : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Journey list */}
        <section className="mt-4">
          {!trips && !error && <div className="h-24 animate-pulse rounded-2xl bg-white/5" />}

          {trips && shown.length === 0 && (
            <p className="rounded-xl border border-white/10 bg-white/5 p-5 text-base text-slate-300">
              {tab === 'upcoming'
                ? 'No upcoming journeys. Add one above.'
                : 'No completed journeys yet. A journey moves here once its date has passed.'}
            </p>
          )}

          <div className="grid gap-3">
            {shown.map((t) => (
              <div key={t.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-lg font-bold">
                  {t.fromStation} <span className="text-brand-gold">→</span> {t.toStation}
                </p>
                <p className="mt-1 text-base text-slate-300">📅 {prettyDate(t.travelDate)}</p>
                {(t.trainNumber || t.trainName) && (
                  <p className="text-base text-slate-400">
                    🚆 {[t.trainNumber, t.trainName].filter(Boolean).join(' · ')}
                  </p>
                )}

                {confirmId === t.id ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-slate-200">Delete this journey?</span>
                    <button
                      onClick={() => removeTrip(t.id)}
                      className="h-10 cursor-pointer rounded-lg bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-500"
                    >
                      Yes, delete
                    </button>
                    <button
                      onClick={() => setConfirmId(null)}
                      className="h-10 cursor-pointer rounded-lg border border-white/20 px-4 text-sm font-medium hover:bg-white/10"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmId(t.id)}
                    className="mt-3 h-10 cursor-pointer rounded-lg border border-red-400/40 px-4 text-sm font-medium text-red-300 hover:bg-red-500/10"
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default MyTravel