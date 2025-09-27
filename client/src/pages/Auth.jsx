import { useState } from 'react'

export default function Auth() {
  const [mode, setMode] = useState('signin')

  return (
    <div>
      <h1>Sign in / Sign up</h1>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setMode('signin')} disabled={mode==='signin'}>Sign in</button>
        <button onClick={() => setMode('signup')} disabled={mode==='signup'}>Sign up</button>
      </div>

      {mode === 'signin' ? (
        <form onSubmit={(e)=>{ e.preventDefault(); alert('signin placeholder')}}>
          <input placeholder="email" type="email" required /><br/>
          <input placeholder="password" type="password" required /><br/>
          <button type="submit">Sign in</button>
        </form>
      ) : (
        <form onSubmit={(e)=>{ e.preventDefault(); alert('signup placeholder')}}>
          <input placeholder="email" type="email" required /><br/>
          <input placeholder="password" type="password" required /><br/>
          <button type="submit">Create account</button>
        </form>
      )}
    </div>
  )
}