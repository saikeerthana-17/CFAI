export default function VehicleForm({

  vehicleNumber,
  setVehicleNumber,

  vehicleSize,
  setVehicleSize,

  isVIP,
  setIsVIP,

  isEV,
  setIsEV,

  requiresCharging,
  setRequiresCharging,

  handleAllocate,

}) {

  return (

    <div className="glass-card">

      <h2>
        Vehicle Allocation
      </h2>

      <input
        type="text"
        placeholder="Vehicle Number"
        value={vehicleNumber}
        onChange={(e) =>
          setVehicleNumber(e.target.value)
        }
      />

      <select
        value={vehicleSize}
        onChange={(e) =>
          setVehicleSize(e.target.value)
        }
      >
        <option>Small</option>
        <option>Medium</option>
        <option>Large</option>
      </select>

      <label className="vip-check">

        <input
          type="checkbox"
          checked={isVIP}
          onChange={() =>
            setIsVIP(!isVIP)
          }
        />

        VIP Vehicle ⭐

      </label>

      <label className="vip-check">

        <input
          type="checkbox"
          checked={isEV}
          onChange={() =>
            setIsEV(!isEV)
          }
        />

        EV Vehicle ⚡

      </label>

      {isEV && (

        <label className="vip-check">

          <input
            type="checkbox"
            checked={requiresCharging}
            onChange={() =>
              setRequiresCharging(
                !requiresCharging
              )
            }
          />

          Require Charging Point 🔌

        </label>

      )}

      <button onClick={handleAllocate}>

        Allocate Smart Slot

      </button>

    </div>
  )
}