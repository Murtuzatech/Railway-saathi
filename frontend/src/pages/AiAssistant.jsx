import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { API_URL } from '../config.js'

// A few starter questions the user can tap
const SUGGESTIONS = [
  'My train is missed. What should I do?',
  'मेरा सामान ट्रेन में खो गया है, क्या करूँ?',
  'How do I file a complaint about a coach?',
  'पहली बार ट्रेन से सफ़र कर रहा हूँ, मदद करें',
]

function AiAssistant() {
  const navigate = useNavigate()
  const bottomRef = useRef(null)

  // Chat lives only in this page (it is not saved anywhere)
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // Scroll to the newest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, busy])

  const goToLogin = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login', { replace: true })
  }

  const send = async (text) => {
    const clean = text.trim()
    if (!clean || busy) return

    setError('')
    const next = [...messages, { role: 'user', text: clean }]
    setMessages(next)
    setInput('')
    setBusy(true)

    try {
      const res = await fetch(`${API_URL}/api/ai/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
        body: JSON.stringify({ messages: next }),
      })
      if (res.status === 401) return goToLogin()
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setError(data.message || 'Something went wrong. Please try again.')
        return
      }
      setMessages([...next, { role: 'assistant', text: data.reply }])
    } catch {
      setError('Cannot reach the server. Is the backend running?')
    } finally {
      setBusy(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    send(input)
  }

  // Enter sends, Shift+Enter makes a new line
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send(input)
    }
  }

  return (
    <div className="flex h-dvh flex-col bg-brand-deep bg-[radial-gradient(circle_at_50%_-10%,#16409a_0%,transparent_45%)]">
      {/* Top bar */}
      <header className="flex items-center justify-between px-4 py-3 sm:px-8">
        <Link to="/dashboard" className="text-base font-medium text-slate-300 no-underline hover:text-white">
          ← Dashboard
        </Link>
        <span className="text-lg font-bold">
          Railway<span className="text-brand-gold">Saathi</span>
        </span>
      </header>

      {/* Safety strip: always visible */}
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm text-red-100">
          <span>In danger or need urgent help? Do not wait for the AI.</span>
          <a href="tel:112" className="rounded-lg bg-red-600 px-3 py-1.5 font-bold text-white no-underline hover:bg-red-500">
            Call 112
          </a>
        </div>
      </div>

      {/* Messages */}
      <main className="mx-auto w-full max-w-3xl flex-1 overflow-y-auto px-4 py-4 sm:px-8">
        {messages.length === 0 && (
          <section className="animate-auth-rise py-6 text-center">
            <h1 className="text-3xl font-extrabold sm:text-4xl">🤖 AI Railway Assistant</h1>
            <p className="mt-2 text-lg text-slate-300">Ask in Hindi, English or Hinglish</p>
            <p className="mx-auto mt-3 max-w-md text-sm text-slate-400">
              I cannot see live train data, PNR status or platforms. For those, call 139 or use the official
              NTES / IRCTC websites. My answers can be wrong, so please double-check important things.
            </p>
            <div className="mx-auto mt-6 grid max-w-xl gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => send(s)}
                  className="cursor-pointer rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-left text-base transition hover:border-brand-gold/60 hover:bg-white/10"
                >
                  {s}
                </button>
              ))}
            </div>
          </section>
        )}

        <div className="space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-base leading-relaxed ${
                  m.role === 'user'
                    ? 'rounded-br-md bg-brand-gold text-brand-navy'
                    : 'rounded-bl-md border border-white/10 bg-white/10 text-white'
                }`}
              >
                {m.text}
              </div>
            </div>
          ))}

          {busy && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md border border-white/10 bg-white/10 px-4 py-3 text-base text-slate-300">
                <span className="animate-pulse">Thinking...</span>
              </div>
            </div>
          )}

          {error && (
            <p className="rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-base text-red-200">{error}</p>
          )}
          <div ref={bottomRef} />
        </div>
      </main>

      {/* Input */}
      <form onSubmit={handleSubmit} className="mx-auto w-full max-w-3xl px-4 pb-24 pt-2 sm:px-8">
        <div className="flex items-end gap-2">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            maxLength={1000}
            placeholder="Type your question..."
            className="max-h-32 min-h-12 w-full resize-none rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white outline-none placeholder:text-slate-500 focus:border-brand-gold focus:ring-4 focus:ring-brand-gold/20"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="h-12 shrink-0 cursor-pointer rounded-xl bg-brand-gold px-5 text-base font-semibold text-brand-navy disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </form>
    </div>
  )
}

export default AiAssistant