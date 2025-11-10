export interface CommandItem {
  title: string
  description: string
  icon: string
  iconType: 'svg' | 'emoji' | 'text'
  color: string
  group: string
  badge?: {
    text: string
    type: 'new' | 'beta' | 'coming-soon'
  }
  shortcut?: string
  command: ({ editor, range }: { editor: any, range: any }) => void
}

export const commandItems: CommandItem[] = [
  {
    title: 'AI Meeting Notes',
    description: 'Generate smart notes from meeting content',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M3 4.5h10M3 8h10M3 11.5h6"/>
      <circle cx="12" cy="4" r="1.5"/>
    </svg>`,
    iconType: 'svg',
    color: 'text-gray-400',
    group: 'Suggested',
    badge: {
      text: 'Beta',
      type: 'beta'
    },
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode('paragraph')
        .run()
    },
  },
  {
    title: 'AI Block',
    description: 'Generate content with AI assistance',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M8 2l2 2-2 2-2-2 2-2zM8 10l2 2-2 2-2-2 2-2zM2 8l2-2 2 2-2 2-2-2zM12 8l2-2 2 2-2 2-2-2z"/>
      <circle cx="8" cy="8" r="1"/>
    </svg>`,
    iconType: 'svg',
    color: 'text-gray-400',
    group: 'Suggested',
    badge: {
      text: 'New',
      type: 'new'
    },
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode('paragraph')
        .run()
    },
  },
  {
    title: 'Heading 1',
    description: 'Big section heading',
    icon: 'H1',
    iconType: 'text',
    color: 'text-gray-900',
    group: 'Basic Blocks',
    shortcut: '#',
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode('heading', { level: 1 })
        .run()
    },
  },
  {
    title: 'Heading 2',
    description: 'Medium section heading',
    icon: 'H2',
    iconType: 'text',
    color: 'text-gray-700',
    group: 'Basic Blocks',
    shortcut: '##',
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode('heading', { level: 2 })
        .run()
    },
  },
  {
    title: 'Heading 3',
    description: 'Small section heading',
    icon: 'H3',
    iconType: 'text',
    color: 'text-gray-600',
    group: 'Basic Blocks',
    shortcut: '###',
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode('heading', { level: 3 })
        .run()
    },
  },
  {
    title: 'Text',
    description: 'Start writing with plain text',
    icon: 'T',
    iconType: 'text',
    color: 'text-gray-600',
    group: 'Basic Blocks',
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .setNode('paragraph')
        .run()
    },
  },
  {
    title: 'Image',
    description: 'Upload an image from your computer',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="2" y="2" width="12" height="12" rx="2"/>
      <circle cx="5.5" cy="5.5" r="1"/>
      <path d="M14 10l-3-3-4 4-2-2-3 3"/>
    </svg>`,
    iconType: 'svg',
    color: 'text-blue-600',
    group: 'Media',
    command: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).run()
      
      // Create file input element
      const input = document.createElement('input')
      input.type = 'file'
      input.accept = 'image/*'
      input.onchange = (e: Event) => {
        const file = (e.target as HTMLInputElement).files?.[0]
        if (file) {
          const reader = new FileReader()
          reader.onload = (readerEvent) => {
            const url = readerEvent.target?.result as string
            editor.chain().focus().setImage({ src: url }).run()
          }
          reader.readAsDataURL(file)
        }
      }
      input.click()
    },
  },
  {
    title: 'YouTube Video',
    description: 'Embed a YouTube video with comments',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="1" y="3" width="14" height="10" rx="2"/>
      <path d="M6 6l4 2.5-4 2.5V6z" fill="currentColor" stroke="none"/>
    </svg>`,
    iconType: 'svg',
    color: 'text-red-600',
    group: 'Media',
    command: ({ editor, range }) => {
      editor.chain().focus().deleteRange(range).run()
      
      // Prompt for YouTube URL
      const url = prompt('Enter YouTube URL:')
      if (url) {
        editor.chain().focus().setYoutubeVideo({ src: url }).run()
      }
    },
  },
  {
    title: 'Code',
    description: 'Insert a code block',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M4.5 5.5L2 8l2.5 2.5M11.5 5.5L14 8l-2.5 2.5"/>
    </svg>`,
    iconType: 'svg',
    color: 'text-gray-400',
    group: 'Advanced',
    shortcut: '```',
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .toggleCodeBlock()
        .run()
    },
  },
  {
    title: 'MCQ Quiz',
    description: 'Add a multiple choice quiz',
    icon: '?',
    iconType: 'text',
    color: 'text-green-500',
    group: 'Interactive',
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .insertContent({
          type: 'mcqQuiz',
        })
        .run();
    },
  },
  {
    title: 'Audio Recorder',
    description: 'Record and embed audio notes',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="5" y="2" width="6" height="10" rx="3"/>
      <path d="M3 10v1a5 5 0 0 0 10 0v-1"/>
      <line x1="8" y1="15" x2="8" y2="12"/>
      <line x1="5" y1="15" x2="11" y2="15"/>
    </svg>`,
    iconType: 'svg',
    color: 'text-orange-600',
    group: 'Media',
    badge: {
      text: 'New',
      type: 'new'
    },
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .insertContent({
          type: 'audioRecorder',
        })
        .run();
    },
  },
  {
    title: 'Audio Clip',
    description: 'Add pre-loaded audio resource',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M9 18V5l12-2v13"/>
      <circle cx="6" cy="18" r="3"/>
      <circle cx="18" cy="16" r="3"/>
    </svg>`,
    iconType: 'svg',
    color: 'text-blue-600',
    group: 'Media',
    badge: {
      text: 'New',
      type: 'new'
    },
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .insertContent({
          type: 'audioClip',
        })
        .run();
    },
  },
  {
    title: 'Mindmap',
    description: 'Create an interactive mindmap from JSON',
    icon: `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="8" cy="8" r="2"/>
      <circle cx="3" cy="8" r="1"/>
      <circle cx="13" cy="8" r="1"/>
      <circle cx="8" cy="3" r="1"/>
      <circle cx="8" cy="13" r="1"/>
      <line x1="6" y1="8" x2="4" y2="8"/>
      <line x1="10" y1="8" x2="12" y2="8"/>
      <line x1="8" y1="6" x2="8" y2="4"/>
      <line x1="8" y1="10" x2="8" y2="12"/>
    </svg>`,
    iconType: 'svg',
    color: 'text-purple-600',
    group: 'Interactive',
    badge: {
      text: 'New',
      type: 'new'
    },
    command: ({ editor, range }) => {
      editor
        .chain()
        .focus()
        .deleteRange(range)
        .insertContent({
          type: 'mindmap',
        })
        .run();
    },
  },
]