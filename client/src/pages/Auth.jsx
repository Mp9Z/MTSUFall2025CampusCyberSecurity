import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { saveLogin } from '../authState'
import '../styles/auth.css'

function ShieldLogo() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="shield-logo">
      <path d="M24 4l14 6v10c0 10-6.5 17.7-14 20-7.5-2.3-14-10-14-20V10l14-6z" />
      <path d="M18.5 24.5l3.8 3.8 7.7-8.4" />
    </svg>
  )
}

function MailIcon(){
  return (
    <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M4 6h16v12H4z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 7l8 6 8-6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  )
}

function LockIcon(){
  return (
    <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="10" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6"/>
      <path d="M8 10V8a4 4 0 018 0v2" stroke="currentColor" strokeWidth="1.6"/>
    </svg>
  )
}

export default function Auth(){
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e){
    e.preventDefault()
    setError('')
    try{
      setLoading(true)
      const res = await fetch('http://127.0.0.1:5000/api/auth/signin', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ email, password }),
        credentials: 'include',
      })
      const data = await res.json().catch(()=>({}))
      if(!res.ok){
        throw new Error(data.message || 'Sign in failed')
      }
      saveLogin({email})
      navigate('/dashboard', { replace: true })
    }catch(err){
      setError(err.message)
    }finally{
      setLoading(false)
    }
  }

  return (
    <>
      {/* add `htb` to activate the dark HackTheBox theme */}
      <div className="auth-wrap htb">
        <div className="auth-card" role="dialog" aria-labelledby="auth-title">
          <div className="brand">
            <ShieldLogo />
            <div className="brand-title">CampusCybersecurity</div>
          </div>

          <h2 id="auth-title" className="auth-title">Log In</h2>

          {error && <div className="error">{error}</div>}

          <form onSubmit={onSubmit} noValidate>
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
                autoComplete="current-password"
              />
              <button
                type="button"
                className="show-btn"
                onClick={()=>setShow(s=>!s)}
                aria-label="Toggle password visibility"
              >
                {show ? 'Hide' : 'Show'}
              </button>
            </div>

            <div className="row-between" style={{marginTop:8}}>
              <a href="#" className="link">Forgot password?</a>
            </div>

            <button className="primary" type="submit" disabled={loading} style={{marginTop:12}}>
              {loading ? 'Please wait…' : 'Log In'}
            </button>

            <div className="divider" />

            <p className="center-note">
              Don’t have an account?{' '}
              <Link to="/auth/signup" className="link">Sign Up</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  )
}
