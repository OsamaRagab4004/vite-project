import React, { useState, useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import { Youtube } from './extensions/Youtube'

const YouTubeTest: React.FC = () => {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Youtube,
    ],
    content: `
      <h1>YouTube Component Test</h1>
      <p>Testing the YouTube component:</p>
      <div data-youtube-video src="https://www.youtube.com/watch?v=dQw4w9WgXcQ"></div>
      <p>The video should appear above this text.</p>
    `,
    editorProps: {
      attributes: {
        class: 'prose max-w-none focus:outline-none',
      },
    },
  })

  if (!editor) {
    return <div>Loading...</div>
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">YouTube Extension Test</h1>
      <div className="border rounded-lg p-4">
        <EditorContent editor={editor} />
      </div>
    </div>
  )
}

export default YouTubeTest