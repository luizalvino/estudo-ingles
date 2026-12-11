import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './conteudo/aulas/speaking-functions-pratica.ts'
import './conteudo/aulas/speaking-functions.ts'
import './conteudo/aulas/modals-pratica.ts'
import './conteudo/aulas/modals.ts'
import './conteudo/aulas/unreal-time-pratica.ts'
import './conteudo/aulas/unreal-time.ts'
import './conteudo/aulas/past-time-pratica.ts'
import './conteudo/aulas/past-time.ts'
import './conteudo/aulas/present-perfect-continuous-pratica.ts'
import './conteudo/aulas/present-perfect-continuous.ts'
import './conteudo/aulas/second-conditional-pratica.ts'
import './conteudo/aulas/second-conditional.ts'
import './index.css'
import Aplicacao from './aplicacao/Aplicacao.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Aplicacao />
  </StrictMode>,
)
