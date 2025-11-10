import React, { useState, useEffect } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import { SummarySlashCommand } from './extensions/SummarySlashCommand'
import Link from '@tiptap/extension-link'
import { TextStyle } from '@tiptap/extension-text-style'
import '../tippy-theme.css'

interface SummaryContent {
  id: string
  title: string
  content: string
  filename?: string
  created?: string
  summary?: string
}

// Ensure unique IDs for summaries
function ensureUniqueSummaryIds(summaries: SummaryContent[]): SummaryContent[] {
  const usedIds = new Set<string>()
  return summaries.map(summary => {
    let uniqueId = summary.id
    let counter = 1
    
    while (usedIds.has(uniqueId)) {
      uniqueId = `${summary.id}_${counter}`
      counter++
    }
    
    usedIds.add(uniqueId)
    return { ...summary, id: uniqueId }
  })
}

// Sample fallback data for when API is not available
const fallbackSummariesData: SummaryContent[] = [
  {
    id: 'react-basics',
    title: 'React Basics',
    content: `<h1>React Fundamentals</h1>
<p>React is a JavaScript library for building user interfaces. It allows developers to create interactive and dynamic web applications with ease.</p>

<h2>Core Concepts</h2>
<p>React is built around several key concepts that make it powerful and flexible for modern web development.</p>

<h3>Components</h3>
<p>Components are the building blocks of React applications. They are reusable pieces of UI that can be composed together to create complex interfaces.</p>

<h3>Props</h3>
<p>Props (properties) are how data flows from parent components to child components. They are read-only and help make components reusable.</p>

<h2>Getting Started</h2>
<p>To get started with React, you can use Create React App or set up your own build process with tools like Vite.</p>`
  },
  {
    id: 'javascript-es6',
    title: 'JavaScript ES6+',
    content: `<h1>Modern JavaScript Features</h1>
<p>ES6 (ECMAScript 2015) and later versions introduced many powerful features that make JavaScript more expressive and easier to work with.</p>

<h2>Arrow Functions</h2>
<p>Arrow functions provide a more concise way to write function expressions and automatically bind the 'this' context.</p>

    <h2>Template Literals</h2>
<p>Template literals allow you to embed expressions inside string literals using backticks and \${} syntax.</p><h3>Destructuring</h3>
<p>Destructuring assignment allows you to extract values from arrays or properties from objects into distinct variables.</p>

<h2>Promises and Async/Await</h2>
<p>Modern asynchronous programming patterns that make it easier to work with asynchronous operations and avoid callback hell.</p>`
  },
  {
    id: 'css-flexbox',
    title: 'CSS Flexbox',
    content: `<h1>CSS Flexbox Layout</h1>
<p>Flexbox is a powerful CSS layout method that makes it easy to design flexible and responsive layout structures.</p>

<h2>Flex Container Properties</h2>
<p>The flex container is the parent element that has display: flex applied to it. It controls how flex items are laid out.</p>

<h3>justify-content</h3>
<p>Controls the alignment of flex items along the main axis (horizontal by default).</p>

<h3>align-items</h3>
<p>Controls the alignment of flex items along the cross axis (vertical by default).</p>

<h2>Flex Item Properties</h2>
<p>Flex items are the children of a flex container and can be controlled individually.</p>

<h3>flex-grow</h3>
<p>Defines how much a flex item should grow relative to other flex items.</p>`
  },
  {
    id: 'typescript-basics',
    title: 'TypeScript Fundamentals',
    content: `<h1>TypeScript Overview</h1>
<p>TypeScript is a superset of JavaScript that adds static type definitions. It helps catch errors early and makes code more maintainable.</p>

<h2>Basic Types</h2>
<p>TypeScript provides several basic types including string, number, boolean, array, and object types.</p>

<h3>Interfaces</h3>
<p>Interfaces define the shape of objects and provide a way to name and parameterize object types.</p>

<h3>Type Aliases</h3>
<p>Type aliases create a new name for a type, making complex types more readable and reusable.</p>

<h2>Generics</h2>
<p>Generics provide a way to create reusable components that work with multiple types while maintaining type safety.</p>`
  },
  {
    id: 'node-express',
    title: 'Node.js & Express',
    content: `<h1>Node.js and Express Framework</h1>
<p>Node.js is a JavaScript runtime built on Chrome's V8 engine. Express is a minimal web framework for Node.js applications.</p>

<h2>Setting Up Express</h2>
<p>Express provides a robust set of features for building web and mobile applications, including routing, middleware, and templating.</p>

<h3>Routing</h3>
<p>Express routing refers to how an application responds to client requests for specific endpoints.</p>

<h3>Middleware</h3>
<p>Middleware functions are functions that execute during the request-response cycle and can modify request and response objects.</p>

<h2>RESTful APIs</h2>
<p>Express makes it easy to create RESTful APIs that follow standard HTTP methods and conventions.</p>`
  }
]

const SummariesView: React.FC = () => {
  const [summariesData, setSummariesData] = useState<SummaryContent[]>(fallbackSummariesData)
  const [selectedSummary, setSelectedSummary] = useState<SummaryContent | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch summaries from API
  const fetchSummaries = async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const response = await fetch('http://localhost:5000/summaries')
      const data = await response.json()
      
      if (data.status === 'success' && data.summaries) {
        // Ensure unique IDs and proper structure
        const processedSummaries = ensureUniqueSummaryIds(data.summaries.map((summary: any) => ({
          id: summary.id || summary.filename?.replace('.json', '') || `summary-${Date.now()}`,
          title: summary.title || 'Untitled Summary',
          content: summary.content || '<h1>Empty Summary</h1><p>This summary has no content yet.</p>',
          filename: summary.filename,
          created: summary.created,
          summary: summary.summary
        })))
        
        setSummariesData(processedSummaries)
        
        // Select first summary if none selected
        if (!selectedSummary && processedSummaries.length > 0) {
          setSelectedSummary(processedSummaries[0])
        }
      } else {
        console.warn('Failed to fetch summaries, using fallback data')
        setSummariesData(fallbackSummariesData)
        if (!selectedSummary) setSelectedSummary(fallbackSummariesData[0])
      }
    } catch (error) {
      console.error('Error fetching summaries:', error)
      setError('Failed to load summaries')
      setSummariesData(fallbackSummariesData)
      if (!selectedSummary) setSelectedSummary(fallbackSummariesData[0])
    } finally {
      setIsLoading(false)
    }
  }

  // Fetch summaries on component mount
  useEffect(() => {
    fetchSummaries()
  }, [])

  // Refresh summaries when component is focused or window gains focus
  useEffect(() => {
    const handleFocus = () => {
      fetchSummaries()
    }

    window.addEventListener('focus', handleFocus)
    return () => {
      window.removeEventListener('focus', handleFocus)
    }
  }, [])

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: ({ node }) => {
          if (node.type.name === 'heading') {
            return 'Enter a heading...'
          }
          return 'Type \'/\' for commands or start writing your summary...'
        },
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline cursor-pointer',
        },
      }),
      TextStyle,
      SummarySlashCommand,
    ],
    content: selectedSummary?.content || '',
    editorProps: {
      attributes: {
        class: 'prose max-w-none focus:outline-none min-h-full px-6 py-4',
        style: 'text-align: left;',
      },
    },
    onUpdate: ({ editor }) => {
      if (selectedSummary) {
        // Update the content in local state
        const updatedContent = editor.getHTML()
        setSummariesData(prev => 
          prev.map(summary => 
            summary.id === selectedSummary.id 
              ? { ...summary, content: updatedContent }
              : summary
          )
        )
        
        // Update selected summary as well
        setSelectedSummary(prev => 
          prev ? { ...prev, content: updatedContent } : prev
        )
      }
    },
  })

  // Update editor content when selected summary changes
  useEffect(() => {
    if (editor && selectedSummary) {
      editor.commands.setContent(selectedSummary.content)
    }
  }, [editor, selectedSummary])

  // Filter summaries based on search term
  const filteredSummaries = summariesData.filter(summary =>
    summary.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="h-full w-full bg-gray-50 flex">
      {/* Left Sidebar - Topics List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">📚 Summaries</h2>
            <button
              onClick={fetchSummaries}
              disabled={isLoading}
              className={`px-2 py-1 text-xs rounded transition-colors ${
                isLoading 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-blue-100 text-blue-600 hover:bg-blue-200'
              }`}
              title="Refresh summaries"
            >
              {isLoading ? '⏳' : '🔄'}
            </button>
          </div>
          
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search summaries..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pl-9"
            />
            <span className="absolute left-3 top-2.5 text-gray-400 text-sm">🔍</span>
          </div>
        </div>

        {/* Topics List */}
        <div className="flex-1 overflow-y-auto p-4">
          {isLoading ? (
            <div className="text-center py-8">
              <div className="text-blue-500 text-2xl mb-2">⏳</div>
              <p className="text-sm text-gray-500">Loading summaries...</p>
            </div>
          ) : error ? (
            <div className="text-center py-8">
              <div className="text-red-500 text-2xl mb-2">⚠️</div>
              <p className="text-sm text-red-600">{error}</p>
              <button 
                onClick={fetchSummaries}
                className="mt-2 px-3 py-1 text-xs bg-red-100 text-red-600 rounded hover:bg-red-200"
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {filteredSummaries.map((summary) => (
              <button
                key={summary.id}
                onClick={() => setSelectedSummary(summary)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 group ${
                  selectedSummary?.id === summary.id
                    ? 'bg-blue-50 border-2 border-blue-200 shadow-sm'
                    : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100 hover:border-gray-200'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                    selectedSummary?.id === summary.id
                      ? 'bg-blue-500'
                      : 'bg-gray-300 group-hover:bg-gray-400'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-medium text-sm mb-1 ${
                      selectedSummary?.id === summary.id
                        ? 'text-blue-700'
                        : 'text-gray-700 group-hover:text-gray-900'
                    }`}>
                      {summary.title}
                    </h3>
                    <p className="text-xs text-gray-500 line-clamp-2">
                      {summary.content.replace(/<[^>]*>/g, '').substring(0, 80)}...
                    </p>
                  </div>
                </div>
              </button>
              ))}
            </div>
          )}

          {!isLoading && !error && filteredSummaries.length === 0 && (
            <div className="text-center py-8">
              <div className="text-gray-300 text-2xl mb-2">📄</div>
              <p className="text-sm text-gray-500">No summaries found</p>
            </div>
          )}
        </div>

        {/* Add New Topic Button */}
        <div className="p-4 border-t border-gray-100">
          <button
            onClick={() => {
              // Create a new summary
              const newSummary: SummaryContent = {
                id: `new-${Date.now()}`,
                title: 'New Summary',
                content: '<h1>New Summary</h1><p>Start writing your summary here...</p>'
              }
              
              // Add to local state
              const updatedSummaries = [...summariesData, newSummary]
              setSummariesData(updatedSummaries)
              setSelectedSummary(newSummary)
              
              // Refresh to get latest from server
              setTimeout(() => fetchSummaries(), 100)
            }}
            className="w-full px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <span>➕</span>
            <span>New Summary</span>
          </button>
        </div>
      </div>

      {/* Right Content Area - Editable Summary */}
      <div className="flex-1 flex flex-col">
        {selectedSummary ? (
          <>
            {/* Content Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-xl font-semibold text-gray-800">
                    {selectedSummary.title}
                  </h1>
                  <p className="text-sm text-gray-500 mt-1">
                    Type <span className="bg-gray-100 px-1.5 py-0.5 rounded text-xs font-mono">/</span> for commands or click to edit
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span>📝</span>
                  <span>Editable</span>
                </div>
              </div>
            </div>

            {/* Editor Content */}
            <div className="flex-1 bg-white overflow-y-auto">
              <div className="max-w-4xl mx-auto">
                <EditorContent
                  editor={editor}
                  className="min-h-full focus-within:outline-none"
                />
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-white">
            <div className="text-center">
              <div className="text-gray-300 text-4xl mb-4">📚</div>
              <h2 className="text-lg font-medium text-gray-600 mb-2">
                No Summary Selected
              </h2>
              <p className="text-sm text-gray-500">
                Choose a summary from the sidebar to start editing
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SummariesView