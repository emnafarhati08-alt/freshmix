import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { LanguageProvider } from './context/LanguageContext'
import { CartProvider } from './context/CartContext'
import { AuthProvider } from './context/AuthContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* LanguageProvider entoure toute l'application : chaque page connaît la langue */}
    {/* CartProvider : le panier est partagé par toutes les pages */}
    <LanguageProvider>
      {/* AuthProvider : toutes les pages savent qui est connecté */}
      <AuthProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </AuthProvider>
    </LanguageProvider>
  </StrictMode>,
)
