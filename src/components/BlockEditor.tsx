import React, { useState, useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Image from '@tiptap/extension-image'
import Placeholder from '@tiptap/extension-placeholder'
import { SlashCommand } from './extensions/SlashCommand'
import { Youtube } from './extensions/Youtube'
import { MCQQuizExtension } from './extensions/MCQQuizExtension'
import { MindmapExtension } from './extensions/MindmapExtension'
import { AudioRecorderExtension } from './extensions/AudioRecorderExtension'
import { AudioClipExtension } from './extensions/AudioClipExtension'
import TextSelectionBubble from './extensions/TextSelectionBubble'
import Link from '@tiptap/extension-link'
import { TextStyle } from '@tiptap/extension-text-style'

interface Heading {
  level: number
  text: string
  id: string
}

const BlockEditor: React.FC = () => {
  const [headings, setHeadings] = useState<Heading[]>([])

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image.configure({
        inline: false,
        allowBase64: true,
      }),
      Placeholder.configure({
        placeholder: ({ node }) => {
          if (node.type.name === 'heading') {
            return 'What\'s the title?'
          }
          return 'Type \'/\' for commands...'
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline cursor-pointer',
        },
      }),
      TextStyle,
      SlashCommand,
      Youtube,
      MCQQuizExtension,
      MindmapExtension,
      AudioRecorderExtension,
      AudioClipExtension,
    ],
    content: `
      
    `,
    editorProps: {
      attributes: {
        class: 'prose max-w-none focus:outline-none',
        style: 'text-align: left;',
      },
    },
    onUpdate: ({ editor }) => {
      updateHeadings(editor)
    },
  })

  const updateHeadings = (editor: any) => {
    const headingsArray: Heading[] = []
    const proseMirrorDiv = editor.view.dom as HTMLElement
    
    // First, collect all headings
    const headingNodes: Array<{ node: any; pos: number; text: string }> = []
    editor.state.doc.descendants((node: any, pos: number) => {
      if (node.type.name === 'heading') {
        headingNodes.push({
          node,
          pos,
          text: node.textContent.trim()
        })
      }
    })
    
    // Then assign IDs to DOM elements
    requestAnimationFrame(() => {
      const headingElements = proseMirrorDiv.querySelectorAll('h1, h2, h3')
      
      headingNodes.forEach((heading, index) => {
        const id = `heading-${index}-${heading.text.substring(0, 20).replace(/\s+/g, '-').toLowerCase()}`
        
        headingsArray.push({
          level: heading.node.attrs.level,
          text: heading.text,
          id,
        })
        
        // Find and assign ID to the corresponding DOM element
        if (headingElements[index]) {
          const htmlEl = headingElements[index] as HTMLElement
          htmlEl.id = id
          htmlEl.setAttribute('data-heading-index', index.toString())
        }
      })
      
      setHeadings(headingsArray)
    })
  }

  useEffect(() => {
    if (editor) {
      updateHeadings(editor)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editor])

  const scrollToHeading = (id: string) => {
    // Wait a brief moment to ensure DOM is updated
    setTimeout(() => {
      let element = document.getElementById(id)
      
      // If not found by ID, try finding by data attribute
      if (!element && editor) {
        const heading = headings.find(h => h.id === id)
        if (heading) {
          const proseMirrorDiv = editor.view.dom as HTMLElement
          const allHeadings = Array.from(proseMirrorDiv.querySelectorAll('h1, h2, h3'))
          element = allHeadings.find(el => 
            el.textContent?.trim() === heading.text.trim()
          ) as HTMLElement
        }
      }
      
      if (element) {
        // Ensure smooth scrolling
        element.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center',
          inline: 'nearest'
        })
        
        // Add a highlight effect
        element.style.transition = 'background-color 0.3s ease'
        element.style.backgroundColor = 'rgba(59, 130, 246, 0.1)'
        setTimeout(() => {
          element.style.backgroundColor = 'transparent'
        }, 1000)
      }
    }, 100)
  }

  return (
    <div className="bg-gray-50 overflow-hidden" style={{ height: '100vh', width: '100%', margin: 0, borderRadius: 0 }}>
      <div className="h-full max-w-none mx-auto p-4">
        <div className="flex gap-4 h-full" style={{ maxWidth: 'none', margin: 0 }}>
          {/* Main Editor */}
          <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col" style={{ marginTop: '4px' }}>
            
            <div className="flex-1 overflow-y-auto px-6 py-4 editor-scrollable" style={{ 
              scrollbarWidth: 'none', 
              msOverflowStyle: 'none'
            }}>
              <style>{`
                .editor-scrollable::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              <EditorContent 
                editor={editor} 
                className="min-h-full focus-within:outline-none"
              />
              {editor && <TextSelectionBubble editor={editor} />}
            </div>
          </div>

          {/* Table of Contents Sidebar */}
          <div className="w-72 flex-shrink-0">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col" style={{ 
              marginTop: '4px', 
              height: 'calc(100vh - 120px)' 
            }}>
              {/* Header */}
              <div className="px-4 py-3 border-b border-gray-100 bg-gray-50 flex-shrink-0">
                <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
                  Table of Contents
                </h3>
              </div>
              
              {/* Content */}
              <div className="px-3 py-4 flex-1 overflow-y-auto toc-scrollable" style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}>
                <style>{`
                  .toc-scrollable::-webkit-scrollbar {
                    display: none;
                  }
                `}</style>
                {headings.length > 0 ? (
                  <nav className="space-y-1">
                    {headings.map((heading, index) => {
                      const getHeadingStyles = (level: number) => {
                        const baseStyles = "block w-full text-left rounded-md transition-all duration-200 relative group";
                        
                        switch (level) {
                          case 1:
                            return `${baseStyles} py-2.5 px-3 text-base font-semibold text-gray-900 hover:bg-blue-50 hover:text-blue-700 border-l-3 border-transparent hover:border-blue-500`;
                          case 2:
                            return `${baseStyles} py-2 px-3 ml-4 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 border-l-2 border-gray-200 hover:border-gray-400`;
                          case 3:
                            return `${baseStyles} py-1.5 px-3 ml-8 text-xs font-normal text-gray-600 hover:bg-gray-50 hover:text-gray-800 border-l border-gray-100 hover:border-gray-300`;
                          default:
                            return `${baseStyles} py-1.5 px-3 ml-12 text-xs font-light text-gray-500 hover:bg-gray-50 hover:text-gray-700`;
                        }
                      };

                      const getIndicatorStyles = (level: number) => {
                        switch (level) {
                          case 1:
                            return "absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-r-full opacity-0 group-hover:opacity-100 transition-opacity";
                          case 2:
                            return "absolute left-3 top-0 bottom-0 w-0.5 bg-gray-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity";
                          case 3:
                            return "absolute left-6 top-0 bottom-0 w-px bg-gray-300 opacity-0 group-hover:opacity-100 transition-opacity";
                          default:
                            return "absolute left-9 top-0 bottom-0 w-px bg-gray-200 opacity-0 group-hover:opacity-100 transition-opacity";
                        }
                      };

                      const getPrefixIcon = (level: number) => {
                        switch (level) {
                          case 1:
                            return "📖";
                          case 2:
                            return "📄";
                          case 3:
                            return "📝";
                          default:
                            return "•";
                        }
                      };

                      return (
                        <div key={`${heading.id}-${index}`} className="relative">
                          <button
                            onClick={() => scrollToHeading(heading.id)}
                            className={getHeadingStyles(heading.level)}
                          >
                            <div className={getIndicatorStyles(heading.level)}></div>
                            <div className="flex items-start gap-2">
                              <span className="text-xs opacity-70 mt-0.5 flex-shrink-0">
                                {getPrefixIcon(heading.level)}
                              </span>
                              <span className="flex-1 text-left leading-relaxed">
                                {heading.text || 'Untitled'}
                              </span>
                            </div>
                          </button>
                          
                          {/* Connector lines for hierarchy */}
                          {heading.level > 1 && (
                            <div 
                              className="absolute top-0 border-l border-gray-200" 
                              style={{
                                left: `${(heading.level - 2) * 16 + 12}px`,
                                height: '100%',
                                width: '1px'
                              }}
                            ></div>
                          )}
                        </div>
                      );
                    })}
                  </nav>
                ) : (
                  <div className="text-center py-8">
                    <div className="text-gray-300 text-3xl mb-2">📝</div>
                    <p className="text-sm text-gray-500 font-medium">No headings yet</p>
                    <p className="text-xs text-gray-400 mt-1">Add some headings to see the structure</p>
                  </div>
                )}
              </div>
              
              
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BlockEditor