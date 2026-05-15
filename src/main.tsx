import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'

function escapeHereNowWrapper() {
  try {
    const isHereNow = window.location.hostname.endsWith('.here.now')
    const isEmbedded = window.parent !== window
    const isRawEmbed = new URLSearchParams(window.location.search).has('__hn_embed')

    if (isHereNow && isEmbedded && isRawEmbed && window.top?.location.href !== window.location.href) {
      window.top?.location.replace(window.location.href)
    }
  } catch {
    // If browser policies ever block top navigation, the app still renders normally.
  }
}

function hideHereNowForkButton() {
  try {
    if (window.parent === window || !window.location.hostname.endsWith('.here.now')) return

    const parentDocument = window.parent.document
    const hideForkChrome = () => {
      parentDocument.querySelectorAll<HTMLElement>('.hn-btn').forEach((button) => {
        if (button.textContent?.toLowerCase().includes('fork')) {
          button.style.display = 'none'
        }
      })
    }

    hideForkChrome()
    window.parent.setTimeout(hideForkChrome, 250)
    window.parent.setTimeout(hideForkChrome, 1000)
  } catch {
    // here.now may serve the wrapper cross-origin in the future; if so, ignore it.
  }
}

escapeHereNowWrapper()
hideHereNowForkButton()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
