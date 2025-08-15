import { useState, useCallback } from 'react'

export function useTimelineItemActions() {
  const [editingItemId, setEditingItemId] = useState(null)
  const [editingValue, setEditingValue] = useState('')

  const startEditing = useCallback((itemId, currentName) => {
    setEditingItemId(itemId)
    setEditingValue(currentName)
  }, [])

  const cancelEditing = useCallback(() => {
    setEditingItemId(null)
    setEditingValue('')
  }, [])

  const saveEditing = useCallback((itemId, onSave) => {
    if (editingValue.trim()) {
      onSave(itemId, editingValue.trim())
      setEditingItemId(null)
      setEditingValue('')
    }
  }, [editingValue])

  const handleDoubleClick = useCallback((itemId, currentName) => {
    startEditing(itemId, currentName)
  }, [startEditing])

  const handleKeyDown = useCallback((event, itemId, onSave) => {
    if (event.key === 'Enter') {
      saveEditing(itemId, onSave)
    } else if (event.key === 'Escape') {
      cancelEditing()
    }
  }, [saveEditing, cancelEditing])

  return {
    editingItemId,
    editingValue,
    setEditingValue,
    startEditing,
    cancelEditing,
    saveEditing,
    handleDoubleClick,
    handleKeyDown
  }
}
