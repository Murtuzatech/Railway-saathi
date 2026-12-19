import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './App.css'

// Short benefit tags shown on the welcome page (not dashboard features)
const features = [
  '🌐 Your Language',
  '🎫 Ticket to Info',
  '🆘 Safety & Help',
]

// Returns a greeting based on the current hour
function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good Morning'
  if (h < 17) return 'Good Afternoon'
  return 'Good Evening'
}

function App() {
  const navigate = useNavigate()
  const [now, setNow] = useState(new Date())

  // Update the clock every second and clean up on unmount
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const time = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

  return (
    <div className="welcome">
      {/* Floating background glows */}
      <div className="orb orb1" />
      <div className="orb orb2" />

      {/* Top bar: logo and live clock */}
      <header className="topbar">
        <div className="logo">
          Railway<span>Saathi</span>
        </div>
        <div className="clock">{time}</div>
      </header>

      {/* Main welcome content */}
      <main className="hero">
        <div className="badge">{getGreeting()}, Passenger 👋</div>
        <p className="welcome-text">Welcome to</p>
        <h1>
          Railway<span>Saathi</span>
        </h1>
        <p className="tagline">Your smart AI-powered travel partner</p>

        {/* Feature chips appear one by one */}
        <div className="chips">
          {features.map((f, i) => (
            <span key={f} className="chip" style={{ animationDelay: `${0.6 + i * 0.15}s` }}>
              {f}
            </span>
          ))}
        </div>

        {/* Opens the login page */}
        <button className="cta" onClick={() => navigate('/login')}>
          Get Started <span className="arrow">→</span>
        </button>
      </main>

      {/* Animated train running on the track */}
      <div className="track">
        <svg className="train" viewBox="0 0 220 60" width="220" height="60">
          {/* Coach body and blue stripe */}
          <rect x="4" y="8" width="150" height="38" rx="10" fill="#e8eefc" />
          <rect x="4" y="30" width="150" height="6" fill="#1d4ed8" />
          {/* Coach windows */}
          <rect x="16" y="16" width="22" height="12" rx="3" fill="#0b1f4d" />
          <rect x="46" y="16" width="22" height="12" rx="3" fill="#0b1f4d" />
          <rect x="76" y="16" width="22" height="12" rx="3" fill="#0b1f4d" />
          <rect x="106" y="16" width="22" height="12" rx="3" fill="#0b1f4d" />
          {/* Engine front and its window */}
          <path d="M154 8 h34 q22 0 28 24 v14 h-62z" fill="#facc15" />
          <path d="M168 16 h18 q10 0 14 12 h-32z" fill="#0b1f4d" />
          {/* Wheels */}
          <circle cx="30" cy="50" r="6" fill="#0b1f4d" />
          <circle cx="70" cy="50" r="6" fill="#0b1f4d" />
          <circle cx="130" cy="50" r="6" fill="#0b1f4d" />
          <circle cx="190" cy="50" r="6" fill="#0b1f4d" />
        </svg>
        <div className="rail" />
      </div>
    </div>
  )
}

export default App