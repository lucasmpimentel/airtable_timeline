import { useMemo } from 'react'
import { assignLanes } from '../../../utils/assignLanes'

export function useTimelineData(timelineItems) {
  const timelineData = useMemo(() => {
    const allDates = timelineItems.flatMap(item => [item.start, item.end])
    const minDate = new Date(Math.min(...allDates.map(d => new Date(d))))
    const maxDate = new Date(Math.max(...allDates.map(d => new Date(d))))

    const generateDateColumns = () => {
      const columns = []
      const currentDate = new Date(minDate)
      while (currentDate <= maxDate) {
        columns.push(new Date(currentDate))
        currentDate.setDate(currentDate.getDate() + 1)
      }
      return columns
    }

    const dateColumns = generateDateColumns()

    const hasActivityOnDate = (date) => {
      return timelineItems.some(item => {
        const itemStart = new Date(item.start)
        const itemEnd = new Date(item.end)
        const checkDate = new Date(date)
        return checkDate >= itemStart && checkDate <= itemEnd
      })
    }

    const activeDateColumns = dateColumns.filter(date => hasActivityOnDate(date))

    const getItemActiveColumns = (item) => {
      const itemStart = new Date(item.start)
      const itemEnd = new Date(item.end)
      const activeColumns = []
      activeDateColumns.forEach((date, index) => {
        if (date >= itemStart && date <= itemEnd) {
          activeColumns.push(index)
        }
      })
      return activeColumns
    }

    const getItemSpan = (item) => {
      const activeColumns = getItemActiveColumns(item)
      return activeColumns.length
    }

    const getItemStartColumn = (item) => {
      const activeColumns = getItemActiveColumns(item)
      return activeColumns[0] || 0
    }

    const itemRows = assignLanes(timelineItems)

    return {
      minDate,
      maxDate,
      dateColumns,
      activeDateColumns,
      itemRows,
      getItemSpan,
      getItemStartColumn
    }
  }, [timelineItems])

  return timelineData
}
