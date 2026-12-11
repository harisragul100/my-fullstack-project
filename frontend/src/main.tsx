import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'

const restoredPath = new URLSearchParams(window.location.search).get('p');
if (restoredPath) {
  window.history.replaceState(null, '', `/my-fullstack-project${restoredPath}`);
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename="/my-fullstack-project"> <App /></BrowserRouter>
    
  </StrictMode>,
)
