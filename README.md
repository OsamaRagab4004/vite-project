# Block-Based Text Editor with Slash Commands

A sleek, modern block-based text editor built with React, TypeScript, and TipTap. Features an intuitive slash command system inspired by Notion for effortless content creation and formatting.

## ✨ Features

### Core Functionality
- **Slash Command System**: Type `/` on a new line to access a floating command menu
- **Real-time Filtering**: Commands filter as you type (e.g., `/head` shows heading options)
- **Keyboard Navigation**: Navigate with arrow keys, select with Enter
- **Mouse Support**: Click to select commands from the menu

### Supported Block Types
- **Heading 1** (`<h1>`): Large section headers
- **Heading 2** (`<h2>`): Subsection headers  
- **Text** (`<p>`): Regular paragraph blocks
- **Image**: Insert images from URLs with simple prompt dialog

### User Experience
- **Clean & Minimalist Design**: Distraction-free writing experience
- **Smooth Animations**: Fade and slide transitions for menu interactions
- **Responsive Layout**: Works seamlessly across different screen sizes
- **Professional Typography**: Uses Inter font for optimal readability

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Navigate to Project Directory**
   ```bash
   cd vite-project
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production
```bash
npm run build
npm run preview  # Preview production build
```

## 🎯 Usage Guide

## 🔗 Backend (optional Socket.IO integration)

If you want the chat component to connect to the Flask Socket.IO backend used by the AI agent, install the client and run the frontend with the backend running:

1. Install dependencies (includes socket.io-client):
```bash
cd vite-project
npm install
```

2. Start the backend (from the main project workspace):
```powershell
.venv\Scripts\python.exe server.py
```

3. Start the frontend:
```bash
npm run dev
```

The chat UI will connect to `http://localhost:5000` by default. Ensure CORS and server are running.


### Basic Writing
1. Click anywhere in the editor to start typing
2. Type regular text to create paragraph blocks
3. Use standard keyboard shortcuts for navigation

### Slash Commands
1. **Trigger Menu**: Type `/` at the beginning of a new line
2. **Filter Commands**: Continue typing to filter options (e.g., `/h` for headings)
3. **Navigate**: Use ↑/↓ arrow keys to highlight options
4. **Select**: Press Enter or click to apply the selected block type
5. **Cancel**: Press Escape to close the menu

### Adding Images
1. Type `/image` or `/img` and select the Image option
2. Enter the image URL when prompted
3. The image will be inserted and styled automatically

### Keyboard Shortcuts
- `/` - Open command menu
- `↑/↓` - Navigate command menu
- `Enter` - Select command
- `Escape` - Close command menu

## 🏗️ Architecture

### Technology Stack
- **React 18** - Modern UI framework
- **TypeScript** - Type safety and developer experience
- **Vite** - Lightning-fast development and building
- **TipTap** - Headless rich text editor built on ProseMirror
- **Tailwind CSS** - Utility-first styling framework
- **Tippy.js** - Floating UI positioning for command menu

### Project Structure
```
src/
├── components/
│   ├── BlockEditor.tsx          # Main editor component
│   └── extensions/
│       ├── SlashCommand.ts      # TipTap extension for slash commands
│       ├── CommandList.tsx      # Floating command menu UI
│       └── CommandItems.ts      # Available command definitions
├── App.tsx                      # Root application component
├── index.css                    # Global styles and Tailwind directives
├── tippy-theme.css             # Custom Tippy.js theming
└── main.tsx                     # Application entry point
```

## 🎨 Customization

### Adding New Commands
Edit `src/components/extensions/CommandItems.ts`:

```typescript
export const commandItems: CommandItem[] = [
  // existing commands...
  {
    title: 'Code Block',
    description: 'Insert a code snippet',
    icon: '💻',
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setCodeBlock()
        .run()
    },
  },
]
```

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

## 🙏 Acknowledgments

- [TipTap](https://tiptap.dev/) - Excellent headless editor framework
- [Tailwind CSS](https://tailwindcss.com/) - Beautiful utility-first CSS
- [Tippy.js](https://atomiks.github.io/tippyjs/) - Powerful tooltip and popover library
- [Notion](https://notion.so/) - Inspiration for slash command UX
