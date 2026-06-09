export default function StatsPanel({ slots }) {

  const occupied = slots.filter(s => s.occupied).length

  const evSlots = slots.filter(s => s.ev).length

  return (
    <div className="stats-grid">

      <div className="stat-card">
        <h3>Total Slots</h3>
        <p>{slots.length}</p>
      </div>

      <div className="stat-card">
        <h3>Occupied</h3>
        <p>{occupied}</p>
      </div>

      <div className="stat-card">
        <h3>EV Slots</h3>
        <p>{evSlots}</p>
      </div>

    </div>
  )
}