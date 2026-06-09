export default function ParkingLot({
  slots,
  handleRelease,
}) {

  return (

    <div>

      <div className="road">
        ENTRY → AI SMART PARKING SYSTEM → EXIT
      </div>

      <div className="parking-grid">

        {slots.map(slot => (

          <div
            key={slot.id}
            className={`parking-slot ${
              slot.occupied ? 'occupied' : ''
            }`}
          >

            {/* SLOT HEADER */}

            <div className="slot-header">

              <span>{slot.id}</span>

              <span>

                {slot.type === 'VIP' && '⭐'}

                {slot.ev && '⚡'}

              </span>

            </div>

            {/* CHARGING STATION */}

            {slot.charging && (

              <div className="charging-station">

                🔌 Charging Point

              </div>

            )}

            {/* VEHICLE */}

            <div className="slot-car">

              {slot.occupied
                ? '🚗'
                : ''}

            </div>

            {/* SLOT INFO */}

            <div className="slot-info">

              <p>
                Size:
                {' '}
                {slot.size}
              </p>

              <p>
                Distance:
                {' '}
                {slot.distance}m
              </p>

              <p>

                {slot.occupied
                  ? 'Occupied'
                  : 'Available'}

              </p>

              {slot.ev && (

                <p>
                  EV Supported ⚡
                </p>

              )}

              {slot.charging && (

                <p>
                  Fast Charging Enabled 🔌
                </p>

              )}

              {slot.occupied && (

                <>

                  <p>
                    Vehicle:
                    {' '}
                    {slot.vehicleNumber}
                  </p>

                  <p>
                    Entry:
                    {' '}
                    {slot.entryTime}
                  </p>

                </>

              )}

            </div>

            {/* RELEASE BUTTON */}

            {slot.occupied && (

              <button
                className="release-btn"
                onClick={() =>
                  handleRelease(slot.id)
                }
              >
                Release Vehicle
              </button>

            )}

          </div>

        ))}

      </div>

    </div>
  )
}