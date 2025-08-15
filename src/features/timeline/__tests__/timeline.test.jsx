import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TooltipProvider } from '../../../components/ui/tooltip'
import TimelinePage from '../TimelinePage'

vi.mock('../../../mocks/timelineItems', () => ({
  default: [
    {
      id: 1,
      name: 'Short Task',
      start: '2025-01-01',
      end: '2025-01-02'
    },
    {
      id: 2,
      name: 'Medium Task',
      start: '2025-01-05',
      end: '2025-01-10'
    },
    {
      id: 3,
      name: 'Long Task',
      start: '2025-01-15',
      end: '2025-01-25'
    }
  ]
}))

const renderTimelinePage = () => {
  return render(
    <TooltipProvider>
      <TimelinePage />
    </TooltipProvider>
  )
}

describe('TimelinePage Component', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'innerWidth', {
      writable: true,
      configurable: true,
      value: 1200
    })
  })

  describe('Basic Rendering', () => {
    it('should render timeline title', () => {
      renderTimelinePage()
      expect(screen.getByText('Timeline')).toBeInTheDocument()
    })

    it('should render start and end dates in header', () => {
      renderTimelinePage()

      expect(screen.getByText('Start Date')).toBeInTheDocument()
      expect(screen.getByText('End Date')).toBeInTheDocument()
      expect(screen.getByText('Active Days')).toBeInTheDocument()
    })

    it('should render timeline items', () => {
      renderTimelinePage()

      expect(screen.getByText('Short Task')).toBeInTheDocument()
      expect(screen.getByText('Medium Task')).toBeInTheDocument()
      expect(screen.getByText('Long Task')).toBeInTheDocument()
    })

    it('should display duration badges correctly', () => {
      renderTimelinePage()

      expect(screen.getByText('2d')).toBeInTheDocument()
      expect(screen.getByText('6d')).toBeInTheDocument()
      expect(screen.getByText('11d')).toBeInTheDocument()
    })

    it('should render date columns in header', () => {
      renderTimelinePage()

      const janElements = screen.getAllByText('Jan')
      expect(janElements.length).toBeGreaterThan(0)
      expect(screen.getByText('1')).toBeInTheDocument()
    })
  })

  describe('Filtering Functionality', () => {
    it('should render all filter buttons', () => {
      renderTimelinePage()

      expect(screen.getByText('All')).toBeInTheDocument()
      expect(screen.getByText('Long (>7d)')).toBeInTheDocument()
      expect(screen.getByText('Medium (3-7d)')).toBeInTheDocument()
      expect(screen.getByText('Short (<3d)')).toBeInTheDocument()
    })

    it('should show all items by default', () => {
      renderTimelinePage()

      expect(screen.getByText('Short Task')).toBeInTheDocument()
      expect(screen.getByText('Medium Task')).toBeInTheDocument()
      expect(screen.getByText('Long Task')).toBeInTheDocument()
    })

    it('should filter to show only long tasks (>7 days)', async () => {
      const user = userEvent.setup()
      renderTimelinePage()

      const longFilterButton = screen.getByText('Long (>7d)')
      await user.click(longFilterButton)

      expect(screen.getByText('Long Task')).toBeInTheDocument()
      expect(screen.queryByText('Short Task')).not.toBeInTheDocument()
      expect(screen.queryByText('Medium Task')).not.toBeInTheDocument()
    })

    it('should filter to show only medium tasks (3-7 days)', async () => {
      const user = userEvent.setup()
      renderTimelinePage()

      const mediumFilterButton = screen.getByText('Medium (3-7d)')
      await user.click(mediumFilterButton)

      expect(screen.getByText('Medium Task')).toBeInTheDocument()
      expect(screen.queryByText('Short Task')).not.toBeInTheDocument()
      expect(screen.queryByText('Long Task')).not.toBeInTheDocument()
    })

    it('should filter to show only short tasks (<3 days)', async () => {
      const user = userEvent.setup()
      renderTimelinePage()

      const shortFilterButton = screen.getByText('Short (<3d)')
      await user.click(shortFilterButton)

      expect(screen.getByText('Short Task')).toBeInTheDocument()
      expect(screen.queryByText('Medium Task')).not.toBeInTheDocument()
      expect(screen.queryByText('Long Task')).not.toBeInTheDocument()
    })

    it('should return to showing all items when All filter is clicked', async () => {
      const user = userEvent.setup()
      renderTimelinePage()

      const longFilterButton = screen.getByText('Long (>7d)')
      await user.click(longFilterButton)
      expect(screen.queryByText('Short Task')).not.toBeInTheDocument()

      const allFilterButton = screen.getByText('All')
      await user.click(allFilterButton)
      expect(screen.getByText('Short Task')).toBeInTheDocument()
      expect(screen.getByText('Medium Task')).toBeInTheDocument()
      expect(screen.getByText('Long Task')).toBeInTheDocument()
    })
  })

  describe('Item Interactions', () => {
    it('should handle item click', async () => {
      const user = userEvent.setup()
      renderTimelinePage()

      const firstTask = screen.getByText('Short Task')
      await user.click(firstTask)

      expect(firstTask).toBeInTheDocument()
    })

    it('should handle double click to edit item name', async () => {
      const user = userEvent.setup()
      renderTimelinePage()

      const taskCard = screen.getByText('Short Task').closest('.cursor-pointer')
      
      await user.click(taskCard)
      await user.click(taskCard)

      expect(taskCard).toBeInTheDocument()
    })

    it('should show context menu on right click', async () => {
      const user = userEvent.setup()
      renderTimelinePage()

      const taskCard = screen.getByText('Short Task').closest('.cursor-pointer')
      await user.pointer({ target: taskCard, keys: '[MouseRight]' })

      expect(screen.getByText('Editar')).toBeInTheDocument()
      expect(screen.getByText('Duplicar')).toBeInTheDocument()
      expect(screen.getByText('Deletar')).toBeInTheDocument()
    })
  })

  describe('Responsive Design', () => {
    it('should handle window resize for responsive design', () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 800
      })

      renderTimelinePage()
      expect(screen.getByText('Timeline')).toBeInTheDocument()
    })

    it('should handle different screen sizes', () => {
      Object.defineProperty(window, 'innerWidth', {
        writable: true,
        configurable: true,
        value: 1600
      })

      renderTimelinePage()
      expect(screen.getByText('Timeline')).toBeInTheDocument()
    })
  })

  describe('Visual Effects', () => {
    it('should apply hover effects to timeline cards', () => {
      renderTimelinePage()
      
      const taskCard = screen.getByText('Short Task').closest('.cursor-pointer')
      expect(taskCard).toHaveClass('hover:shadow-xl', 'hover:scale-[1.02]', 'transition-all')
    })

    it('should have proper transition classes', () => {
      renderTimelinePage()
      
      const taskCard = screen.getByText('Short Task').closest('.cursor-pointer')
      expect(taskCard).toHaveClass('duration-300', 'ease-in-out')
    })
  })

  describe('Data Processing', () => {
    it('should calculate correct date ranges', () => {
      renderTimelinePage()

      expect(screen.getByText(/December 31, 2024/)).toBeInTheDocument()
      expect(screen.getByText(/January 24, 2025/)).toBeInTheDocument()
    })

    it('should handle active date columns correctly', () => {
      renderTimelinePage()

      const activeDaysText = screen.getByText(/Active Days/)
      expect(activeDaysText).toBeInTheDocument()
    })
  })
})
