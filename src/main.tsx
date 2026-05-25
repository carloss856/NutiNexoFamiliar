import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App.tsx'

registerSW({
  onNeedRefresh() {
    window.dispatchEvent(new CustomEvent('nutinexo:update-ready'))
  },
  onOfflineReady() {
    window.dispatchEvent(new CustomEvent('nutinexo:offline-ready'))
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
