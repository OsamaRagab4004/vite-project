import { useState, useEffect, useImperativeHandle, forwardRef } from 'react'
import { CommandItem } from './CommandItems'

export interface CommandListRef {
  onKeyDown: (event: KeyboardEvent) => boolean
}

interface CommandListProps {
  items: CommandItem[]
  command: (item: CommandItem) => void
}

const CommandList = forwardRef<CommandListRef, CommandListProps>(
  ({ items, command }, ref) => {
    const [selectedIndex, setSelectedIndex] = useState(0)

    const selectItem = (index: number) => {
      const item = items[index]
      if (item) {
        command(item)
      }
    }

    const upHandler = () => {
      setSelectedIndex((selectedIndex + items.length - 1) % items.length)
    }

    const downHandler = () => {
      setSelectedIndex((selectedIndex + 1) % items.length)
    }

    const enterHandler = () => {
      selectItem(selectedIndex)
    }

    useEffect(() => setSelectedIndex(0), [items])

    useImperativeHandle(ref, () => ({
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === 'ArrowUp') {
          upHandler()
          return true
        }

        if (event.key === 'ArrowDown') {
          downHandler()
          return true
        }

        if (event.key === 'Enter') {
          enterHandler()
          return true
        }

        return false
      },
    }))

    // Group items by category
    const groupedItems = items.reduce((acc, item, index) => {
      if (!acc[item.group]) {
        acc[item.group] = []
      }
      acc[item.group].push({ item, originalIndex: index })
      return acc
    }, {} as Record<string, Array<{ item: CommandItem; originalIndex: number }>>)

    const groupOrder = ['Suggested', 'Basic Blocks', 'Media', 'Interactive', 'Advanced']

    return (
      <div 
        style={{ 
          width: '320px',
          backgroundColor: '#1f2937',
          border: '1px solid #374151',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.05)',
          animation: 'slideUpEnhanced 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Menu Groups */}
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          {groupOrder.map((groupName, groupIndex) => {
            const groupItems = groupedItems[groupName]
            if (!groupItems) return null

            return (
              <div key={groupName}>
                {/* Group Header */}
                <div style={{ 
                  padding: '12px 16px 8px 16px',
                  borderBottom: groupIndex === 0 ? 'none' : '1px solid #374151'
                }}>
                  <div style={{ 
                    fontSize: '12px', 
                    fontWeight: '500',
                    color: '#9ca3af',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}>
                    {groupName}
                  </div>
                </div>

                {/* Group Items */}
                <div style={{ paddingBottom: '8px' }}>
                  {groupItems.map(({ item, originalIndex }) => (
                    <div
                      key={originalIndex}
                      style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'flex-start',
                        width: '100%',
                        padding: '10px 16px',
                        cursor: 'pointer',
                        backgroundColor: originalIndex === selectedIndex ? '#374151' : 'transparent',
                        borderLeft: originalIndex === selectedIndex ? '3px solid #3b82f6' : '3px solid transparent',
                        transition: 'all 0.15s ease'
                      }}
                      onClick={() => selectItem(originalIndex)}
                      onMouseEnter={(e) => {
                        if (originalIndex !== selectedIndex) {
                          e.currentTarget.style.backgroundColor = '#334155';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (originalIndex !== selectedIndex) {
                          e.currentTarget.style.backgroundColor = 'transparent';
                        }
                      }}
                    >
                      {/* Icon */}
                      <div style={{ 
                        width: '16px', 
                        height: '16px', 
                        marginRight: '12px', 
                        marginTop: '2px',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        {item.iconType === 'svg' ? (
                          <div 
                            style={{ 
                              width: '16px', 
                              height: '16px', 
                              color: originalIndex === selectedIndex ? '#3b82f6' : '#9ca3af'
                            }}
                            dangerouslySetInnerHTML={{ __html: item.icon }}
                          />
                        ) : item.iconType === 'text' ? (
                          <span style={{ 
                            fontSize: '11px', 
                            fontFamily: 'monospace', 
                            fontWeight: '600', 
                            color: originalIndex === selectedIndex ? '#3b82f6' : '#9ca3af'
                          }}>
                            {item.icon}
                          </span>
                        ) : (
                          <span style={{ 
                            fontSize: '14px', 
                            color: originalIndex === selectedIndex ? '#3b82f6' : '#9ca3af' 
                          }}>
                            {item.icon}
                          </span>
                        )}
                      </div>
                      
                      {/* Text Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        {/* Title */}
                        <div style={{ 
                          fontSize: '14px', 
                          fontWeight: '500', 
                          color: '#f9fafb',
                          lineHeight: '1.3',
                          marginBottom: '2px'
                        }}>
                          {item.title}
                        </div>
                        
                        {/* Description */}
                        <div style={{ 
                          fontSize: '12px', 
                          color: '#9ca3af',
                          lineHeight: '1.4',
                          opacity: '0.8'
                        }}>
                          {item.description}
                        </div>
                      </div>

                      {/* Badges and Shortcuts */}
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: '6px', 
                        marginLeft: '12px',
                        marginTop: '2px'
                      }}>
                        {item.badge && (
                          <span style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '2px 6px',
                            fontSize: '10px',
                            fontWeight: '500',
                            borderRadius: '4px',
                            backgroundColor: item.badge.type === 'new' ? '#2563eb' : '#4b5563',
                            color: item.badge.type === 'new' ? '#ffffff' : '#d1d5db'
                          }}>
                            {item.badge.text}
                          </span>
                        )}
                        
                        {item.shortcut && (
                          <kbd style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            padding: '2px 6px',
                            fontSize: '11px',
                            fontFamily: 'monospace',
                            fontWeight: '500',
                            color: '#9ca3af',
                            backgroundColor: '#374151',
                            border: '1px solid #4b5563',
                            borderRadius: '4px',
                            minWidth: '20px',
                            justifyContent: 'center'
                          }}>
                            {item.shortcut}
                          </kbd>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Group Divider */}
                {groupIndex < groupOrder.filter(name => groupedItems[name]).length - 1 && (
                  <div style={{ 
                    height: '1px', 
                    backgroundColor: '#374151', 
                    margin: '0 16px 8px 16px' 
                  }} />
                )}
              </div>
            )
          })}
        </div>

        {/* Enhanced Footer */}
        <div style={{ 
          padding: '12px 16px', 
          borderTop: '1px solid #374151',
          backgroundColor: '#111827',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ 
            fontSize: '11px', 
            color: '#6b7280',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <span>Type</span>
            <kbd style={{
              padding: '2px 4px',
              fontSize: '10px',
              fontFamily: 'monospace',
              color: '#9ca3af',
              backgroundColor: '#374151',
              border: '1px solid #4b5563',
              borderRadius: '3px'
            }}>
              /
            </kbd>
            <span>for commands</span>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ 
              fontSize: '10px', 
              color: '#6b7280',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <kbd style={{
                padding: '2px 4px',
                fontSize: '10px',
                fontFamily: 'monospace',
                color: '#9ca3af',
                backgroundColor: '#374151',
                border: '1px solid #4b5563',
                borderRadius: '3px'
              }}>
                ↵
              </kbd>
              <span>select</span>
            </div>
            <div style={{ 
              fontSize: '10px', 
              color: '#6b7280',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <kbd style={{
                padding: '2px 6px',
                fontSize: '10px',
                fontFamily: 'monospace',
                color: '#9ca3af',
                backgroundColor: '#374151',
                border: '1px solid #4b5563',
                borderRadius: '3px'
              }}>
                esc
              </kbd>
              <span>close</span>
            </div>
          </div>
        </div>
      </div>
    )
  }
)

CommandList.displayName = 'CommandList'

export default CommandList