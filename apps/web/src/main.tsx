import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import { LoginPage } from './pages/LoginPage/LoginPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/cadastro" element={<div className="flex items-center justify-center min-h-svh text-[--color-fg]">Em breve</div>} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
