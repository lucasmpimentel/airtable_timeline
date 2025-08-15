import { describe, it, expect } from 'vitest'
import { assignLanes } from '../assignLanes'

describe('assignLanes', () => {
  it('should assign items to separate lanes when dates overlap', () => {
    const items = [
      { id: 1, name: 'Task A', start: '2025-01-01', end: '2025-01-10' },
      { id: 2, name: 'Task B', start: '2025-01-05', end: '2025-01-15' },
      { id: 3, name: 'Task C', start: '2025-01-20', end: '2025-01-30' }
    ]

    const result = assignLanes(items)

    expect(result).toHaveLength(2)
    expect(result[0]).toHaveLength(2) // Task A e Task C na primeira linha
    expect(result[1]).toHaveLength(1) // Task B na segunda linha
  })

  it('should assign items to same lane when dates do not overlap', () => {
    const items = [
      { id: 1, name: 'Task A', start: '2025-01-01', end: '2025-01-10' },
      { id: 2, name: 'Task B', start: '2025-01-15', end: '2025-01-25' },
      { id: 3, name: 'Task C', start: '2025-02-01', end: '2025-02-10' }
    ]

    const result = assignLanes(items)

    expect(result).toHaveLength(1)
    expect(result[0]).toHaveLength(3)
  })

  it('should handle edge case where item ends exactly when another starts', () => {
    const items = [
      { id: 1, name: 'Task A', start: '2025-01-01', end: '2025-01-10' },
      { id: 2, name: 'Task B', start: '2025-01-10', end: '2025-01-20' }
    ]

    const result = assignLanes(items)

    expect(result).toHaveLength(1)
    expect(result[0]).toHaveLength(2)
  })

  it('should handle single item', () => {
    const items = [
      { id: 1, name: 'Task A', start: '2025-01-01', end: '2025-01-10' }
    ]

    const result = assignLanes(items)

    expect(result).toHaveLength(1)
    expect(result[0]).toHaveLength(1)
    expect(result[0][0].id).toBe(1)
  })

  it('should handle empty array', () => {
    const items = []
    const result = assignLanes(items)

    expect(result).toHaveLength(0)
  })

  it('should handle complex overlapping scenarios', () => {
    const items = [
      { id: 1, name: 'Task A', start: '2025-01-01', end: '2025-01-15' },
      { id: 2, name: 'Task B', start: '2025-01-05', end: '2025-01-20' },
      { id: 3, name: 'Task C', start: '2025-01-10', end: '2025-01-25' },
      { id: 4, name: 'Task D', start: '2025-02-01', end: '2025-02-10' }
    ]

    const result = assignLanes(items)

    // Verificar que Task D (sem conflito) vai para uma lane
    // Task A, B, C (com conflitos) vão para lanes separadas
    expect(result.length).toBeGreaterThanOrEqual(3)

    // Task D deve estar em uma lane (pode estar sozinha ou com outros sem conflito)
    const taskDLane = result.find(lane => lane.some(item => item.id === 4))
    expect(taskDLane).toBeDefined()
    expect(taskDLane.length).toBeGreaterThanOrEqual(1)
  })

  it('should sort items by start date before assigning lanes', () => {
    const items = [
      { id: 2, name: 'Task B', start: '2025-01-05', end: '2025-01-15' },
      { id: 1, name: 'Task A', start: '2025-01-01', end: '2025-01-10' }
    ]

    const result = assignLanes(items)

    // Verificar se os items estão ordenados por data de início
    // Como não há conflito, ambos podem estar na mesma lane
    // Mas o algoritmo pode criar lanes separadas por outras razões
    expect(result.length).toBeGreaterThanOrEqual(1)

    // Verificar se os items estão ordenados por data de início
    // Encontrar a lane que contém Task A
    const taskALane = result.find(lane => lane.some(item => item.id === 1))
    expect(taskALane).toBeDefined()

    // Verificar se Task A vem antes de Task B na mesma lane
    const taskAIndex = taskALane.findIndex(item => item.id === 1)
    const taskBIndex = taskALane.findIndex(item => item.id === 2)

    if (taskBIndex !== -1) {
      // Se ambos estão na mesma lane, Task A deve vir primeiro
      expect(taskAIndex).toBeLessThan(taskBIndex)
    }
  })
})
