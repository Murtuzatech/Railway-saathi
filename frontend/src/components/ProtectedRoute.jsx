import { Navigate } from 'react-router-dom'

// Shows the page only if the user has a saved login token
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token')
  return token ? children : <Navigate to="/login" replace />
}

export default ProtectedRoute