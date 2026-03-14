import { useState, useRef, useEffect } from 'react'
import MessageBubble from './MessageBubble'
import ScorePanel from './ScorePanel'

export default function DebateRoom({ session, onEnd }) {
  const [messages, setMessages] = useState([
    {
      speaker: 'system',
      text: `Debate started! Topic: "${session.topic}"\n\nMake your opening argument. The AI will take the opposing side.`
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [scores, setScores] = useState({ user: [], ai: [] })
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const submitArgument = async () => {
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setLoading(true)

    setMessages(prev => [...prev, { speaker: 'user', text: userMessage }])

    try {
      const res = await fetch('http://localhost:8000/debate/argue', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session_id: session.id,
          topic: session.topic,
          argument: userMessage
        })
      })
      const data = await res.json()

      setMessages(prev => [...prev, {
        speaker: 'ai',
        text: data.ai_rebuttal,
        score: data.ai_score
      }])

      setScores(prev => ({
        user: [...prev.user, data.user_score],
        ai: [...prev.ai, data.ai_score]
      }))

      setMessages(prev => {
        const updated = [...prev]
        for (let i = updated.length - 1; i >= 0; i--) {
          if (updated[i].speaker === 'user' && !updated[i].score) {
            updated[i] = { ...updated[i], score: data.user_score }
            break
          }
        }
        return updated
      })

    } catch (err) {
      setMessages(prev => [...prev, {
        speaker: 'system',
        text: '⚠️ Error connecting to AI. Check your backend.'
      }])
    }
    setLoading(false)
  }

  const avgScore = (arr) => {
    if (!arr.length) return 0
    return (arr.reduce((s, x) => s + x.overall, 0) / arr.length).toFixed(1)
  }

  return (
    <div className="debate-room">
      <div className="debate-header">
        <div>
          <h2>⚔️ {session.topic}</h2>
          <span className="turn-count">{scores.user.length} turns completed</span>
        </div>
        <button onClick={onEnd} className="end-btn">End Debate</button>
      </div>

      <div className="debate-body">
        <div className="chat-area">
          <div className="messages">
            {messages.map((msg, i) => (
              <MessageBubble key={i} message={msg} />
            ))}
            {loading && (
              <div className="thinking">🤖 AI is formulating rebuttal...</div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="input-area">
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  submitArgument()
                }
              }}
              placeholder="Type your argument... (Enter to submit, Shift+Enter for new line)"
              rows={3}
              disabled={loading}
              className="argument-input"
            />
            <button onClick={submitArgument} disabled={loading || !input.trim()} className="submit-btn">
              {loading ? '...' : 'Argue →'}
            </button>
          </div>
        </div>

        <div className="score-sidebar">
          <ScorePanel scores={scores} />
          <div className="avg-scores">
            <div className="avg you">
              <span>You</span>
              <strong>{avgScore(scores.user)}/10</strong>
            </div>
            <div className="avg ai">
              <span>AI</span>
              <strong>{avgScore(scores.ai)}/10</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}