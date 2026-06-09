export function allocateParking(vehicle, slots) {

  let reasoning = []

  let filtered = slots.filter(
    slot => !slot.occupied
  )

  reasoning.push(
    'Checking available slots...'
  )

  // EV FILTERING

  if (vehicle.isEV) {

    filtered = filtered.filter(slot => slot.ev)

    reasoning.push(
      'Searching EV compatible slots...'
    )

    if (vehicle.requiresCharging) {

      filtered = filtered.filter(
        slot => slot.charging
      )

      reasoning.push(
        'Searching charging-enabled EV slots...'
      )
    }
  }

  // SIZE CONSTRAINTS

  filtered = filtered.filter(slot => {

    if (vehicle.size === 'Large') {
      return slot.size === 'Large'
    }

    if (vehicle.size === 'Medium') {
      return slot.size !== 'Small'
    }

    return true
  })

  reasoning.push(
    'Applying CSP size constraints...'
  )

  // VIP PRIORITY

  filtered.sort(
    (a, b) => a.distance - b.distance
  )

  if (vehicle.isVIP) {

    reasoning.push(
      'VIP nearest-slot heuristic activated'
    )
  }

  // ALL SLOTS FULL

  if (slots.every(slot => slot.occupied)) {

    return {
      slot: null,
      reasoning: [
        'All parking slots are occupied'
      ],
      error:
        '🚫 All parking slots are currently full',
    }
  }

  // EV SLOTS FULL

  if (
    vehicle.isEV &&
    filtered.length === 0
  ) {

    return {
      slot: null,
      reasoning: [
        'All EV slots are occupied'
      ],
      error:
        '⚡ All EV parking slots are currently full',
    }
  }

  // NO MATCHING SLOT

  if (!filtered.length) {

    return {
      slot: null,
      reasoning,
      error:
        '❌ No compatible slot found',
    }
  }

  reasoning.push(
    `Selected optimal slot ${filtered[0].id}`
  )

  return {
    slot: filtered[0],
    reasoning,
    error: null,
  }
}