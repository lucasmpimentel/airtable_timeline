import React from 'react'
import { TableBody, TableRow, TableCell } from '../../../components/ui/table'
import { TimelineItemCard } from './TimelineItemCard'

export function TimelineTableBody({ 
  itemRows, 
  activeDateColumns, 
  getItemStartColumn, 
  getItemSpan, 
  dayWidth, 
  onItemClick,
  onItemEdit,
  onItemDuplicate,
  onItemDelete,
  editingItemId,
  editingValue,
  onEditingChange,
  onEditingSave,
  onEditingCancel
}) {
  return (
    <TableBody>
      {itemRows.map((row, rowIndex) => (
        <TableRow key={rowIndex} className="h-20">
          {activeDateColumns.map((date, dateIndex) => {
            const activeItem = row.find(item => {
              const itemStart = new Date(item.start)
              const itemEnd = new Date(item.end)
              return date >= itemStart && date <= itemEnd
            })

            if (activeItem) {
              const startColumn = getItemStartColumn(activeItem)
              const span = getItemSpan(activeItem)

              if (dateIndex === startColumn) {
                return (
                  <TableCell
                    key={dateIndex}
                    colSpan={span}
                    className="p-1"
                  >
                    <TimelineItemCard
                      item={activeItem}
                      span={span}
                      dayWidth={dayWidth}
                      onClick={() => onItemClick(activeItem.id)}
                      onEdit={onItemEdit}
                      onDuplicate={onItemDuplicate}
                      onDelete={onItemDelete}
                      isEditing={editingItemId === activeItem.id}
                      editingValue={editingValue}
                      onEditingChange={onEditingChange}
                      onEditingSave={onEditingSave}
                      onEditingCancel={onEditingCancel}
                    />
                  </TableCell>
                )
              } else if (dateIndex >= startColumn && dateIndex < startColumn + span) {
                return null
              }
            }

            return (
              <TableCell 
                key={dateIndex} 
                className="p-1" 
                style={{ width: `${dayWidth}px` }} 
              />
            )
          })}
        </TableRow>
      ))}
    </TableBody>
  )
}
