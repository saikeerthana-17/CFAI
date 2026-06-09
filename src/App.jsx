import { useState } from 'react'

import './index.css'

import { parkingSlots }
from './data/parkingData'

import { allocateParking }
from './algorithms/cspSolver'

import VehicleForm
from './components/VehicleForm'

import ParkingLot
from './components/ParkingLot'

import StatsPanel
from './components/StatsPanel'

import ReasoningPanel
from './components/ReasoningPanel'

export default function App() {

  const [slots, setSlots] =
    useState(parkingSlots)

  const [vehicleNumber,
    setVehicleNumber] =
    useState('')

  const [vehicleSize,
    setVehicleSize] =
    useState('Small')

  const [isVIP,
    setIsVIP] =
    useState(false)

  const [isEV,
    setIsEV] =
    useState(false)

  const [requiresCharging,
    setRequiresCharging] =
    useState(false)

  const [reasoning,
    setReasoning] =
    useState([])

  const [message,
    setMessage] =
    useState('')

  // ALLOCATE VEHICLE

  const handleAllocate = () => {

    const vehicle = {

      number: vehicleNumber,

      size: vehicleSize,

      isVIP,

      isEV,

      requiresCharging,
    }

    const result =
      allocateParking(vehicle, slots)

    setReasoning(result.reasoning)

    if (!result.slot) {

      setMessage(result.error)

      return
    }

    const updatedSlots =
      slots.map(slot => {

      if (
        slot.id === result.slot.id
      ) {

        return {

          ...slot,

          occupied: true,

          vehicleNumber:
            vehicle.number,

          entryTime:
            new Date()
            .toLocaleTimeString(),
        }
      }

      return slot
    })

    setSlots(updatedSlots)

    setMessage(
      `✅ Vehicle ${vehicle.number}
       allocated to ${result.slot.id}`
    )

    setVehicleNumber('')

    setIsVIP(false)

    setIsEV(false)

    setRequiresCharging(false)
  }

  // RELEASE VEHICLE

  const handleRelease = (
    slotId
  ) => {

    const updatedSlots =
      slots.map(slot => {

      if (slot.id === slotId) {

        return {

          ...slot,

          occupied: false,

          vehicleNumber: '',

          entryTime: '',
        }
      }

      return slot
    })

    setSlots(updatedSlots)

    setMessage(
      `🚗 Vehicle exited from ${slotId}`
    )

    setReasoning([
      'Vehicle exit detected',
      'Parking slot released',
      'State updated',
      'CSP domains recomputed',
    ])
  }

  return (

    <div className="app">

      <header>

        <h1>
          Smart Parking Allocation System
        </h1>

        <p>
          AI-Based CSP +
          Heuristic Search Intelligence
        </p>

      </header>

      <StatsPanel slots={slots} />

      <div className="top-layout">

        <VehicleForm

          vehicleNumber={vehicleNumber}
          setVehicleNumber={setVehicleNumber}

          vehicleSize={vehicleSize}
          setVehicleSize={setVehicleSize}

          isVIP={isVIP}
          setIsVIP={setIsVIP}

          isEV={isEV}
          setIsEV={setIsEV}

          requiresCharging={
            requiresCharging
          }

          setRequiresCharging={
            setRequiresCharging
          }

          handleAllocate={
            handleAllocate
          }
        />

        <ReasoningPanel
          reasoning={reasoning}
        />

      </div>

      {message && (

        <div className="message-box">
          {message}
        </div>

      )}

      <ParkingLot
        slots={slots}
        handleRelease={handleRelease}
      />

    </div>
  )
}