import { Routes, Route, Navigate } from "react-router-dom"
import Register from "./Register"
import Login from "./Login"
import Forget from "./Forget"

const Auth = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="login" replace />} />
      <Route path="register" element={<Register />} />
      <Route path="login" element={<Login />} />
      <Route path="forget" element={<Forget />} />
    </Routes>
  )
}

export default Auth
