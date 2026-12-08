import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './content-speaking-functions-pratica.ts'
import './content-speaking-functions.ts'
import './content-modals-pratica.ts'
import './content-modals.ts'
import './content-unreal-time-pratica.ts'
import './content-unreal-time.ts'
import './content-past-time-pratica.ts'
import './content-past-time.ts'
import './content-present-perfect-continuous-pratica.ts'
import './content-present-perfect-continuous.ts'
import './content-second-conditional-pratica.ts'
import './content-second-conditional.ts'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
