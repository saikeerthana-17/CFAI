export default function MetricsPanel({ slots }) {
  const occupied = slots.filter(s => s.occupied).length

  const occupancyRate = (
    (occupied / slots.length) * 100
  ).toFixed(0)

  return (
    <div className="metrics">
      <div className="metric-card">
        <h3>Total Slots</h3>
        <p>{slots.length}</p>
      </div>

      <div className="metric-card">
        <h3>Occupied</h3>
        <p>{occupied}</p>
      </div>

      <div className="metric-card">
        <h3>Occupancy</h3>
        <p>{occupancyRate}%</p>
      </div>
    </div>
  )
}