import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { EVENT } from './data/config.js'
import './index.css'

// Apply the active event's colour theme before the first render.
const root = document.documentElement
Object.entries(EVENT.colors).forEach(([name, rgb]) => {
  root.style.setProperty(`--c-${name}`, rgb)
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
