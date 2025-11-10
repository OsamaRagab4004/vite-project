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

export const summaryCommandItems: CommandItem[] = [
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
    title: 'Paragraph',
    description: 'Start writing with plain text',
    icon: '¶',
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
]