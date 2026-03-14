import { useState } from 'react'
import DebateRoom from './components/DebateRoom'
import './App.css'

function App() {
  const [session, setSession] = useState(null)
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)

  const startDebate = async () => {
    if (!topic.trim()) return
    setLoading(true)
    try {
      const res = await fetch('http://localhost:8000/debate/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
      })
      const data = await res.json()
      setSession({ id: data.session_id, topic })
    } catch (err) {
      alert('Could not connect to backend. Is it running?')
    }
    setLoading(false)
  }

  const endDebate = async () => {
    if (session) {
      await fetch(`http://localhost:8000/debate/end/${session.id}`, { method: 'POST' })
    }
    setSession(null)
    setTopic('')
  }

  if (session) {
    return <DebateRoom session={session} onEnd={endDebate} />
  }

  return (
    <div className="landing">
      <div className="landing-card">
        <h1>🎤 EchoRoom</h1>
        <p className="subtitle">AI Debate Partner — argue any topic, the AI always opposes you</p>
        <input
          type="text"
          placeholder="Enter debate topic... e.g. 'Social media does more harm than good'"
          value={topic}
          onChange={e => setTopic(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && startDebate()}
          className="topic-input"
        />
        <button onClick={startDebate} disabled={loading || !topic.trim()} className="start-btn">
          {loading ? 'Starting...' : 'Start Debate ⚔️'}
        </button>
      </div>
    </div>
  )
}

export default App