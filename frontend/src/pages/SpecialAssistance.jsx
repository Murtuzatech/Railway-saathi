import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { API_URL } from '../config.js'

function SpecialAssistance() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  // Which guide is open
  const [openId, setOpenId] = useState(null)

  // Load the guides from the backend (public, no token)
  useEffect(() => {
    fetch(`${API_URL}/api/special-assistance`)
      .then((res) => res.json())
      .then(setData)
      .catch(() => setError('Cannot reach the server. You can also call 139 for help.'))
  }, [])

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

      <main className="mx-auto max-w-4xl px-4 pb-28 sm:px-8">
        {/* Title */}
        <section className="animate-auth-rise py-4 text-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl">♿ Special Assistance</h1>
          <p className="mt-2 text-lg text-slate-300">Help for every passenger, step by step.</p>
        </section>

        {error && (
          <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-base text-red-200">
            {error}
          </p>
        )}

        {!data && !error && <div className="mt-6 h-40 animate-pulse rounded-2xl bg-white/5" />}

        {data && (
          <>
            {/* Helpline call button */}
            <a
              href={`tel:${data.helpline.number}`}
              className="mt-6 flex items-center justify-between gap-4 rounded-2xl bg-blue-600 p-5 text-white no-underline shadow-[0_10px_30px_rgba(37,99,235,0.35)] transition hover:-translate-y-0.5 hover:bg-blue-500"
            >
              <div>
                <p className="text-lg font-bold">{data.helpline.label}</p>
                <p className="mt-1 text-sm text-blue-100">{data.helpline.desc}</p>
              </div>
              <span className="text-4xl font-extrabold">{data.helpline.number}</span>
            </a>
            <p className="mt-2 text-center text-sm text-slate-400">Tap to call. This works on phones.</p>

            {/* Help guides */}
            <section className="mt-8 grid gap-3">
              {data.categories.map((c) => {
                const open = openId === c.id
                return (
                  <div key={c.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                    <button
                      onClick={() => setOpenId(open ? null : c.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left"
                    >
                      <span>
                        <span className="block text-lg font-semibold">
                          {c.icon} {c.title}
                        </span>
                        <span className="block text-sm text-slate-400">{c.summary}</span>
                      </span>
                      <span className="text-xl text-slate-400">{open ? '−' : '+'}</span>
                    </button>
                    {open && (
                      <ol className="list-decimal space-y-2 px-9 pb-5 text-base text-slate-200">
                        {c.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    )}
                  </div>
                )
              })}
            </section>

            <p className="mt-8 rounded-xl border border-brand-gold/30 bg-brand-gold/5 p-4 text-sm text-slate-300">
              ⚠️ {data.note}
            </p>
          </>
        )}
      </main>
    </div>
  )
}

export default SpecialAssistance