export function heuristic(a, b) {
  return Math.abs(a - b)
}

export function findShortestPath(start, goal) {
  const distance = heuristic(start, goal)

  return {
    path: [start, goal],
    cost: distance,
  }
}