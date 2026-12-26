import React from 'react'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Programs } from './pages/Programs'
import { ProgramDetail } from './pages/ProgramDetail'
import { Projects } from './pages/Projects'
import { Resources } from './pages/Resources'
import { ResourceDetail } from './pages/ResourceDetail'
import { CertificateVerify } from './pages/CertificateVerify'
import { Contact } from './pages/Contact'
import { SignIn } from './pages/SignIn'
import { SignUp } from './pages/SignUp'
import { AdminLogin } from './pages/AdminLogin'
import { AdminDashboard } from './pages/admin/AdminDashboard'
import { Profile } from './pages/Profile'

// Custom 404 Page
const NotFound: React.FC = () => {
  return (
    <div className="max-w-xl mx-auto px-4 py-28 text-center space-y-6">
      <div className="text-6xl font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-emerald-600">
        404
      </div>
      <h2 className="text-2xl font-bold text-slate-900">Page Not Found</h2>
      <p className="text-sm text-slate-500 leading-relaxed">
        The page you are looking for doesn't exist or has been relocated within the Genoid Tech directory.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs transition-colors"
      >
        <span>Return to Homepage</span>
      </Link>
    </div>
  )
}

export const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="programs" element={<Programs />} />
        <Route path="programs/:slug" element={<ProgramDetail />} />
        <Route path="projects" element={<Projects />} />
        <Route path="resources" element={<Resources />} />
        <Route path="resources/:slug" element={<ResourceDetail />} />
        <Route path="verify" element={<CertificateVerify />} />
        <Route path="certificate-verification" element={<Navigate to="/verify" replace />} />
        <Route path="contact" element={<Contact />} />
        <Route path="signin" element={<SignIn />} />
        <Route path="login" element={<Navigate to="/signin" replace />} />
        <Route path="signup" element={<SignUp />} />
        <Route path="register" element={<Navigate to="/signup" replace />} />
        <Route path="profile" element={<Profile />} />
        <Route path="admin/login" element={<AdminLogin />} />
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default App
