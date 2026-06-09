export default function ReasoningPanel({ reasoning }) {
  return (
    <div className="glass-card">
      <h2>AI Reasoning Engine</h2>

      <div className="reasoning-box">
        {reasoning.length === 0 ? (
          <p>No reasoning generated yet.</p>
        ) : (
          reasoning.map((step, index) => (
            <div key={index} className="reason-step">
              <span>→</span>
              <p>{step}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}