import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { API_URL } from '../config.js'

function Emergency() {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  // Which situation guide is open
  const [openId, setOpenId] = useState(null)

  // Load emergency info from the backend (public, no token)
  useEffect(() => {
    fetch(`${API_URL}/api/emergency`)
      .then((res) => res.json())
      .then(setData)
      .catch(() => setError('Cannot reach the server. If you are in danger, call 112 now.'))
  }, [])

  const primary = data?.contacts.filter((c) => c.primary) || []
  const others = data?.contacts.filter((c) => !c.primary) || []

  return (
    <div className="min-h-dvh bg-brand-deep bg-[radial-gradient(circle_at_50%_-10%,#7f1d1d_0%,transparent_45%)]">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-4 sm:px-8">
        <Link to="/dashboard" className="text-base font-medium text-slate-300 no-underline hover:text-white">
          ← Dashboard
        </Link>
        <span className="text-lg font-bold">
          Railway<span className="text-brand-gold">Saathi</span>
        </span>
      </header>

      <main className="mx-auto max-w-4xl px-4 pb-16 sm:px-8">
        {/* Title */}
        <section className="animate-auth-rise py-4 text-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl">🚨 Emergency &amp; Safety</h1>
          <p className="mt-2 text-lg text-slate-300">In danger? Call first. Read later.</p>
        </section>

        {error && (
          <p className="mt-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-base text-red-200">
            {error}
          </p>
        )}

        {!data && !error && <div className="mt-6 h-40 animate-pulse rounded-2xl bg-white/5" />}

        {data && (
          <>
            {/* Two big call buttons */}
            <section className="mt-6 grid gap-4 sm:grid-cols-2">
              {primary.map((c) => (
                <a
                  key={c.number}
                  href={`tel:${c.number}`}
                  className="flex items-center justify-between gap-4 rounded-2xl bg-red-600 p-5 text-white no-underline shadow-[0_10px_30px_rgba(220,38,38,0.35)] transition hover:-translate-y-0.5 hover:bg-red-500"
                >
                  <div>
                    <p className="text-lg font-bold">{c.label}</p>
                    <p className="mt-1 text-sm text-red-100">{c.desc}</p>
                  </div>
                  <span className="text-4xl font-extrabold">{c.number}</span>
                </a>
              ))}
            </section>
            <p className="mt-2 text-center text-sm text-slate-400">
              Tap a number to call. This works on phones.
            </p>

            {/* Other numbers */}
            <section className="mt-8">
              <h2 className="mb-3 text-xl font-bold">More helplines</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {others.map((c) => (
                  <a
                    key={c.number}
                    href={`tel:${c.number}`}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 p-4 no-underline transition hover:border-red-400/60"
                  >
                    <div>
                      <p className="text-base font-semibold text-white">{c.label}</p>
                      <p className="text-sm text-slate-400">{c.desc}</p>
                    </div>
                    <span className="text-2xl font-bold text-brand-gold">{c.number}</span>
                  </a>
                ))}
              </div>
            </section>

            {/* What to do guides */}
            <section className="mt-8">
              <h2 className="mb-3 text-xl font-bold">What should I do?</h2>
              <div className="grid gap-3">
                {data.situations.map((s) => {
                  const open = openId === s.id
                  return (
                    <div key={s.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                      <button
                        onClick={() => setOpenId(open ? null : s.id)}
                        className="flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left"
                      >
                        <span className="text-lg font-semibold">
                          {s.icon} {s.title}
                        </span>
                        <span className="text-xl text-slate-400">{open ? '−' : '+'}</span>
                      </button>
                      {open && (
                        <ol className="list-decimal space-y-2 px-9 pb-5 text-base text-slate-200">
                          {s.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>

            {/* Official channels */}
            <section className="mt-8">
              <h2 className="mb-3 text-xl font-bold">Official complaint channels</h2>
              {data.channels.map((ch) => (
                <a
                  key={ch.url}
                  href={ch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-white/10 bg-white/5 p-4 no-underline transition hover:border-brand-gold/60"
                >
                  <p className="text-base font-semibold text-brand-gold">{ch.label} ↗</p>
                  <p className="text-sm text-slate-400">{ch.desc}</p>
                </a>
              ))}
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

export default Emergency