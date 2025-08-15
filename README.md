# Timeline Component - Airtable Assignment

## 🎯 About My Implementation

### What I like about my implementation:

- **Efficient lane algorithm**: The `assignLanes.js` organizes items in a compact way, avoiding unnecessary overlaps
- **Intuitive UX**: Context menu, inline editing with double-click, and visual save button
- **Consistent design**: Using shadcn/ui for polished and responsive components
- **Complete CRUD functionality**: Create, edit, duplicate and delete items
- **Clean and componentized code**: Custom hooks and reusable components
- **Advanced filtering system**: Filter items by duration (short, medium, long)
- **Enhanced visual effects**: Smooth hover animations with scale and shadow effects

### What I would change if I were to do it again:

- **Implement drag & drop** to move items between dates
- **Add zoom in/out** for better visualization of long periods
- **Create a filtering system** by period or item type
- **Implement data persistence** (localStorage or backend)
- **Add date validation** (don't allow end < start)

### Design decisions:

- **Inspiration**: Based my design on Airtable.com to create a clean and professional interface
- **shadcn/ui**: Chose it because it's a primitive component library that doesn't solve the timeline problem, but offers quality components
- **Blue colors**: Kept the blue scheme for visual consistency and good readability
- **Responsive layout**: Implemented custom hooks to adapt the timeline to different screen sizes
- **Hover effects**: Added subtle scale and shadow effects for better user interaction feedback

### How I would test with more time:

- **E2E tests**: Would use Cypress or Playwright to test complete flows
- **Performance tests**: Would check behavior with many items (1000+)
- **Accessibility tests**: Would validate with screen readers and keyboard navigation
- **Edge case tests**: Invalid dates, very long items, complex overlaps
- **Cross-browser tests**: Would check compatibility with Chrome, Firefox, Safari

## 🚀 How to run the project

### Prerequisites:

- Node.js 16+
- npm or yarn

### Installation:

```bash
# Clone the repository
git clone https://github.com/lucasmpimentel/airtable_timeline
cd timeline

# Install dependencies
npm install

# Run the project
npm start
```

### Available scripts:

```bash
npm start          # Starts development server
npm test           # Runs tests
npm test:run       # Runs tests once
npm test:coverage  # Runs tests with coverage
```

## 🏗️ Project Architecture

### Folder structure:

```
src/
├── components/ui/          # shadcn/ui components
├── features/timeline/      # Main timeline feature
│   ├── components/         # Timeline-specific components
│   ├── hooks/             # Custom hooks
│   └── __tests__/         # Timeline tests
├── utils/                  # Utilities (assignLanes, etc.)
├── mocks/                  # Sample data
└── index.js               # Entry point
```

### Main components:

- **TimelinePage**: Main component that orchestrates everything
- **TimelineHeader**: Header with start/end dates, active days, and duration filters
- **TimelineItemCard**: Individual card for each item with functionality
- **TimelineTableHeader**: Table header with dates
- **TimelineTableBody**: Table body with items

### Custom hooks:

- **useTimelineData**: Processes data and calculates positions
- **useTimelineResponsive**: Manages responsiveness
- **useTimelineItemActions**: Manages item actions

## 🎨 Implemented Features

### ✅ Timeline Core:

- Compact layout with horizontal lanes
- Efficient algorithm for item distribution
- Readable date format visualization
- Automatic item duration calculation

### ✅ UX Improvements:

- **Inline editing**: Double-click to edit names
- **Context menu**: Right-click for actions
- **Save button**: Visual confirmation of changes
- **Tooltips**: Additional information on items
- **Animations**: Smooth transitions and visual feedback
- **Hover effects**: Scale and shadow effects on cards

### ✅ CRUD Functionality:

- **Create**: Duplicate existing items
- **Read**: Clear visualization of all items
- **Update**: Inline editing of names
- **Delete**: Remove items via context menu

### ✅ Advanced Features:

- **Duration filtering**: Filter items by short (<3d), medium (3-7d), long (>7d)
- **Smart filtering**: Automatic recalculation of timeline data based on filters
- **Visual feedback**: Active filter state indication

## 🧪 Testing

### Current coverage:

- **35 passing tests** covering:
  - Lane algorithm (`assignLanes`)
  - Date utilities
  - Main timeline component
  - User interactions
  - Filtering functionality
  - Visual effects and hover states
  - Responsive design

### Testing technologies:

- **Vitest**: Fast test runner
- **React Testing Library**: React component testing
- **JSDOM**: DOM environment for tests

## 🔧 Technologies Used

- **React 18**: Main framework
- **Tailwind CSS**: Utility styling
- **shadcn/ui**: Primitive UI components
- **Radix UI**: Accessible primitives (tooltip, context-menu)
- **Lucide React**: Consistent icons
- **Parcel**: Development bundler

## 📱 Responsiveness

The timeline automatically adapts to different screen sizes:

- **Desktop**: Complete view with all days
- **Tablet**: Automatic column width adjustment
- **Mobile**: Horizontal scroll to navigate through dates

## 🎯 Next Steps (if there was more time)

1. **Drag & Drop**: Implement item movement
2. **Zoom**: Add zoom in/out controls
3. **Filters**: Period/type filtering system
4. **Persistence**: Save changes locally
5. **Validation**: Date and data validation
6. **Accessibility**: Improve screen reader support
7. **Performance**: Optimizations for many items
8. **Themes**: Dark/light mode support

## 📄 License

This project was created for the Airtable technical challenge.
