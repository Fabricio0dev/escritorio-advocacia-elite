import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/setup.ts'
import App from './App.tsx'

const root = document.getElementById('root')
if (!root) throw new Error('Elemento #root não encontrado.')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
