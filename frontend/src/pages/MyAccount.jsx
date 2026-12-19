import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API_URL } from '../config.js'

// Small helper: calls the backend with the saved login token
async function api(path, options = {}) {
  const token = localStorage.getItem('token')
  const res = await fetch(`${API_URL}/api/account${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
  })
  const data = await res.json().catch(() => ({}))
  return { res, data }
}

function MyAccount() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loadError, setLoadError] = useState('')

  // Name form
  const [name, setName] = useState('')
  const [nameMsg, setNameMsg] = useState({ type: '', text: '' })
  const [nameBusy, setNameBusy] = useState(false)

  // Password form
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwMsg, setPwMsg] = useState({ type: '', text: '' })
  const [pwBusy, setPwBusy] = useState(false)

  // Send the user to login if the token is missing or no longer valid
  const goToLogin = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  // Load the profile once
  useEffect(() => {
    api('')
      .then(({ res, data }) => {
        if (res.status === 401) return goToLogin()
        setUser(data.user)
        setName(data.user.name)
      })
      .catch(() => setLoadError('Cannot reach the server. Is the backend running?'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const saveName = async (e) => {
    e.preventDefault()
    setNameMsg({ type: '', text: '' })
    if (name.trim().length < 2) return setNameMsg({ type: 'error', text: 'Please enter your full name' })

    setNameBusy(true)
    try {
      const { res, data } = await api('/name', { method: 'PUT', body: JSON.stringify({ name }) })
      if (res.status === 401) return goToLogin()
      if (!res.ok) return setNameMsg({ type: 'error', text: data.message || 'Could not save' })
      setUser(data.user)
      // Keep the browser copy of the user in sync
      localStorage.setItem('user', JSON.stringify({ id: data.user.id, name: data.user.name, email: data.user.email }))
      setNameMsg({ type: 'ok', text: 'Name updated' })
    } catch {
      setNameMsg({ type: 'error', text: 'Cannot reach the server' })
    } finally {
      setNameBusy(false)
    }
  }

  const savePassword = async (e) => {
    e.preventDefault()
    setPwMsg({ type: '', text: '' })
    if (pw.next.length < 8) return setPwMsg({ type: 'error', text: 'New password must be at least 8 characters' })
    if (pw.next !== pw.confirm) return setPwMsg({ type: 'error', text: 'New passwords do not match' })

    setPwBusy(true)
    try {
      const { res, data } = await api('/password', {
        method: 'PUT',
        body: JSON.stringify({ currentPassword: pw.current, newPassword: pw.next }),
      })
      if (res.status === 401) return goToLogin()
      if (!res.ok) return setPwMsg({ type: 'error', text: data.message || 'Could not change password' })
      setPw({ current: '', next: '', confirm: '' })
      setPwMsg({ type: 'ok', text: 'Password changed successfully' })
    } catch {
      setPwMsg({ type: 'error', text: 'Cannot reach the server' })
    } finally {
      setPwBusy(false)
    }
  }

  const inputClass =
    'h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-base text-white outline-none placeholder:text-slate-500 focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/20'

  const Msg = ({ m }) =>
    m.text ? (
      <p
        className={`rounded-lg border px-3 py-2 text-sm ${
          m.type === 'ok'
            ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
            : 'border-red-400/40 bg-red-500/10 text-red-300'
        }`}
      >
        {m.text}
      </p>
    ) : null

  const joined = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })
    : ''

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

      <main className="mx-auto max-w-2xl px-4 pb-28 sm:px-8">
        <section className="animate-auth-rise py-4 text-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl">👤 My Account</h1>
          <p className="mt-2 text-lg text-slate-300">Your profile and security</p>
        </section>

        {loadError && (
          <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-base text-red-200">
            {loadError}
          </p>
        )}

        {!user && !loadError && <div className="mt-6 h-48 animate-pulse rounded-2xl bg-white/5" />}

        {user && (
          <>
            {/* Profile card */}
            <section className="mt-6 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-gold text-2xl font-extrabold text-brand-navy">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xl font-bold">{user.name}</p>
                <p className="truncate text-base text-slate-300">{user.email}</p>
                {joined && <p className="mt-1 text-sm text-slate-400">Member since {joined}</p>}
              </div>
            </section>

            {/* Change name */}
            <form onSubmit={saveName} className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
              <h2 className="text-xl font-bold">Change name</h2>
              <label htmlFor="acc-name" className="block text-sm font-medium text-slate-300">
                Full name
              </label>
              <input id="acc-name" className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
              <Msg m={nameMsg} />
              <button
                type="submit"
                disabled={nameBusy}
                className="h-12 w-full cursor-pointer rounded-xl bg-brand-gold text-base font-semibold text-brand-navy disabled:cursor-wait disabled:opacity-70"
              >
                {nameBusy ? 'Saving...' : 'Save name'}
              </button>
            </form>

            {/* Change password */}
            <form onSubmit={savePassword} className="mt-6 space-y-3 rounded-2xl border border-white/10 bg-white/5 p-5">
              <h2 className="text-xl font-bold">Change password</h2>
              <input
                type="password"
                className={inputClass}
                placeholder="Current password"
                autoComplete="current-password"
                value={pw.current}
                onChange={(e) => setPw({ ...pw, current: e.target.value })}
              />
              <input
                type="password"
                className={inputClass}
                placeholder="New password (8+ characters)"
                autoComplete="new-password"
                value={pw.next}
                onChange={(e) => setPw({ ...pw, next: e.target.value })}
              />
              <input
                type="password"
                className={inputClass}
                placeholder="Confirm new password"
                autoComplete="new-password"
                value={pw.confirm}
                onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
              />
              <Msg m={pwMsg} />
              <button
                type="submit"
                disabled={pwBusy}
                className="h-12 w-full cursor-pointer rounded-xl bg-brand-gold text-base font-semibold text-brand-navy disabled:cursor-wait disabled:opacity-70"
              >
                {pwBusy ? 'Saving...' : 'Change password'}
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  )
}

export default MyAccount