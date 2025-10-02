import { Routes, Route } from 'react-router-dom'
import RootLayout from './layouts/RootLayout.jsx'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Lab3D from './pages/Lab3D.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/lab3d" element={<Lab3D />} />
      </Route>
    </Routes>
  )
}
