import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API_URL } from '../config.js'

const MAX_SIZE = 5 * 1024 * 1024
const ALLOWED = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp']

// Show file size in KB or MB
function formatSize(bytes) {
  return bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

function formatDate(value) {
  return new Date(value).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function MyJourney() {
  const navigate = useNavigate()
  const fileRef = useRef(null)
  const cameraRef = useRef(null)

  const [tickets, setTickets] = useState(null)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [uploading, setUploading] = useState(false)
  // Ticket waiting for delete confirmation
  const [confirmId, setConfirmId] = useState(null)
  // Changing this number reloads the list
  const [reload, setReload] = useState(0)

  // Calls the backend with the saved login token
  const authFetch = (path, options = {}) =>
    fetch(`${API_URL}/api/tickets${path}`, {
      ...options,
      headers: { ...(options.headers || {}), Authorization: `Bearer ${localStorage.getItem('token')}` },
    })

  const goToLogin = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  // Load my tickets
  useEffect(() => {
    authFetch('')
      .then(async (res) => {
        if (res.status === 401) return goToLogin()
        const data = await res.json()
        setTickets(data.tickets)
      })
      .catch(() => setError('Cannot reach the server. Is the backend running?'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reload])

  // Check the chosen file and upload it
  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setError('')
    setInfo('')

    if (!ALLOWED.includes(file.type)) return setError('Please choose a PDF, JPG, PNG or WEBP file.')
    if (file.size > MAX_SIZE) return setError('File is too large. Maximum size is 5 MB.')

    const form = new FormData()
    form.append('ticket', file)

    setUploading(true)
    try {
      // No Content-Type header here: the browser sets it for file uploads
      const res = await authFetch('', { method: 'POST', body: form })
      if (res.status === 401) return goToLogin()
      const data = await res.json().catch(() => ({}))
      if (!res.ok) return setError(data.message || 'Upload failed')
      setInfo('Ticket saved')
      setReload((n) => n + 1)
    } catch {
      setError('Cannot reach the server. Is the backend running?')
    } finally {
      setUploading(false)
    }
  }

  // Open the ticket in a new tab (the file needs the login token)
  const viewTicket = async (t) => {
    // Open the tab first, so the browser does not block it as a popup
    const tab = window.open('', '_blank')
    try {
      const res = await authFetch(`/${t.id}/file`)
      if (res.status === 401) {
        tab?.close()
        return goToLogin()
      }
      if (!res.ok) throw new Error('missing')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      if (tab) tab.location.href = url
      else window.location.href = url
    } catch {
      tab?.close()
      setError('Could not open this ticket.')
    }
  }

  const removeTicket = async (id) => {
    setError('')
    setInfo('')
    try {
      const res = await authFetch(`/${id}`, { method: 'DELETE' })
      if (res.status === 401) return goToLogin()
      if (!res.ok) return setError('Could not delete the ticket')
      setConfirmId(null)
      setInfo('Ticket deleted')
      setReload((n) => n + 1)
    } catch {
      setError('Cannot reach the server')
    }
  }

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
          <h1 className="text-3xl font-extrabold sm:text-4xl">🚆 My Journey</h1>
          <p className="mt-2 text-lg text-slate-300">Keep your tickets safe in one place</p>
        </section>

        {/* Hidden inputs: one for files, one that opens the camera on phones */}
        <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" onChange={handleFile} className="hidden" />
        <input ref={cameraRef} type="file" accept="image/*" capture="environment" onChange={handleFile} className="hidden" />

        {/* Upload box */}
        <section className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-xl font-bold">Add a ticket</h2>
          <p className="mt-1 text-base text-slate-300">
            PDF, JPG, PNG or WEBP, up to 5 MB. Reading the ticket details is coming soon.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="h-12 flex-1 cursor-pointer rounded-xl bg-brand-gold text-base font-semibold text-brand-navy disabled:cursor-wait disabled:opacity-70"
            >
              {uploading ? 'Uploading...' : '📄 Choose file'}
            </button>
            <button
              onClick={() => cameraRef.current?.click()}
              disabled={uploading}
              className="h-12 flex-1 cursor-pointer rounded-xl border border-white/20 bg-white/5 text-base font-semibold text-white transition hover:bg-white/10 disabled:cursor-wait disabled:opacity-70"
            >
              📷 Take photo
            </button>
          </div>
          <p className="mt-2 text-sm text-slate-400">"Take photo" opens the camera on phones.</p>
        </section>

        {error && (
          <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-base text-red-200">{error}</p>
        )}
        {info && (
          <p className="mt-4 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-3 text-base text-emerald-200">
            {info}
          </p>
        )}

        {/* My tickets */}
        <section className="mt-8">
          <h2 className="mb-3 text-xl font-bold">My tickets</h2>

          {!tickets && !error && <div className="h-24 animate-pulse rounded-2xl bg-white/5" />}

          {tickets && tickets.length === 0 && (
            <p className="rounded-xl border border-white/10 bg-white/5 p-5 text-base text-slate-300">
              No tickets yet. Add your first ticket above.
            </p>
          )}

          <div className="grid gap-3">
            {tickets?.map((t) => (
              <div key={t.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{t.mimeType === 'application/pdf' ? '📄' : '🖼️'}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-base font-semibold">{t.originalName}</p>
                    <p className="text-sm text-slate-400">
                      {formatSize(t.sizeBytes)} · {formatDate(t.uploadedAt)}
                    </p>
                  </div>
                </div>

                {confirmId === t.id ? (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-slate-200">Delete this ticket for good?</span>
                    <button
                      onClick={() => removeTicket(t.id)}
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
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => viewTicket(t)}
                      className="h-10 cursor-pointer rounded-lg border border-white/20 px-4 text-sm font-medium hover:bg-white/10"
                    >
                      View
                    </button>
                    <button
                      onClick={() => setConfirmId(t.id)}
                      className="h-10 cursor-pointer rounded-lg border border-red-400/40 px-4 text-sm font-medium text-red-300 hover:bg-red-500/10"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default MyJourney