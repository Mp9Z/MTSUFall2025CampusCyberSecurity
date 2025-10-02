import { useEffect, useState } from 'react'

export default function Home() {
  const [health, setHealth] = useState(null)

  useEffect(() => {
    fetch('/api/health')
      .then(r => r.json())
      .then(setHealth)
      .catch(() => setHealth({ ok: false }))
  }, [])

  return (
    <main style={{ padding: '20px' }}>
      <h1>Home Page</h1>
      <p>Welcome to the Campus Cybersecurity project.</p>
      <h3>Backend health</h3>
      <pre style={{ background: '#f6f6f6', padding: 12, borderRadius: 8 }}>
        {health ? JSON.stringify(health, null, 2) : 'Checking...'}
      </pre>
    </main>
  )
}
