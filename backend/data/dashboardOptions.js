// The 10 main dashboard options (from the project structure document)
export const dashboardOptions = [
  { id: 1, slug: 'my-journey', icon: '🚆', title: 'My Journey', desc: 'Upload ticket, PNR status, live train status', ai: false, urgent: false },
  { id: 2, slug: 'my-travel', icon: '🧳', title: 'My Travel', desc: 'Travel history, saved and upcoming journeys', ai: false, urgent: false },
  { id: 3, slug: 'station-navigation', icon: '🗺️', title: 'Station & Navigation', desc: 'Platform finder, station map, facilities', ai: false, urgent: false },
  { id: 4, slug: 'notifications', icon: '🔔', title: 'Notifications & Alerts', desc: 'Delay, platform change and boarding alerts', ai: false, urgent: false },
  { id: 5, slug: 'my-account', icon: '👤', title: 'My Account', desc: 'Profile, language, saved documents, settings', ai: false, urgent: false },
  { id: 6, slug: 'ai-assistant', icon: '🤖', title: 'AI Railway Assistant', desc: 'Chat, voice, ticket and photo understanding', ai: true, urgent: false },
  { id: 7, slug: 'ai-journey-planner', icon: '🧭', title: 'AI Journey Planner', desc: 'Missed train help, alternative trains and routes', ai: true, urgent: false },
  { id: 8, slug: 'ai-passenger-help', icon: '💬', title: 'AI Passenger Help', desc: 'Rules, complaints and step-by-step guidance', ai: true, urgent: false },
  { id: 9, slug: 'emergency-safety', icon: '🚨', title: 'Emergency & Safety', desc: 'RPF, police, medical and women safety help', ai: false, urgent: true },
  { id: 10, slug: 'special-assistance', icon: '♿', title: 'Special Assistance', desc: 'Senior citizen, disabled passenger and porter help', ai: false, urgent: false },
]