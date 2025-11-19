import { AuthProvider } from './context/AuthContext'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <AuthProvider>
      {/* AppRoutes will render all your pages */}
      <AppRoutes />
    </AuthProvider>
  )
}

export default App