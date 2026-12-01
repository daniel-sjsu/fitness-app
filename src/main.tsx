import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './app/App.tsx'

registerSW({
  onOfflineReady() {
    console.info('Application resources are ready for offline use.')
  },
  onNeedRefresh() {
    console.info('An application update is available.')
  },
  onRegisterError(error) {
    console.error('Service worker registration failed:', error)
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
