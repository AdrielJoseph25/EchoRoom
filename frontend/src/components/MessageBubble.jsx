export default function MessageBubble({ message }) {
  if (message.speaker === 'system') {
    return <div className="system-msg">{message.text}</div>
  }

  const isUser = message.speaker === 'user'

  return (
    <div className={`bubble-wrapper ${isUser ? 'user-side' : 'ai-side'}`}>
      <div className={`bubble ${isUser ? 'user-bubble' : 'ai-bubble'}`}>
        <div className="speaker-label">{isUser ? '🧑 You' : '🤖 AI Opponent'}</div>
        <p>{message.text}</p>
        {message.score && (
          <div className="mini-score">
            <span>Logic: {message.score.logic}</span>
            <span>Evidence: {message.score.evidence}</span>
            <span>Clarity: {message.score.clarity}</span>
            <span className="overall-mini">Overall: {message.score.overall}/10</span>
          </div>
        )}
      </div>
    </div>
  )
}