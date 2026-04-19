import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'sonner'
import './index.css'
import App from './App.tsx'
import ChicksPage from './pages/ChicksPage.tsx'
import DripteinPage from './pages/DripteinPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/chicks" element={<ChicksPage />} />
        <Route path="/driptein" element={<DripteinPage />} />
      </Routes>
      <Toaster position="top-center" richColors />
    </BrowserRouter>
  </StrictMode>,
)
