export default function ScorePanel({ scores }) {
  const latest = {
    user: scores.user[scores.user.length - 1],
    ai: scores.ai[scores.ai.length - 1]
  }

  if (!latest.user) {
    return (
      <div className="score-panel">
        <h3>📊 Live Scores</h3>
        <p className="no-scores">Scores appear after your first argument</p>
      </div>
    )
  }

  const categories = ['logic', 'evidence', 'persuasiveness', 'clarity']

  return (
    <div className="score-panel">
      <h3>📊 Last Turn Scores</h3>
      {categories.map(cat => (
        <div key={cat} className="score-row">
          <span className="cat-label">{cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
          <div className="bar-group">
            <div className="bar-wrap">
              <div className="bar user-bar" style={{ width: `${(latest.user[cat] / 10) * 100}%` }} />
              <span>{latest.user[cat]}</span>
            </div>
            <div className="bar-wrap">
              <div className="bar ai-bar" style={{ width: `${(latest.ai[cat] / 10) * 100}%` }} />
              <span>{latest.ai[cat]}</span>
            </div>
          </div>
        </div>
      ))}
      {latest.user.feedback && (
        <div className="feedback">💡 {latest.user.feedback}</div>
      )}
    </div>
  )
}