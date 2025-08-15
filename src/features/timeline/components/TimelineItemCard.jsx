import React from 'react'
import { Card, CardContent } from '../../../components/ui/card'
import { Badge } from '../../../components/ui/badge'
import { Button } from '../../../components/ui/button'
import { Input } from '../../../components/ui/input'
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../components/ui/tooltip'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '../../../components/ui/context-menu'
import { Edit, Copy, Trash2, Check } from 'lucide-react'

export function TimelineItemCard({
  item,
  span,
  dayWidth,
  onClick,
  onEdit,
  onDuplicate,
  onDelete,
  isEditing = false,
  editingValue = '',
  onEditingChange = () => {},
  onEditingSave = () => {},
  onEditingCancel = () => {},
  isExpanded = false
}) {
  const handleDoubleClick = (e) => {
    e.stopPropagation()
    onEdit(item.id, item.name)
  }

  const handleEdit = () => {
    onEdit(item.id, item.name)
  }

  const handleDuplicate = () => {
    onDuplicate(item.id)
  }

  const handleDelete = () => {
    onDelete(item.id)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onEditingSave(item.id, editingValue)
    } else if (e.key === 'Escape') {
      onEditingCancel()
    }
  }

  const handleSave = () => {
    onEditingSave(item.id, editingValue)
  }

  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <Card
          className="cursor-pointer hover:shadow-xl hover:scale-[1.02] transition-all duration-300 ease-in-out border-l-4 border-l-blue-500 bg-blue-50 hover:bg-blue-100 h-16 transform"
          onClick={onClick}
          onDoubleClick={handleDoubleClick}
        >
          <CardContent className="p-2 h-full flex flex-col justify-between">
            <div className="text-center w-full">
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <Input
                    value={editingValue}
                    onChange={(e) => onEditingChange(e.target.value)}
                    onKeyDown={handleKeyDown}
                    className="flex-1 text-center font-semibold text-blue-900 text-xs border-blue-300 focus:ring-blue-500"
                    autoFocus
                  />
                  <Button
                    size="sm"
                    onClick={handleSave}
                    className="h-8 w-8 p-0 bg-green-500 hover:bg-green-600 text-white"
                  >
                    <Check className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div
                      className="font-semibold text-blue-900 text-xs leading-tight truncate whitespace-nowrap overflow-hidden"
                      style={{
                        maxWidth: `${span * dayWidth - 16}px`,
                        margin: '0 auto'
                      }}
                    >
                      {item.name}
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>{item.name}</p>
                  </TooltipContent>
                </Tooltip>
              )}
            </div>

            <div className="text-center">
              <Badge className="text-xs bg-blue-500 text-white px-2 py-1">
                {span}d
              </Badge>
            </div>
          </CardContent>
        </Card>
      </ContextMenuTrigger>

      <ContextMenuContent>
        <ContextMenuItem onClick={handleEdit}>
          <Edit className="mr-2 h-4 w-4" />
          Editar
        </ContextMenuItem>
        <ContextMenuItem onClick={handleDuplicate}>
          <Copy className="mr-2 h-4 w-4" />
          Duplicar
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem onClick={handleDelete} className="text-red-600">
          <Trash2 className="mr-2 h-4 w-4" />
          Deletar
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
