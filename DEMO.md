# Demo Instructions

## How to Test the Block Editor

1. **Open the Application**
   - Navigate to `http://localhost:5174/`
   - You should see the Block Editor interface

2. **Test Basic Text**
   - Click anywhere in the editor area
   - Start typing to create a regular paragraph
   - Press Enter to create new paragraphs

3. **Test Slash Commands**
   - Go to a new line and type `/`
   - You should see a floating menu appear
   - Try typing `/head` - notice how it filters to show headings
   - Use arrow keys to navigate up and down
   - Press Enter or click to select "Heading 1"

4. **Test Different Block Types**
   - Try `/h1` or `/heading 1` for main headings
   - Try `/h2` or `/heading 2` for subheadings
   - Try `/text` or `/p` for paragraphs
   - Try `/image` for images (will prompt for URL)

5. **Test Image Insertion**
   - Type `/image` and select it
   - Enter a test image URL like: `https://via.placeholder.com/600x300/3b82f6/ffffff?text=Test+Image`
   - The image should be inserted and properly styled

6. **Test Keyboard Navigation**
   - Use `/` to open the menu
   - Use Up/Down arrows to navigate
   - Press Escape to close without selecting
   - Press Enter to select the highlighted option

## Expected Behaviors

- ✅ Menu appears instantly when typing `/`
- ✅ Real-time filtering as you continue typing
- ✅ Smooth animations for menu show/hide
- ✅ Proper keyboard navigation
- ✅ Clean, professional styling
- ✅ Responsive design
- ✅ Image insertion with URL prompts

## Sample Content to Create

Try creating this structure:

```
# Welcome to Block Editor

This is a paragraph created with the `/text` command.

## Features

- Type `/` for commands
- Use arrow keys to navigate  
- Press Enter to select

[Insert an image here using /image]
```

## Troubleshooting

- If the menu doesn't appear, make sure you're at the start of a new line
- If styles look wrong, ensure Tailwind CSS is loading properly
- If there are console errors, check the browser developer tools