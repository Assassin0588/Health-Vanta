import { Route, Routes, Navigate } from 'react-router-dom'
import Auth from './Auth'
import Frontend from './Frontend'

const Index = () => {
  return (
    <Routes>
      {/* 1. First see Auth: Landing on "/" automatically redirects to "/auth/login" */}
      <Route path="/" element={<Navigate to="/auth/login" replace />} />

      {/* 2. Auth routes: /auth/login, /auth/register, /auth/forget */}
      <Route path="/auth/*" element={<Auth />} />

      {/* 3. Later see Frontend: /home, /about, /contact, /add */}
      <Route path="/*" element={<Frontend />} />
    </Routes>
  )
}

export default Index
