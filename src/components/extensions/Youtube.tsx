import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { NodeViewWrapper } from '@tiptap/react'
import { useState, useRef, useEffect } from 'react'

interface YoutubeOptions {
  inline: boolean
  allowFullscreen: boolean
  HTMLAttributes: Record<string, any>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    youtube: {
      setYoutubeVideo: (options: { src: string }) => ReturnType
    }
  }
}

interface Comment {
  text: string
  timestamp: string
  screenshot?: string // Base64 image data
}

const YoutubeComponent = (props: any) => {
  const [showComments, setShowComments] = useState(false)
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [currentTime, setCurrentTime] = useState('0:00:00')
  const [pendingScreenshot, setPendingScreenshot] = useState<string | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const playerRef = useRef<any>(null)

  const { node } = props
  const { src } = node.attrs

  // Extract video ID from YouTube URL
  const getYoutubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
    const match = url.match(regExp)
    return match && match[2].length === 11 ? match[2] : null
  }

  const videoId = getYoutubeId(src)
  const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}` : ''
  
  // Calculate iframe src based on current state
  const getIframeSrc = () => {
    if (!embedUrl) return ''
    if (showComments) {
      return `${embedUrl}?enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`
    }
    return embedUrl
  }

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const mins = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `0:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const parseTimeToSeconds = (timeString: string) => {
    const parts = timeString.split(':').map(Number)
    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2]
    }
    return parts[0] * 60 + parts[1] // fallback for mm:ss format
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([...comments, { text: newComment, timestamp: currentTime }])
      setNewComment('')
    }
  }

  const handleDeleteComment = (index: number) => {
    setComments(comments.filter((_, i) => i !== index))
  }

  const handleTimestampClick = (timestamp: string) => {
    const seconds = parseTimeToSeconds(timestamp)
    if (playerRef.current && playerRef.current.seekTo) {
      try {
        playerRef.current.seekTo(seconds, true)
        console.log(`Seeking to ${timestamp} (${seconds} seconds)`)
      } catch (error) {
        console.log('Error seeking to timestamp:', error)
      }
    }
  }

  // Use YouTube Thumbnail API to capture screenshot
  const takeScreenshot = async (): Promise<string | null> => {
    try {
      const videoId = getYoutubeId(src)
      if (!videoId) return null

      // YouTube provides different thumbnail qualities
      // Try maxresdefault first (1920x1080), then fall back to hqdefault (480x360)
      const thumbnailUrls = [
        `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
        `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
      ]

      for (const url of thumbnailUrls) {
        try {
          const response = await fetch(url)
          if (response.ok) {
            const blob = await response.blob()
            return await new Promise<string>((resolve, reject) => {
              const reader = new FileReader()
              reader.onloadend = () => {
                resolve(reader.result as string)
              }
              reader.onerror = reject
              reader.readAsDataURL(blob)
            })
          }
        } catch (err) {
          console.log(`Failed to fetch thumbnail from ${url}:`, err)
        }
      }
      
      return null
    } catch (error) {
      console.log('Screenshot capture failed:', error)
      return null
    }
  }

  const handleScreenshot = async () => {
    setIsCapturing(true)
    try {
      const screenshot = await takeScreenshot()
      if (screenshot) {
        setPendingScreenshot(screenshot)
        // Don't clear the text - let user add text to the screenshot
      }
    } catch (error) {
      console.log('Failed to capture screenshot:', error)
    } finally {
      setIsCapturing(false)
    }
  }

  const handleAddCommentWithScreenshot = () => {
    if (pendingScreenshot) {
      const comment: Comment = {
        text: newComment.trim() || '', // Allow empty text with screenshot
        timestamp: currentTime,
        screenshot: pendingScreenshot
      }
      setComments([...comments, comment])
      setNewComment('')
      setPendingScreenshot(null) // Clear pending screenshot
    }
  }

  const handleCancelScreenshot = () => {
    setPendingScreenshot(null)
  }

  // YouTube API integration for real-time tracking
  useEffect(() => {
    if (!showComments) {
      // Clean up existing player when comments are hidden
      if (playerRef.current) {
        try {
          if ((playerRef.current as any).updateInterval) {
            clearInterval((playerRef.current as any).updateInterval)
          }
          if (playerRef.current.destroy) {
            playerRef.current.destroy()
          }
        } catch (e) {
          console.log('Error cleaning up player:', e)
        }
        playerRef.current = null
      }
      return
    }

    let player: any = null
    let timeoutId: NodeJS.Timeout

    // Load YouTube IFrame API
    const loadYouTubeAPI = () => {
      return new Promise<void>((resolve) => {
        if ((window as any).YT && (window as any).YT.Player) {
          resolve()
          return
        }

        const tag = document.createElement('script')
        tag.src = 'https://www.youtube.com/iframe_api'
        const firstScriptTag = document.getElementsByTagName('script')[0]
        firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag)

        ;(window as any).onYouTubeIframeAPIReady = () => {
          resolve()
        }
      })
    }

    const initializePlayer = async () => {
      await loadYouTubeAPI()
      
      const videoId = getYoutubeId(src)
      if (!videoId || !iframeRef.current) return

      // Wait for iframe to be ready after key change forces re-render
      timeoutId = setTimeout(() => {
        // Create a unique ID for the iframe
        const iframeId = `youtube-player-${Date.now()}`
        iframeRef.current!.id = iframeId

        try {
          player = new (window as any).YT.Player(iframeId, {
            videoId: videoId,
            playerVars: {
              enablejsapi: 1,
              origin: window.location.origin
            },
            events: {
              onReady: () => {
                console.log('YouTube player ready')
                // Store player reference for seeking
                playerRef.current = player
                
                // Start polling for current time
                const updateInterval = setInterval(() => {
                  if (player && player.getCurrentTime) {
                    try {
                      const currentSeconds = player.getCurrentTime()
                      setCurrentTime(formatTime(currentSeconds))
                    } catch (e) {
                      console.log('Error getting current time:', e)
                    }
                  }
                }, 1000)

                // Store interval for cleanup
                ;(player as any).updateInterval = updateInterval
              },
              onError: (error: any) => {
                console.log('YouTube player error:', error)
              }
            }
          })
        } catch (error) {
          console.log('Error initializing YouTube player:', error)
        }
      }, 1000) // Wait longer for iframe to be ready after re-render
    }

    initializePlayer()

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId)
      }
      if (player && (player as any).updateInterval) {
        clearInterval((player as any).updateInterval)
      }
      if (player && player.destroy) {
        try {
          player.destroy()
        } catch (e) {
          console.log('Error destroying player:', e)
        }
      }
      // Clear player reference
      playerRef.current = null
    }
  }, [showComments, src])

  return (
    <NodeViewWrapper className="youtube-wrapper" style={{ userSelect: 'none', WebkitUserSelect: 'none', MozUserSelect: 'none', msUserSelect: 'none' }}>
      <div className="youtube-container" style={{ margin: '1.5rem 0' }}>
        {embedUrl ? (
          <div style={{ position: 'relative' }}>
            <div style={{ 
              position: 'relative', 
              paddingBottom: '56.25%', 
              height: 0, 
              overflow: 'hidden',
              borderRadius: '8px',
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
            }}>
              <iframe
                key={`youtube-${showComments ? 'api' : 'basic'}-${videoId}`}
                ref={iframeRef}
                src={getIframeSrc()}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 'none',
                  borderRadius: '8px'
                }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            
            {/* Comments Button */}
            <button
              onClick={() => setShowComments(!showComments)}
              style={{
                marginTop: '0.75rem',
                padding: '0.5rem 1rem',
                backgroundColor: 'white',
                color: '#374151',
                border: '1px solid #e5e7eb',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                transition: 'all 0.2s',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f9fafb'
                e.currentTarget.style.borderColor = '#d1d5db'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white'
                e.currentTarget.style.borderColor = '#e5e7eb'
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 5.5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v5c0 1.1-.9 2-2 2H8l-3 2.5v-2.5H4c-1.1 0-2-.9-2-2v-5z"/>
              </svg>
              {showComments ? 'Hide Comments' : 'Show Comments'} ({comments.length})
            </button>

            {/* Comments Sidebar */}
            {showComments && (
              <div
                style={{
                  position: 'fixed',
                  top: 0,
                  right: 0,
                  width: 'min(500px, calc(100vw - 900px))',
                  minWidth: '300px',
                  maxWidth: '500px',
                  height: '100vh',
                  backgroundColor: 'white',
                  borderLeft: '1px solid #e5e7eb',
                  boxShadow: '-2px 0 8px rgba(0, 0, 0, 0.05)',
                  zIndex: 1000,
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none'
                }}
              >
                {/* Header */}
                <div
                  style={{
                    padding: '1.5rem',
                    borderBottom: '1px solid #e5e7eb',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexShrink: 0
                  }}
                >
                  <div>
                    <h3 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#111827',
                      margin: 0,
                      marginBottom: '0.25rem'
                    }}>
                      Video Comments
                    </h3>
                    <p style={{
                      fontSize: '0.75rem',
                      color: '#6b7280',
                      margin: 0
                    }}>
                      {comments.length} comment{comments.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowComments(false)}
                    style={{
                      background: 'none',
                      border: 'none',
                      fontSize: '1.5rem',
                      cursor: 'pointer',
                      color: '#9ca3af',
                      padding: '0',
                      lineHeight: 1,
                      transition: 'color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#6b7280'}
                    onMouseLeave={(e) => e.currentTarget.style.color = '#9ca3af'}
                  >
                    ×
                  </button>
                </div>

                {/* Add Comment Section */}
                <div style={{
                  padding: '1.5rem',
                  borderBottom: '1px solid #f3f4f6',
                  flexShrink: 0
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.75rem'
                  }}>
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" style={{ color: '#6b7280' }}>
                      <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0zm0 12a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm1-3H7V4h2v5z"/>
                    </svg>
                    <span style={{
                      fontSize: '0.75rem',
                      color: '#6b7280',
                      fontWeight: '500'
                    }}>
                      Current time: {currentTime}
                    </span>
                  </div>
                  {/* Screenshot Preview */}
                  {pendingScreenshot && (
                    <div style={{
                      marginBottom: '1rem',
                      padding: '1rem',
                      border: '2px solid #059669',
                      borderRadius: '8px',
                      backgroundColor: '#f0fdf4'
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '0.5rem'
                      }}>
                        <span style={{
                          fontSize: '0.875rem',
                          fontWeight: '600',
                          color: '#059669'
                        }}>
                          📸 Screenshot captured at {currentTime}
                        </span>
                        <button
                          onClick={handleCancelScreenshot}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#6b7280',
                            cursor: 'pointer',
                            fontSize: '1.25rem'
                          }}
                          title="Cancel screenshot"
                        >
                          ×
                        </button>
                      </div>
                      <img
                        src={pendingScreenshot}
                        alt={`Screenshot at ${currentTime}`}
                        style={{
                          width: '100%',
                          maxHeight: '150px',
                          objectFit: 'cover',
                          borderRadius: '4px',
                          border: '1px solid #d1d5db'
                        }}
                      />
                    </div>
                  )}

                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={pendingScreenshot ? "Add a description for your screenshot..." : "Add a comment at current timestamp..."}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: `1px solid ${pendingScreenshot ? '#059669' : '#e5e7eb'}`,
                      borderRadius: '8px',
                      fontSize: '0.875rem',
                      resize: 'vertical',
                      minHeight: '80px',
                      fontFamily: 'inherit',
                      outline: 'none',
                      backgroundColor: pendingScreenshot ? '#f0fdf4' : '#fafafa',
                      transition: 'all 0.2s',
                      userSelect: 'text',
                      WebkitUserSelect: 'text',
                      MozUserSelect: 'text',
                      msUserSelect: 'text'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = pendingScreenshot ? '#047857' : '#9ca3af'
                      e.target.style.backgroundColor = 'white'
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = pendingScreenshot ? '#059669' : '#e5e7eb'
                      e.target.style.backgroundColor = pendingScreenshot ? '#f0fdf4' : '#fafafa'
                    }}
                  />
                  <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                    {pendingScreenshot ? (
                      // Screenshot mode buttons
                      <>
                        <button
                          onClick={handleAddCommentWithScreenshot}
                          style={{
                            flex: 1,
                            padding: '0.625rem 1rem',
                            backgroundColor: '#059669',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#047857'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#059669'
                          }}
                        >
                          📸 Add Screenshot Comment
                        </button>
                        <button
                          onClick={handleCancelScreenshot}
                          style={{
                            padding: '0.625rem',
                            backgroundColor: '#ef4444',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            fontSize: '0.875rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = '#dc2626'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#ef4444'
                          }}
                          title="Cancel screenshot"
                        >
                          ✕
                        </button>
                      </>
                    ) : (
                      // Normal mode buttons
                      <>
                        <button
                          onClick={handleAddComment}
                          disabled={!newComment.trim()}
                          style={{
                            flex: 1,
                            padding: '0.625rem 1rem',
                            backgroundColor: newComment.trim() ? '#111827' : '#f3f4f6',
                            color: newComment.trim() ? 'white' : '#9ca3af',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: newComment.trim() ? 'pointer' : 'not-allowed',
                            fontSize: '0.875rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => {
                            if (newComment.trim()) {
                              e.currentTarget.style.backgroundColor = '#1f2937'
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (newComment.trim()) {
                              e.currentTarget.style.backgroundColor = '#111827'
                            }
                          }}
                        >
                          Add Comment
                        </button>
                        <button
                          onClick={handleScreenshot}
                          disabled={isCapturing}
                          style={{
                            padding: '0.625rem',
                            backgroundColor: isCapturing ? '#9ca3af' : '#059669',
                            color: 'white',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: isCapturing ? 'not-allowed' : 'pointer',
                            fontSize: '0.875rem',
                            fontWeight: '500',
                            transition: 'background-color 0.2s',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem'
                          }}
                          onMouseEnter={(e) => {
                            if (!isCapturing) {
                              e.currentTarget.style.backgroundColor = '#047857'
                            }
                          }}
                          onMouseLeave={(e) => {
                            if (!isCapturing) {
                              e.currentTarget.style.backgroundColor = '#059669'
                            }
                          }}
                          title={isCapturing ? "Capturing screenshot..." : "Take screenshot at current time"}
                        >
                          {isCapturing ? (
                            <span>⏳</span>
                          ) : (
                            <>
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                                <circle cx="12" cy="13" r="4"/>
                              </svg>
                              📸
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </div>

                {/* Comments List */}
                <div style={{
                  flex: 1,
                  overflowY: 'auto',
                  padding: '1.5rem',
                  userSelect: 'none',
                  WebkitUserSelect: 'none',
                  MozUserSelect: 'none',
                  msUserSelect: 'none'
                }}>
                  {comments.length === 0 ? (
                    <div style={{
                      textAlign: 'center',
                      padding: '3rem 1rem',
                      color: '#9ca3af'
                    }}>
                      <svg width="48" height="48" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" style={{ margin: '0 auto 1rem', opacity: 0.5 }}>
                        <path d="M2 5.5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v5c0 1.1-.9 2-2 2H8l-3 2.5v-2.5H4c-1.1 0-2-.9-2-2v-5z"/>
                      </svg>
                      <p style={{
                        fontSize: '0.875rem',
                        fontStyle: 'italic',
                        margin: 0
                      }}>
                        No comments yet. Add your first comment!
                      </p>
                    </div>
                  ) : (
                    <div style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem'
                    }}>
                      {comments.map((comment, index) => (
                        <div
                          key={index}
                          style={{
                            padding: '1rem',
                            backgroundColor: '#fafafa',
                            borderRadius: '8px',
                            border: '1px solid #f3f4f6',
                            position: 'relative',
                            transition: 'all 0.2s',
                            userSelect: 'none',
                            WebkitUserSelect: 'none',
                            MozUserSelect: 'none',
                            msUserSelect: 'none'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = 'white'
                            e.currentTarget.style.borderColor = '#e5e7eb'
                            e.currentTarget.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.05)'
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = '#fafafa'
                            e.currentTarget.style.borderColor = '#f3f4f6'
                            e.currentTarget.style.boxShadow = 'none'
                          }}
                        >
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginBottom: '0.5rem'
                          }}>
                            <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor" style={{ color: '#6b7280' }}>
                              <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71V3.5z"/>
                              <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0z"/>
                            </svg>
                            <button
                              onClick={() => handleTimestampClick(comment.timestamp)}
                              style={{
                                fontSize: '0.75rem',
                                fontWeight: '600',
                                color: '#2563eb',
                                fontFamily: 'monospace',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                padding: '0.125rem 0.25rem',
                                borderRadius: '4px',
                                transition: 'all 0.2s',
                                textDecoration: 'underline',
                                textDecorationStyle: 'dotted'
                              }}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = '#eff6ff'
                                e.currentTarget.style.color = '#1d4ed8'
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = 'transparent'
                                e.currentTarget.style.color = '#2563eb'
                              }}
                              title={`Jump to ${comment.timestamp}`}
                            >
                              {comment.timestamp}
                            </button>
                          </div>
                          
                          {/* Screenshot */}
                          {comment.screenshot && (
                            <div style={{ marginBottom: '0.75rem' }}>
                              <img
                                src={comment.screenshot}
                                alt={`Screenshot at ${comment.timestamp}`}
                                style={{
                                  width: '100%',
                                  maxWidth: '300px',
                                  height: 'auto',
                                  borderRadius: '6px',
                                  border: '1px solid #e5e7eb',
                                  boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
                                }}
                              />
                            </div>
                          )}
                          
                          {/* Comment Text */}
                          {comment.text && (
                            <p style={{
                              margin: 0,
                              fontSize: '0.875rem',
                              color: '#374151',
                              lineHeight: '1.6',
                              paddingRight: '2rem',
                              wordBreak: 'break-word'
                            }}>
                              {comment.text}
                            </p>
                          )}
                          
                          {/* Screenshot only comment indicator */}
                          {!comment.text && comment.screenshot && (
                            <p style={{
                              margin: 0,
                              fontSize: '0.75rem',
                              color: '#9ca3af',
                              fontStyle: 'italic',
                              paddingRight: '2rem'
                            }}>
                              Screenshot taken at {comment.timestamp}
                            </p>
                          )}
                          <button
                            onClick={() => handleDeleteComment(index)}
                            style={{
                              position: 'absolute',
                              top: '0.75rem',
                              right: '0.75rem',
                              background: 'none',
                              border: 'none',
                              color: '#d1d5db',
                              cursor: 'pointer',
                              padding: '0.25rem',
                              fontSize: '1.125rem',
                              lineHeight: 1,
                              transition: 'color 0.2s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#ef4444'}
                            onMouseLeave={(e) => e.currentTarget.style.color = '#d1d5db'}
                            title="Delete comment"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{
            padding: '2rem',
            backgroundColor: '#fef2f2',
            border: '1px solid #fecaca',
            borderRadius: '8px',
            textAlign: 'center',
            color: '#991b1b'
          }}>
            Invalid YouTube URL
          </div>
        )}
      </div>
    </NodeViewWrapper>
  )
}

export const Youtube = Node.create<YoutubeOptions>({
  name: 'youtube',

  group: 'block',

  atom: true,

  addOptions() {
    return {
      inline: false,
      allowFullscreen: true,
      HTMLAttributes: {},
    }
  },

  addAttributes() {
    return {
      src: {
        default: null,
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'div[data-youtube-video]',
        getAttrs: (element) => {
          return {
            src: element.getAttribute('src'),
          }
        },
      },
    ]
  },

  renderHTML({ HTMLAttributes, node }) {
    return ['div', mergeAttributes(HTMLAttributes, { 'data-youtube-video': '', src: node.attrs.src })]
  },

  addCommands() {
    return {
      setYoutubeVideo:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          })
        },
    }
  },

  addNodeView() {
    return ReactNodeViewRenderer(YoutubeComponent)
  },
})
