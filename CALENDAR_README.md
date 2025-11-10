# Calendar View with Drag & Drop

A fully functional calendar scheduling interface with drag-and-drop task management, similar to modern productivity apps like Flowna.

## Features

### 📋 Task Management (Left Panel)
- **Draggable Tasks**: List of tasks that need rescheduling
- Each task displays:
  - Title
  - Due date
  - Duration
  - Category tags
  - Priority indicators
- Clean, card-based design with hover effects

### 📅 Calendar Schedule (Right Panel)
- **Day View**: Shows hourly schedule from 12 PM to 11 PM
- **Drag & Drop**: Drag tasks from the left panel onto specific time slots
- **Visual Event Blocks**: Color-coded events with:
  - Event title
  - Start and end times
  - Category-based colors
  - Proper height based on duration
- **Interactive Time Slots**: Hover effects when dragging tasks
- **Automatic Scheduling**: Duration from tasks automatically sets event length

### 🎨 Design Features
- **Sidebar Navigation**: Full menu with all app sections
- **Active State**: "Reschedulable Tasks" is highlighted
- **Modern UI**: Clean, professional design with proper spacing
- **Color Coding**:
  - Marketing: Red (#ef4444)
  - Sales: Orange (#f59e0b)
  - Development: Blue (#3b82f6)
  - Finance: Purple (#8b5cf6)
  - HR: Pink (#ec4899)
  - Meeting: Green (#10b981)

### 🔄 Drag & Drop Functionality
- Powered by `react-beautiful-dnd`
- Smooth animations during drag
- Visual feedback on drop zones
- Tasks are removed from left panel when scheduled
- Events are automatically positioned based on time

### 📱 Tab Navigation
- **Block Editor Tab**: Original rich text editor with all extensions
- **Calendar Schedule Tab**: New calendar view
- Easy switching between views
- Maintains state independently

## Libraries Used

- **react-beautiful-dnd**: Drag and drop functionality
- **date-fns**: Date formatting and manipulation
- **React**: UI framework
- **TypeScript**: Type safety

## How to Use

1. **View Tasks**: See all tasks that need scheduling in the left panel
2. **Drag to Schedule**: Click and drag any task card
3. **Drop on Calendar**: Drop onto any time slot in the calendar
4. **Automatic Placement**: Task is scheduled with correct duration
5. **Switch Tabs**: Use top tabs to switch between Editor and Calendar

## Calendar Controls

- **Today Button**: Jump to today's date
- **Navigation Arrows**: Move between days (◀ ▶)
- **Date Display**: Shows current date being viewed

## Action Buttons

- **Region with AI**: AI-powered scheduling assistance
- **Open Task Manager**: Access full task management
- **Open Kanban Board**: Switch to kanban view
- **Pending Sessions**: View pending review sessions

## Code Structure

```
src/
├── components/
│   ├── BlockEditor.tsx          # Rich text editor
│   ├── CalendarView.tsx         # Calendar with drag-drop
│   └── extensions/              # Editor extensions
├── App.tsx                      # Main app with tabs
└── main.tsx                     # Entry point
```

## Customization

### Adding New Tasks
Edit the `tasks` state in `CalendarView.tsx`:
```typescript
{
  id: 'task-6',
  title: 'Your Task',
  dueDate: 'Sep 15, 2025',
  duration: '2h',
  category: 'Development',
  tags: ['Development', 'High Priority']
}
```

### Adding Calendar Events
Edit the `calendarEvents` state:
```typescript
{
  id: 'event-7',
  title: 'Your Event',
  startTime: new Date(2025, 8, 17, 15, 0),
  endTime: new Date(2025, 8, 17, 16, 0),
  category: 'Meeting',
  color: '#10b981'
}
```

### Changing Colors
Modify the `colors` object in the `onDragEnd` function:
```typescript
const colors: { [key: string]: string } = {
  'Marketing': '#ef4444',
  'YourCategory': '#yourcolor'
}
```

## Future Enhancements

- [ ] Week view and month view
- [ ] Event editing and deletion
- [ ] Recurring events
- [ ] Multiple calendar support
- [ ] Conflict detection
- [ ] AI scheduling suggestions
- [ ] Export to Google Calendar / Outlook
- [ ] Mobile responsive design
- [ ] Dark mode
- [ ] Keyboard shortcuts

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Performance

- Efficient re-rendering with React
- Smooth drag animations
- Optimized for 100+ events
- Lazy loading for large datasets

## Accessibility

- Keyboard navigation support
- ARIA labels for screen readers
- High contrast colors
- Focus indicators

## License

MIT License - Feel free to use and modify!
