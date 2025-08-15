import React from 'react'
import { Card } from '../../../components/ui/card'
import { Button } from '../../../components/ui/button'

export function TimelineHeader({ minDate, maxDate, totalDays, totalDateColumns, onFilterChange, activeFilter }) {
  const handleFilter = (filterType) => {
    onFilterChange?.(filterType)
  }

  return (
    <Card className="mb-6 p-4 bg-blue-50 border-blue-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-sm text-blue-600 font-medium">Start Date</div>
            <div className="text-lg font-bold text-blue-800">
              {minDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
          <div className="text-blue-400 text-2xl">→</div>
          <div className="text-center">
            <div className="text-sm text-blue-600 font-medium">End Date</div>
            <div className="text-lg font-bold text-blue-800">
              {maxDate.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            <Button
              size="sm"
              variant={activeFilter === 'all' ? 'default' : 'outline'}
              onClick={() => handleFilter('all')}
              className="text-xs px-3 py-1 h-8"
            >
              All
            </Button>
            <Button
              size="sm"
              variant={activeFilter === 'long' ? 'default' : 'outline'}
              onClick={() => handleFilter('long')}
              className="text-xs px-3 py-1 h-8"
            >
              Long (&gt;7d)
            </Button>
            <Button
              size="sm"
              variant={activeFilter === 'medium' ? 'default' : 'outline'}
              onClick={() => handleFilter('medium')}
              className="text-xs px-3 py-1 h-8"
            >
              Medium (3-7d)
            </Button>
            <Button
              size="sm"
              variant={activeFilter === 'short' ? 'default' : 'outline'}
              onClick={() => handleFilter('short')}
              className="text-xs px-3 py-1 h-8"
            >
              Short (&lt;3d)
            </Button>
          </div>
          
          <div className="text-center">
            <div className="text-sm text-blue-600 font-medium">Active Days</div>
            <div className="text-lg font-bold text-blue-800">
              {totalDays} / {totalDateColumns}
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
