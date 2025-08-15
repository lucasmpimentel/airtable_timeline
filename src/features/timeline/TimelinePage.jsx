import React, { useState, useCallback, useMemo } from 'react'
import timelineItems from '../../mocks/timelineItems'
import { Card } from '../../components/ui/card'
import { Table } from '../../components/ui/table'
import { useTimelineData } from './hooks/useTimelineData'
import { useTimelineResponsive } from './hooks/useTimelineResponsive'
import { useTimelineItemActions } from './hooks/useTimelineItemActions'
import { TimelineHeader } from './components/TimelineHeader'
import { TimelineTableHeader } from './components/TimelineTableHeader'
import { TimelineTableBody } from './components/TimelineTableBody'

export default function TimelinePage() {
  const [expandedItems, setExpandedItems] = useState(new Set())
  const [items, setItems] = useState(timelineItems)
  const [activeFilter, setActiveFilter] = useState('all')

  const {
    minDate,
    maxDate,
    dateColumns,
    activeDateColumns,
    itemRows,
    getItemSpan,
    getItemStartColumn
  } = useTimelineData(items)

  const { totalDays, dayWidth, tableWidth } = useTimelineResponsive(activeDateColumns)

  const {
    editingItemId,
    editingValue,
    setEditingValue,
    startEditing,
    cancelEditing,
    saveEditing,
    handleDoubleClick,
    handleKeyDown
  } = useTimelineItemActions()

  const filteredItems = useMemo(() => {
    if (activeFilter === 'all') return items
    
    return items.filter(item => {
      const start = new Date(item.start)
      const end = new Date(item.end)
      const duration = Math.ceil((end - start) / (1000 * 60 * 60 * 24))
      
      switch (activeFilter) {
        case 'long':
          return duration > 7
        case 'medium':
          return duration >= 3 && duration <= 7
        case 'short':
          return duration < 3
        default:
          return true
      }
    })
  }, [items, activeFilter])

  const {
    minDate: filteredMinDate,
    maxDate: filteredMaxDate,
    dateColumns: filteredDateColumns,
    activeDateColumns: filteredActiveDateColumns,
    itemRows: filteredItemRows,
    getItemSpan: getFilteredItemSpan,
    getItemStartColumn: getFilteredItemStartColumn
  } = useTimelineData(filteredItems)

  const { totalDays: filteredTotalDays, dayWidth: filteredDayWidth, tableWidth: filteredTableWidth } = useTimelineResponsive(filteredActiveDateColumns)

  const handleFilterChange = useCallback((filterType) => {
    setActiveFilter(filterType)
  }, [])

  const toggleItem = (itemId) => {
    const newExpanded = new Set(expandedItems)
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId)
    } else {
      newExpanded.add(itemId)
    }
    setExpandedItems(newExpanded)
  }

  const handleItemEdit = useCallback((itemId, currentName) => {
    startEditing(itemId, currentName)
  }, [startEditing])

  const handleItemDuplicate = useCallback((itemId) => {
    const itemToDuplicate = items.find(item => item.id === itemId)
    if (itemToDuplicate) {
      const newItem = {
        ...itemToDuplicate,
        id: Date.now(),
        name: `${itemToDuplicate.name} (cópia)`
      }
      setItems(prev => [...prev, newItem])
    }
  }, [items])

  const handleItemDelete = useCallback((itemId) => {
    setItems(prev => prev.filter(item => item.id !== itemId))
  }, [])

  const handleEditingSave = useCallback((itemId, newName) => {
    setItems(prev => prev.map(item =>
      item.id === itemId ? { ...item, name: newName } : item
    ))
    saveEditing(itemId, () => {})
  }, [saveEditing])

  const handleEditingCancel = useCallback(() => {
    cancelEditing()
  }, [cancelEditing])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Timeline</h1>

        <TimelineHeader
          minDate={filteredMinDate}
          maxDate={filteredMaxDate}
          totalDays={filteredTotalDays}
          totalDateColumns={filteredDateColumns.length}
          onFilterChange={handleFilterChange}
          activeFilter={activeFilter}
        />

        <Card className="p-6">
          <div className="overflow-x-auto w-full">
            <div style={{ width: `${filteredTableWidth}px`, minWidth: '100%' }}>
              <Table>
                <TimelineTableHeader
                  activeDateColumns={filteredActiveDateColumns}
                  dayWidth={filteredDayWidth}
                />
                <TimelineTableBody
                  itemRows={filteredItemRows}
                  activeDateColumns={filteredActiveDateColumns}
                  getItemStartColumn={getFilteredItemStartColumn}
                  getItemSpan={getFilteredItemSpan}
                  dayWidth={filteredDayWidth}
                  onItemClick={toggleItem}
                  onItemEdit={handleItemEdit}
                  onItemDuplicate={handleItemDuplicate}
                  onItemDelete={handleItemDelete}
                  editingItemId={editingItemId}
                  editingValue={editingValue}
                  onEditingChange={setEditingValue}
                  onEditingSave={handleEditingSave}
                  onEditingCancel={handleEditingCancel}
                />
              </Table>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}