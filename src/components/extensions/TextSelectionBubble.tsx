import React, { useEffect, useState } from 'react'
import { Editor } from '@tiptap/react'

interface TextSelectionBubbleProps {
  editor: Editor
}

const TextSelectionBubble: React.FC<TextSelectionBubbleProps> = ({ editor }) => {
  const [isVisible, setIsVisible] = useState(false)
  const [position, setPosition] = useState({ top: 0, left: 0 })

  useEffect(() => {
    if (!editor) return

    const updateBubbleMenu = () => {
      const { state } = editor
      const { from, to } = state.selection

      // Check if there's a text selection
      if (from !== to) {
        setIsVisible(true)
        
        // Get the selection position
        const view = editor.view
        const startPos = view.coordsAtPos(from)
        const endPos = view.coordsAtPos(to)
        
        // Calculate bubble position
        const left = (startPos.left + endPos.left) / 2
        const top = startPos.top - 10
        
        setPosition({ top, left })
      } else {
        setIsVisible(false)
      }
    }

    editor.on('selectionUpdate', updateBubbleMenu)
    editor.on('transaction', updateBubbleMenu)

    return () => {
      editor.off('selectionUpdate', updateBubbleMenu)
      editor.off('transaction', updateBubbleMenu)
    }
  }, [editor])

  if (!editor || !isVisible) {
    return null
  }

  return (
    <div 
      style={{
        position: 'fixed',
        top: position.top - 60,
        left: position.left - 100,
        transform: 'translateX(-50%)',
        zIndex: 1000,
        pointerEvents: 'auto'
      }}
      className="bubble-menu"
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 12px',
        backgroundColor: 'white',
        border: '1px solid #e5e7eb',
        borderRadius: '8px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        fontSize: '14px',
        fontWeight: '500'
      }}>
        {/* MCQ Quiz Button */}
        <button
          onClick={() => {
            // Get selected text and add MCQ Quiz right after the selection
            const { from, to } = editor.state.selection
            const selectedText = editor.state.doc.textBetween(from, to)
            
            editor
              .chain()
              .focus()
              .setTextSelection({ from: to, to: to }) // Position cursor at end of selection
              .insertContent('\n\n') // Add some spacing
              .insertContent({
                type: 'mcqQuiz',
                attrs: {
                  selectedText: selectedText
                }
              })
              .run()
          }}
          style={{
            padding: '8px 12px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: '#10b981',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            height: '36px',
            transition: 'all 0.2s ease',
            fontSize: '13px',
            fontWeight: '500'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#059669'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#10b981'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
          title="Convert to MCQ Quiz"
        >
          <span style={{ fontSize: '16px' }}>?</span>
          MCQ Quiz
        </button>

        {/* Divider */}
        <div style={{
          width: '1px',
          height: '24px',
          backgroundColor: '#e5e7eb'
        }} />

        {/* Mindmap Button */}
        <button
          onClick={() => {
            // Get selected text and add Mindmap right after the selection
            const { from, to } = editor.state.selection
            const selectedText = editor.state.doc.textBetween(from, to)
            
            editor
              .chain()
              .focus()
              .setTextSelection({ from: to, to: to }) // Position cursor at end of selection
              .insertContent('\n\n') // Add some spacing
              .insertContent({
                type: 'mindmap',
                attrs: {
                  selectedText: selectedText
                }
              })
              .run()
          }}
          style={{
            padding: '8px 12px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: '#8b5cf6',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            height: '36px',
            transition: 'all 0.2s ease',
            fontSize: '13px',
            fontWeight: '500'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#7c3aed'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#8b5cf6'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
          title="Create Mindmap from Selection"
        >
          <span style={{ fontSize: '16px' }}>🧠</span>
          Mindmap
        </button>

        {/* Divider */}
        <div style={{
          width: '1px',
          height: '24px',
          backgroundColor: '#e5e7eb'
        }} />

        {/* Audio Clip Button */}
        <button
          onClick={() => {
            // Get selected text and add Audio Clip right after the selection
            const { from, to } = editor.state.selection
            const selectedText = editor.state.doc.textBetween(from, to)
            
            editor
              .chain()
              .focus()
              .setTextSelection({ from: to, to: to }) // Position cursor at end of selection
              .insertContent('\n\n') // Add some spacing
              .insertContent({
                type: 'audioClip',
                attrs: {
                  selectedText: selectedText
                }
              })
              .run()
          }}
          style={{
            padding: '8px 12px',
            border: 'none',
            borderRadius: '6px',
            backgroundColor: '#06b6d4',
            color: 'white',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            height: '36px',
            transition: 'all 0.2s ease',
            fontSize: '13px',
            fontWeight: '500'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#0891b2'
            e.currentTarget.style.transform = 'translateY(-1px)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#06b6d4'
            e.currentTarget.style.transform = 'translateY(0)'
          }}
          title="Add Audio Player for Selection"
        >
          <span style={{ fontSize: '16px' }}>🔊</span>
          Audio
        </button>
      </div>
    </div>
  )
}

export default TextSelectionBubble