# YouTube Video Feature with Comments

## Overview
Added a YouTube video embed feature with a built-in comments system to your Tiptap editor.

## Features

### 1. YouTube Video Embedding
- Embed YouTube videos by pasting their URL
- Automatic video ID extraction from various YouTube URL formats:
  - `https://www.youtube.com/watch?v=VIDEO_ID`
  - `https://youtu.be/VIDEO_ID`
  - `https://www.youtube.com/embed/VIDEO_ID`
- Responsive 16:9 aspect ratio player
- Full screen support

### 2. Comments System
- **Comments Button**: Blue button below each video showing comment count
- **Popup Interface**: Clean modal popup for viewing and managing comments
- **Add Comments**: Textarea with "Add Comment" button
- **Delete Comments**: Red × button on each comment
- **Real-time Updates**: Comment count updates immediately
- **Empty State**: Shows friendly message when no comments exist

## How to Use

### Adding a YouTube Video

1. **Via Slash Command**:
   ```
   Type: /youtube
   ```
   - Opens command menu
   - Select "YouTube Video"
   - Enter YouTube URL when prompted
   - Video embeds automatically

2. **Supported URL Formats**:
   - `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
   - `https://youtu.be/dQw4w9WgXcQ`
   - `https://www.youtube.com/embed/dQw4w9WgXcQ`

### Managing Comments

1. **Show Comments**:
   - Click "Show Comments (0)" button below video
   - Popup appears with comment interface

2. **Add a Comment**:
   - Type your comment in the textarea
   - Click "Add Comment" button
   - Comment appears in the list immediately

3. **Delete a Comment**:
   - Click the red × button on any comment
   - Comment is removed instantly

4. **Hide Comments**:
   - Click "Hide Comments" button
   - Or click the × in the top-right of the popup
   - Or click outside the popup (on the dark overlay)

## Design Features

### Visual Elements
- **Video Player**: 
  - Rounded corners (8px)
  - Subtle shadow
  - Responsive sizing
  - Embedded controls

- **Comments Button**:
  - Blue (#3b82f6) background
  - White text
  - Comment icon (chat bubble)
  - Shows count: "Show Comments (3)"
  - Hover effect (darker blue)

- **Comments Popup**:
  - Centered modal
  - White background with shadow
  - Rounded corners (12px)
  - Maximum 500px width
  - Scrollable content
  - Dark overlay behind (50% black)

- **Comment Cards**:
  - Light gray background (#f9fafb)
  - Border and padding
  - Delete button (red ×)
  - Rounded corners

### User Experience
- Smooth transitions
- Clear visual hierarchy
- Intuitive controls
- Mobile-friendly design
- Accessible interface

## Technical Implementation

### Files Created/Modified

1. **Youtube.tsx** (New Extension)
   - Custom Tiptap Node extension
   - React component with hooks
   - Video embedding logic
   - Comments state management

2. **CommandItems.ts** (Updated)
   - Added YouTube command
   - Red color for video icon
   - Media group placement

3. **BlockEditor.tsx** (Updated)
   - Imported Youtube extension
   - Added to extensions array

4. **index.css** (Updated)
   - YouTube wrapper styles
   - Focus and cursor styles

### State Management
- Comments stored in component state (useState)
- Persists while popup is open
- Resets when popup closes (can be enhanced to persist)

### Future Enhancements
Consider adding:
- Save comments to localStorage or database
- Timestamp for each comment
- User avatars/names
- Like/reply to comments
- Comment editing
- Export comments feature

## Example Usage

```typescript
// In editor:
Type: /youtube
Enter: https://www.youtube.com/watch?v=dQw4w9WgXcQ

// Result: Video embeds with comments button
```

## Styling Customization

To customize appearance, edit the inline styles in `Youtube.tsx`:

```tsx
// Button color
backgroundColor: '#3b82f6' // Change to your brand color

// Popup size
maxWidth: '500px' // Make wider/narrower

// Comment card background
backgroundColor: '#f9fafb' // Change card color
```

## Browser Compatibility
- Works in all modern browsers
- Responsive on mobile devices
- Touch-friendly interface
- Supports keyboard navigation

Enjoy your new YouTube video feature with comments! 🎥💬
