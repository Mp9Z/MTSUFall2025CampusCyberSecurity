import { useState } from 'react'
import '../styles/auth.css'

function ShieldLogo() {
  // Simple shield + check SVG in your brand colors
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 4l14 6v10c0 10-6.5 17.7-14 20-7.5-2.3-14-10-14-20V10l14-6z"
            fill="#0b3b66" />
      <path d="M18.5 24.5l3.8 3.8 7.7-8.4" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function MailIcon(){ return (
  <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
    <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" />
    <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)}

function LockIcon(){ return (
  <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
    <rect x="5" y="10" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6"/>
    <path d="M8 10V8a4 4 0 018 0v2" stroke="currentColor" strokeWidth="1.6"/>
  </svg>
)}

export default function Auth(){
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e){
    e.preventDefault()
    setError('')
    try{
      const url = mode === 'signin' ? '/api/auth/signin' : '/api/auth/signup'
      const res = await fetch(url, {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ email, password }),
      })
      if(!res.ok){
        const data = await res.json().catch(()=>({message:'Request failed'}))
        throw new Error(data.message || 'Request failed')
      }
      alert(`${mode === 'signin' ? 'Signed in' : 'Account created'} (placeholder)`)
    }catch(err){
      setError(err.message)
    }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card" role="dialog" aria-labelledby="auth-title">
        <div className="brand">
          <ShieldLogo />
          <div className="brand-title">CyberShieldEdu</div>
        </div>

        <h2 id="auth-title" style={{fontSize:16, margin:'0 0 12px', color:'var(--cs-text)'}}>
          Log In
        </h2>

        {error && <div className="error">{error}</div>}

        <form onSubmit={onSubmit} noValidate>
          {/* Email */}
          <label className="form-label" htmlFor="email">Email Address</label>
          <div className="input-wrap" style={{marginBottom:12}}>
            <MailIcon />
            <input
              id="email"
              className="input"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <label className="form-label" htmlFor="password">Password</label>
          <div className="input-wrap">
            <LockIcon />
            <input
              id="password"
              className="input"
              type={show ? 'text' : 'password'}
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
              autoComplete={mode==='signin' ? 'current-password' : 'new-password'}
            />
            <button type="button" className="show-btn" onClick={()=>setShow(s=>!s)} aria-label="Toggle password visibility">
              {show ? 'Hide' : 'Show'}
            </button>
          </div>

          <div className="row-between">
            <a href="#" className="link">Forgot password?</a>
          </div>

          <button className="primary" type="submit">
            Log In
          </button>

        

          <div className="divider" />

          <p className="center-note">
            Don’t have an account?{' '}
            <a href="#" className="link" onClick={(e)=>{ e.preventDefault(); setMode(m => m==='signin' ? 'signup' : 'signin') }}>
              {mode==='signin' ? 'Sign Up' : 'Back to Log In'}
            </a>
          </p>
        </form>
      </div>
    </div>
  )
}
