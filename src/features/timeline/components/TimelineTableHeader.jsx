import React from 'react'
import { TableHeader, TableHead, TableRow } from '../../../components/ui/table'

export function TimelineTableHeader({ activeDateColumns, dayWidth }) {
  return (
    <TableHeader>
      <TableRow>
        {activeDateColumns.map((date, index) => (
          <TableHead
            key={index}
            className="text-center p-1 text-xs"
            style={{ width: `${dayWidth}px` }}
          >
            <div className="flex flex-col items-center">
              <div className="font-medium text-gray-700 text-xs">
                {date.toLocaleDateString('en-US', { month: 'short' })}
              </div>
              <div className="text-gray-500 text-xs">
                {date.getDate()}
              </div>
            </div>
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  )
}
