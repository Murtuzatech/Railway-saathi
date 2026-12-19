import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

/* ---------- Small inline icons ---------- */
const iconProps = {
  viewBox: '0 0 24 24',
  width: 20,
  height: 20,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m3 7 9 6 9-6" />
  </svg>
)
const LockIcon = () => (
  <svg {...iconProps}>
    <rect x="4" y="10" width="16" height="11" rx="3" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
)
const UserIcon = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21a8 8 0 0 1 16 0" />
  </svg>
)
const EyeIcon = () => (
  <svg {...iconProps}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)
const EyeOffIcon = () => (
  <svg {...iconProps}>
    <path d="M3 3l18 18" />
    <path d="M10.6 6.1A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.2 3.9M6.6 7.6A17 17 0 0 0 2 12s3.5 7 10 7a9.8 9.8 0 0 0 4-.9" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
  </svg>
)
const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" width="20" height="20">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
)

/* Reusable input field (defined outside Login so inputs keep focus while typing) */
function Field({ id, label, icon, error, right, ...inputProps }) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-300">
        {label}
      </label>
      <div
        className={`flex h-[50px] items-center gap-2.5 rounded-xl border bg-white/5 px-3.5 text-slate-400 transition focus-within:border-brand-gold focus-within:text-brand-gold focus-within:ring-4 focus-within:ring-brand-gold/20 ${
          error ? 'border-red-400' : 'border-white/15'
        }`}
      >
        {icon}
        <input
          id={id}
          name={id}
          {...inputProps}
          className="h-full min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-slate-500"
        />
        {right}
      </div>
      {error && <small className="mt-1.5 block text-[0.8rem] text-red-400">{error}</small>}
    </div>
  )
}

function Login() {
  const navigate = useNavigate()
  // Error message returned by the backend
  const [serverError, setServerError] = useState('')

  // One page, two modes: "login" or "register"
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [remember, setRemember] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const isRegister = mode === 'register'

  // Update one field and clear its error while typing
  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  // Basic client-side validation (the backend validates again)
  const validate = () => {
    const err = {}
    if (isRegister && form.name.trim().length < 2) err.name = 'Please enter your full name'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Enter a valid email address'
    if (form.password.length < 8) err.password = 'Password must be at least 8 characters'
    if (isRegister && form.confirm !== form.password) err.confirm = 'Passwords do not match'
    return err
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validate()
    setErrors(err)
    if (Object.keys(err).length > 0) return

    setLoading(true)
    setServerError('')
    try {
      // Call the Express backend: register or login
      const res = await fetch(
        `http://localhost:5000/api/auth/${isRegister ? 'register' : 'login'}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
        }
      )
      const data = await res.json()
      if (!res.ok) {
        setServerError(data.message || 'Something went wrong')
        return
      }
      // Save token and user, then open the dashboard
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))
      navigate('/dashboard')
    } catch {
      setServerError('Cannot reach the server. Is the backend running?')
    } finally {
      setLoading(false)
    }
  }

  // Switch between login and register
  const switchMode = () => {
    setMode(isRegister ? 'login' : 'register')
    setErrors({})
    setServerError('')
    setShowPassword(false)
  }

  return (
    <div className="grid min-h-dvh bg-brand-deep lg:grid-cols-[1.05fr_1fr]">
      {/* Left brand panel: visible on large screens only */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_20%_10%,#16409a_0%,transparent_50%),radial-gradient(circle_at_90%_90%,#0e5bd8_0%,transparent_45%)] bg-brand-navy px-14 pt-10 lg:flex">
        {/* Floating gold glow */}
        <div className="absolute -right-16 -top-24 h-72 w-72 animate-auth-float rounded-full bg-brand-gold opacity-15 blur-[90px]" />

        <Link to="/" className="relative z-10 text-xl font-bold text-white no-underline">
          Railway<span className="text-brand-gold">Saathi</span>
        </Link>

        <div className="relative z-10 max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight">
            Every journey,
            <br />
            in your language.
          </h2>
          <p className="mt-4 leading-relaxed text-white/80">
            Understand your ticket, find your platform and get help fast. All in one place.
          </p>
          <ul className="mt-7 grid gap-3">
            {['🌐 Hindi, English and more', '🎫 Ticket to information', '🆘 Safety and help, always close'].map((t) => (
              <li key={t} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-[0.95rem]">
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Rail strip at the bottom */}
        <div
          className="-mx-14 h-3.5 bg-slate-800"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg,#475569 0 6px,transparent 6px 28px), linear-gradient(#94a3b8,#94a3b8)',
            backgroundSize: 'auto, 100% 3px',
            backgroundRepeat: 'repeat, no-repeat',
          }}
        />
      </aside>

      {/* Right form panel */}
      <main className="flex items-center justify-center px-4 py-6 lg:p-10">
        <div className="w-full max-w-105 animate-auth-rise">
          {/* Logo shown on small screens only */}
          <Link to="/" className="mb-6 inline-block text-xl font-bold text-white no-underline lg:hidden">
            Railway<span className="text-brand-gold">Saathi</span>
          </Link>

          <h1 className="text-3xl font-bold">{isRegister ? 'Create your account' : 'Welcome back'}</h1>
          <p className="mb-6 mt-1.5 text-[0.95rem] text-slate-400">
            {isRegister ? 'Join RailwaySaathi and travel with confidence.' : 'Log in to continue your journey.'}
          </p>

          {/* Social login (works after Google setup) */}
          <button
            type="button"
            onClick={() => alert('Google login will be added later')}
            className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-white/20 bg-white/5 py-3 text-[0.95rem] font-medium text-white transition hover:border-white/30 hover:bg-white/10"
          >
            <GoogleIcon /> Continue with Google
          </button>

          {/* "or" divider */}
          <div className="my-5.5 flex items-center gap-3 text-xs text-slate-500 before:h-px before:flex-1 before:bg-white/10 after:h-px after:flex-1 after:bg-white/10">
            or use email
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {isRegister && (
              <Field
                id="name"
                label="Full name"
                icon={<UserIcon />}
                error={errors.name}
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                autoComplete="name"
              />
            )}

            <Field
              id="email"
              label="Email"
              icon={<MailIcon />}
              error={errors.email}
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              autoComplete="email"
            />

            <Field
              id="password"
              label="Password"
              icon={<LockIcon />}
              error={errors.password}
              type={showPassword ? 'text' : 'password'}
              placeholder="At least 8 characters"
              value={form.password}
              onChange={handleChange}
              autoComplete={isRegister ? 'new-password' : 'current-password'}
              right={
                /* Show / hide password toggle */
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="flex cursor-pointer rounded-lg p-1.5 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              }
            />

            {isRegister && (
              <Field
                id="confirm"
                label="Confirm password"
                icon={<LockIcon />}
                error={errors.confirm}
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter password"
                value={form.confirm}
                onChange={handleChange}
                autoComplete="new-password"
              />
            )}

            {/* Remember me + forgot password */}
            {!isRegister && (
              <div className="mb-5 mt-1 flex items-center justify-between text-sm">
                <label className="flex cursor-pointer items-center gap-2 text-slate-300">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-4 w-4 accent-brand-gold"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => alert('Forgot password will be added later')}
                  className="cursor-pointer font-semibold text-brand-gold hover:underline"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {/* Error message from the server */}
            {serverError && (
              <p className="mb-3 rounded-lg border border-red-400/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {serverError}
              </p>
            )}

            {/* Main submit button */}
            <button
              type="submit"
              disabled={loading}
              className="mt-1.5 flex h-13 w-full cursor-pointer items-center justify-center rounded-xl bg-brand-gold font-semibold text-brand-navy shadow-[0_10px_26px_rgba(250,204,21,0.28)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(250,204,21,0.4)] disabled:cursor-wait disabled:opacity-80 disabled:hover:translate-y-0"
            >
              {loading ? (
                <span className="h-5.5 w-5.5 animate-spin rounded-full border-[3px] border-brand-navy/25 border-t-brand-navy" />
              ) : isRegister ? (
                'Create account'
              ) : (
                'Log in'
              )}
            </button>
          </form>

          <p className="mt-5.5 text-center text-[0.92rem] text-slate-400">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button type="button" onClick={switchMode} className="cursor-pointer font-semibold text-brand-gold hover:underline">
              {isRegister ? 'Log in' : 'Sign up'}
            </button>
          </p>
        </div>
      </main>
    </div>
  )
}

export default Login