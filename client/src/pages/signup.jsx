import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/auth.css'
function ShieldLogo() {
  return (
    <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 4l14 6v10c0 10-6.5 17.7-14 20-7.5-2.3-14-10-14-20V10l14-6z" fill="#0B3B66" />
      <path d="M18.5 24.5l3.8 3.8 7.7-8.4" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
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
export default function Signup(){
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [institutionName, setInstitutionName] = useState('')
  const [institutionId, setInstitutionId] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  async function onSubmit(e){
    e.preventDefault()
    setError('')
    if (!fullName.trim()) return setError('Please enter your full name.')
    if (!institutionName.trim()) return setError('Please enter your institution name.')
    if (!institutionId.trim()) return setError('Please enter your institution ID.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    if (password !== confirm) return setError('Passwords do not match.')
    try{
      setLoading(true)
      const res = await fetch('http://127.0.0.1:5000/api/auth/signup', {
        method:'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({
          email,
          password,
          name: fullName,
          institutionName,     // backend expects "school" from our earlier examples
          institutionId
        }),
      })
      const data = await res.json().catch(()=>({}))
      if(!res.ok){
        throw new Error(data.message || 'Registration failed')
      }
      // If you’re enforcing email verification, you can navigate to a verify page instead.
      navigate('/auth', { replace: true })  // go to login after successful signup
    }catch(err){
      console.error('Signup error:', err);
      setError(err.message);
    }finally{
      setLoading(false)
    }
  }
  return (
    <div className="auth-wrap">
      <div className="auth-card" role="dialog" aria-labelledby="signup-title">
        <div className="brand">
          <ShieldLogo />
          <div className="brand-title">CampusCybersecurity</div>
        </div>
        <h2 id="signup-title" style={{fontSize:16, margin:'0 0 12px', color:'var(--cs-text)'}}>
          Create your account
        </h2>
        {error && <div className="error">{error}</div>}
        <form onSubmit={onSubmit} noValidate>
          {/* Full Name */}
          <label className="form-label" htmlFor="fullName">Full Name</label>
          <div className="input-wrap" style={{ marginBottom: 12 }}>
            <input
              id="fullName"
              className="input"
              type="text"
              placeholder="Your full name"
              value={fullName}
              onChange={(e)=>setFullName(e.target.value)}
              required
              autoComplete="name"
            />
          </div>
          {/* Email */}
          <label className="form-label" htmlFor="email">Email Address</label>
          <div className="input-wrap" style={{ marginBottom: 12 }}>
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
          {/* Institution Name */}
          <label className="form-label" htmlFor="institutionName">Institution Name</label>
          <div className="input-wrap" style={{ marginBottom: 12 }}>
            <input
              id="institutionName"
              className="input"
              type="text"
              placeholder="Your university or organization"
              value={institutionName}
              onChange={(e)=>setInstitutionName(e.target.value)}
              required
              autoComplete="organization"
            />
          </div>
          {/* Institution ID */}
          <label className="form-label" htmlFor="institutionId">Institution ID</label>
          <div className="input-wrap" style={{ marginBottom: 12 }}>
            <input
              id="institutionId"
              className="input"
              type="text"
              placeholder="Your institution ID"
              value={institutionId}
              onChange={(e)=>setInstitutionId(e.target.value)}
              required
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
              minLength={6}
              autoComplete="new-password"
            />
            <button type="button" className="show-btn" onClick={()=>setShow(s=>!s)} aria-label="Toggle password visibility">
              {show ? 'Hide' : 'Show'}
            </button>
          </div>
          {/* Confirm password */}
          <label className="form-label" htmlFor="confirm" style={{marginTop:12}}>Confirm Password</label>
          <div className="input-wrap">
            <input
              id="confirm"
              className="input"
              type={show ? 'text' : 'password'}
              placeholder="Confirm password"
              value={confirm}
              onChange={(e)=>setConfirm(e.target.value)}
              required
              minLength={6}
              autoComplete="new-password"
            />
          </div>
          <button className="primary" type="submit" disabled={loading} style={{marginTop:12}}>
            {loading ? 'Please wait…' : 'Create Account'}
          </button>
          <div className="divider" />
          <p className="center-note">
            Already have an account?{' '}
            <Link to="/auth" className="link">Back to Log In</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
