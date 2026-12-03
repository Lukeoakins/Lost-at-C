import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router'

import App from './App.jsx'
import { AuthProvider } from './contexts/AuthContexts.jsx'

createRoot(document.getElementById('root')).render(


  <BrowserRouter>
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>

  </BrowserRouter>

  
)
