export default function ParkingGrid({ slots }) {
  return (
    <div className="grid">
      {slots.map(slot => (
        <div
          key={slot.id}
          className={slot.occupied ? 'slot occupied' : 'slot'}
        >
          <h3>{slot.id}</h3>
          <p>{slot.size}</p>
          <p>{slot.distance}m</p>
          <p>
            {slot.occupied ? 'Occupied' : 'Available'}
          </p>
        </div>
      ))}
    </div>
  )
}