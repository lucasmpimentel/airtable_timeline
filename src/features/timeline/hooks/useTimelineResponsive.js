import { useMemo } from 'react'

export function useTimelineResponsive(activeDateColumns) {
  const responsiveData = useMemo(() => {
    const totalDays = activeDateColumns.length
    const screenWidth = window.innerWidth - 96
    const dayWidth = Math.max(screenWidth / totalDays, 40)
    const tableWidth = totalDays * dayWidth

    return {
      totalDays,
      dayWidth,
      tableWidth
    }
  }, [activeDateColumns])

  return responsiveData
}
