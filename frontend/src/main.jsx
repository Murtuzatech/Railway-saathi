import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Login from './pages/Login.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import Emergency from './pages/Emergency.jsx'
import SpecialAssistance from './pages/SpecialAssistance.jsx'
import MyAccount from './pages/MyAccount.jsx'
import MyJourney from './pages/MyJourney.jsx'
import MyTravel from './pages/MyTravel.jsx'
import AiAssistant from './pages/AiAssistant.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import SosButton from './components/SosButton.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Welcome page */}
        <Route path="/" element={<App />} />
        {/* Login and register page */}
        <Route path="/login" element={<Login />} />
        {/* Dashboard: only for logged-in users */}
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        {/* My Account: only for logged-in users */}
        <Route path="/dashboard/my-account" element={<ProtectedRoute><MyAccount /></ProtectedRoute>} />
        {/* My Journey: ticket upload, only for logged-in users */}
        <Route path="/dashboard/my-journey" element={<ProtectedRoute><MyJourney /></ProtectedRoute>} />
        {/* My Travel: journey history, only for logged-in users */}
        <Route path="/dashboard/my-travel" element={<ProtectedRoute><MyTravel /></ProtectedRoute>} />
        {/* AI Railway Assistant: chat, only for logged-in users */}
        <Route path="/dashboard/ai-assistant" element={<ProtectedRoute><AiAssistant /></ProtectedRoute>} />
        {/* Emergency page: needs no login, also opened from the dashboard card */}
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/dashboard/emergency-safety" element={<Emergency />} />
        {/* Special assistance: static help, needs no login */}
        <Route path="/special-assistance" element={<SpecialAssistance />} />
        <Route path="/dashboard/special-assistance" element={<SpecialAssistance />} />
        {/* Placeholder page for the other dashboard options */}
        <Route path="/dashboard/:slug" element={<ProtectedRoute><ComingSoon /></ProtectedRoute>} />
      </Routes>
      {/* Floating SOS button, shows only on dashboard pages */}
      <SosButton />
    </BrowserRouter>
  </StrictMode>,
)