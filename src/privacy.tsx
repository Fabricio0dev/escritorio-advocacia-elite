import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/setup.ts'
import { PrivacyPolicy } from './pages/PrivacyPolicy.tsx'

const root = document.getElementById('root')
if (!root) throw new Error('Elemento #root não encontrado.')

createRoot(root).render(
  <StrictMode>
    <PrivacyPolicy />
  </StrictMode>,
)
