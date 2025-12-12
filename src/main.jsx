import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter as Router } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import initScrollAnimations from './utils/scrollAnimations'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <Router>
        <App />
      </Router>
    </AuthProvider>
  </StrictMode>,

)

// Initialize scroll animations after first paint
if (typeof window !== 'undefined') {
  window.requestAnimationFrame(() => {
    import('./utils/scrollAnimations').then(({ default: init }) => init());
  });
}
