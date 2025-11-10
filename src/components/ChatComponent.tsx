import React, { useState, useRef, useEffect } from 'react';
import { io, Socket } from 'socket.io-client';

export interface ThinkingStep {
  id: string;
  text: string;
  completed: boolean;
}

export interface ChatLink {
  name: string;
  url: string;
  type: 'article' | 'video' | 'documentation' | 'tutorial' | 'website' | 'other';
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  isTyping?: boolean;
  thinkingSteps?: ThinkingStep[];
  links?: ChatLink[];
}

// Helper function to process server responses
const processServerResponse = (text: string): { content: string; links?: ChatLink[] } => {
  // If the content already looks formatted (contains ## headers), don't process it again
  if (text.includes('## 🔍 Search Results') || text.includes('**Query:**')) {
    return { content: text };
  }
  
  try {
    // Try to parse as JSON to check if it's a search result
    const parsed = JSON.parse(text);
    
    // Check if it's a search result by looking for search_metadata
    if (parsed.search_metadata && parsed.results && parsed.summary) {
      const searchData = parsed;
      
      // Create the formatted content with summary
      let content = `## 🔍 Search Results\n\n`;
      content += `**Query:** ${searchData.search_metadata?.original_query || 'Search query'}\n\n`;
      content += `**Summary:** ${searchData.summary}\n\n`;
      content += `**Found ${searchData.results.length} relevant resources:**\n\n`;
      

      
      // Add numbered list in content with clickable titles
      content += searchData.results.map((result: any, index: number) => {
        // Add type icon
        let typeIcon = '📄';
        if (result.url?.includes('youtube.com')) typeIcon = '🎥';
        else if (result.url?.includes('docs.')) typeIcon = '📚';
        else if (result.snippet?.toLowerCase().includes('tutorial')) typeIcon = '🎓';
        else if (result.snippet?.toLowerCase().includes('course')) typeIcon = '📖';
        
        const snippet = result.snippet || '';
        const source = result.source || '';
        
        // Only include description if it's meaningful (more than 10 characters and not generic)
        const hasValidDescription = snippet.length > 10 && 
                                   !snippet.toLowerCase().includes('no description') &&
                                   !snippet.toLowerCase().includes('description not available') &&
                                   snippet.trim() !== '';
        
        // Only include source if it's meaningful (more than 5 characters and not "Unknown")
        const hasValidSource = source.length > 5 && 
                              !source.toLowerCase().includes('unknown') &&
                              !source.toLowerCase().includes('not available') &&
                              source.trim() !== '';
        
        const truncatedSnippet = hasValidDescription ? 
                               (snippet.length > 120 ? snippet.substring(0, 120) + '...' : snippet) : '';
        
        // Make title clickable with a link format that we can detect later
        const title = result.title || `Resource ${index + 1}`;
        const url = result.url || '#';
        
        // Build the result string conditionally
        let resultString = `${index + 1}. ${typeIcon} [**${title}**](${url})`;
        
        if (hasValidDescription) {
          resultString += `\n   *${truncatedSnippet}*`;
        }
        
        if (hasValidSource) {
          resultString += `\n   *Source: ${source}*`;
        }
        
        return resultString;
      }).join('\n\n');
      
      // Don't return separate links array - titles are now clickable in content
      return { content };
    }
    
    // If it's JSON but not a search result, return the original text
    return { content: text };
    
  } catch (e) {
    // If it's not valid JSON, treat as regular text
    return { content: text };
  }
};

// Helper function to render message content with basic markdown support
const renderMessageContent = (content: string) => {
  // Split content by lines to handle formatting
  const lines = content.split('\n');
  
  return lines.map((line, index) => {
    const key = `line-${index}`;
    
    // Handle headers (##)
    if (line.startsWith('## ')) {
      return (
        <div key={key} style={{ 
          fontSize: '16px', 
          fontWeight: '700', 
          marginBottom: '12px', 
          marginTop: index > 0 ? '16px' : '0',
          color: '#1e293b',
          borderBottom: '2px solid #e2e8f0',
          paddingBottom: '4px'
        }}>
          {line.substring(3)}
        </div>
      );
    }
    
    // Handle bold text (**text**)
    let processedLine = line;
    
    // Replace [**text**](url) links first (markdown links with bold text)
    processedLine = processedLine.replace(/\[\*\*(.*?)\*\*\]\((.*?)\)/g, (_, text, url) => {
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="color: #3b82f6; text-decoration: none; font-weight: 600; border-bottom: 1px solid #3b82f6; transition: all 0.2s ease;" onmouseover="this.style.backgroundColor='#eff6ff'; this.style.borderRadius='2px'; this.style.padding='1px 2px'" onmouseout="this.style.backgroundColor='transparent'; this.style.padding='0'">${text}</a>`;
    });
    
    // Replace **bold** with styled spans
    processedLine = processedLine.replace(/\*\*(.*?)\*\*/g, (_, text) => {
      return `<strong style="font-weight: 600; color: #1e293b;">${text}</strong>`;
    });
    
    // Replace *italic* with styled spans
    processedLine = processedLine.replace(/\*(.*?)\*/g, (_, text) => {
      return `<em style="font-style: italic; color: #475569;">${text}</em>`;
    });
    
    // Handle numbered lists
    if (/^\d+\.\s/.test(line)) {
      return (
        <div key={key} style={{ 
          marginBottom: '8px',
          paddingLeft: '16px',
          borderLeft: '3px solid #e2e8f0'
        }}>
          <div dangerouslySetInnerHTML={{ __html: processedLine }} />
        </div>
      );
    }
    
    // Handle indented content (starts with spaces)
    if (line.startsWith('   ') && line.trim().startsWith('*')) {
      return (
        <div key={key} style={{ 
          marginLeft: '24px',
          marginBottom: '4px',
          fontSize: '13px',
          color: '#64748b',
          fontStyle: 'italic'
        }}>
          <div dangerouslySetInnerHTML={{ __html: processedLine.substring(3) }} />
        </div>
      );
    }
    
    // Handle empty lines
    if (line.trim() === '') {
      return <div key={key} style={{ height: '8px' }} />;
    }
    
    // Handle regular lines
    return (
      <div key={key} style={{ marginBottom: '4px' }}>
        <div dangerouslySetInnerHTML={{ __html: processedLine }} />
      </div>
    );
  });
};

const ChatComponent: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  
  const [inputMessage, setInputMessage] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [currentThinkingSteps, setCurrentThinkingSteps] = useState<ThinkingStep[]>([]);
  const [isShowingThinking, setIsShowingThinking] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [showConsole, setShowConsole] = useState(false);
  const [consoleMessages, setConsoleMessages] = useState<Array<{
    id: string;
    message: string;
    level: 'info' | 'warning' | 'error' | 'debug';
    timestamp: Date;
  }>>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true); // Start as true to indicate initial loading
  const [historyError, setHistoryError] = useState<string | null>(null);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [userId] = useState(() => {
    // Get or create a persistent user ID that survives session changes
    let id = localStorage.getItem('chat_user_id');
    if (!id) {
      id = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      localStorage.setItem('chat_user_id', id);
    }
    return id;
  });
  const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const consoleEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchChatHistory = () => {
    if (socketRef.current && socketRef.current.connected) {
      console.log('[chat] Requesting chat history...');
      setIsLoadingHistory(true);
      setHistoryError(null);
      socketRef.current.emit('get_session_history');
    } else {
      console.log('[chat] Cannot fetch history - not connected');
      setHistoryError('Not connected to server');
      setIsLoadingHistory(false);
    }
  };

  const clearChatHistory = () => {
    if (socketRef.current && socketRef.current.connected) {
      console.log('[chat] Clearing chat history...');
      socketRef.current.emit('clear_session');
      setMessages([]);
      setHistoryError(null);
    }
  };

  // Auto-fetch history when component mounts or reconnects
  useEffect(() => {
    if (socketRef.current?.connected && sessionId && isInitialLoad) {
      console.log('[chat] Auto-fetching history on initial load');
      fetchChatHistory();
      setIsInitialLoad(false);
    }
  }, [sessionId, isInitialLoad]);

  // Refresh messages when window comes into focus (user returns to tab)
  useEffect(() => {
    const handleWindowFocus = () => {
      if (socketRef.current?.connected && sessionId) {
        console.log('[chat] Window focused - refreshing messages');
        fetchChatHistory();
      }
    };

    const handleVisibilityChange = () => {
      if (!document.hidden && socketRef.current?.connected && sessionId) {
        console.log('[chat] Tab became visible - refreshing messages');
        fetchChatHistory();
      }
    };

    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [sessionId]);

  // Periodic refresh to keep messages up to date (every 30 seconds when connected)
  useEffect(() => {
    if (!sessionId || !socketRef.current?.connected) return;

    const intervalId = setInterval(() => {
      if (socketRef.current?.connected && !isAiTyping) {
        console.log('[chat] Periodic refresh - fetching latest messages');
        fetchChatHistory();
      }
    }, 30000); // 30 seconds

    return () => clearInterval(intervalId);
  }, [sessionId, isAiTyping]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAiTyping, currentThinkingSteps]);

  useEffect(() => {
    // Auto-scroll console to bottom when new messages arrive
    if (showConsole && consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [consoleMessages, showConsole]);

  // Set up Socket.IO connection and handlers
  useEffect(() => {
    const socket = io('http://localhost:5000', {
      auth: {
        userId: userId
      }
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('[socket] Connected', socket.id);
      setHistoryError(null); // Clear any previous connection errors
      // Don't fetch history here - wait for connection_established with session_id
    });

    socket.on('disconnect', () => {
      console.log('[socket] Disconnected');
      setIsLoadingHistory(false);
    });

    socket.on('reconnect', () => {
      console.log('[socket] Reconnected - fetching latest messages');
      if (sessionId) {
        fetchChatHistory();
      }
    });

    socket.on('connection_established', (payload: any) => {
      console.log('[socket] Connection established', payload);
      if (payload && payload.session_id) {
        setSessionId(payload.session_id);
        console.log('[chat] Session ID set:', payload.session_id);
        
        // Immediately request session history after getting session ID
        console.log('[chat] Auto-requesting history after connection established');
        setIsLoadingHistory(true);
        setHistoryError(null);
        socket.emit('get_session_history');
      }
    });

    socket.on('session_history', (payload: any) => {
      setIsLoadingHistory(false);
      console.log('[chat] Received session history:', payload);
      
      if (payload && Array.isArray(payload.messages)) {
        // Sort messages by timestamp to ensure correct order
        const sortedMessages = payload.messages.sort((a: any, b: any) => {
          const timeA = new Date(a.timestamp || 0).getTime();
          const timeB = new Date(b.timestamp || 0).getTime();
          return timeA - timeB;
        });

        const hist = sortedMessages.map((m: any, index: number) => {
          // For AI messages, ensure we don't re-process already formatted content
          let content = m.content || '';
          if (m.type === 'ai' || m.sender === 'ai') {
            // Only process if it's not already formatted
            const processed = processServerResponse(content);
            content = processed.content;
          }
          
          return {
            id: m.id ? String(m.id) : `history-${index}`,
            content: content,
            sender: m.type === 'human' ? 'user' : 'ai',
            timestamp: m.timestamp ? new Date(m.timestamp) : new Date()
          } as ChatMessage;
        });
        
        console.log('[chat] Setting message history:', hist.length, 'messages');
        setMessages(hist);
        setHistoryError(null);
        
        // If no messages found, show a welcome message for new sessions
        if (hist.length === 0) {
          console.log('[chat] No history found - adding welcome message');
          const welcomeMessage: ChatMessage = {
            id: 'welcome-1',
            content: 'Hello! I\'m your AI Learning Agent. How can I help you today? I can search for information, create mindmaps, find YouTube tutorials, manage tasks, and much more!',
            sender: 'ai',
            timestamp: new Date()
          };
          setMessages([welcomeMessage]);
        }
      } else if (payload && payload.messages === null) {
        // Explicitly no messages - new session
        console.log('[chat] New session - no previous messages');
        const welcomeMessage: ChatMessage = {
          id: 'welcome-1',
          content: 'Hello! I\'m your AI Learning Agent. How can I help you today? I can search for information, create mindmaps, find YouTube tutorials, manage tasks, and much more!',
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages([welcomeMessage]);
        setHistoryError(null);
      } else {
        console.warn('[chat] Invalid session history payload:', payload);
        setHistoryError('Invalid history data received');
      }
    });

    socket.on('session_cleared', (payload: any) => {
      console.log('[chat] Session cleared:', payload);
      setMessages([]);
      setHistoryError(null);
    });

    socket.on('partial_response', (payload: any) => {
      const text = payload?.content ?? '';
      setIsAiTyping(true);

      setMessages(prev => {
        const last = prev[prev.length - 1];
        // If last message is AI and is typing, update it; else push new
        if (last && last.sender === 'ai' && last.isTyping) {
          const updated = [...prev];
          updated[updated.length - 1] = { ...last, content: text };
          return updated;
        }
        return [...prev, { id: Date.now().toString(), content: text, sender: 'ai', timestamp: new Date(), isTyping: true }];
      });
    });

    socket.on('final_response', (payload: any) => {
      const text = payload?.content ?? '';
      setIsAiTyping(false);
      
      // Process the response to check if it's a search result
      const processedMessage = processServerResponse(text);
      
      setMessages(prev => {
        const last = prev[prev.length - 1];
        if (last && last.sender === 'ai' && last.isTyping) {
          const updated = [...prev];
          updated[updated.length - 1] = { 
            ...last, 
            content: processedMessage.content, 
            isTyping: false,
            links: processedMessage.links,
            timestamp: payload?.timestamp ? new Date(payload.timestamp) : new Date()
          };
          return updated;
        }
        return [...prev, { 
          id: payload?.message_id || Date.now().toString(), 
          content: processedMessage.content, 
          sender: 'ai', 
          timestamp: payload?.timestamp ? new Date(payload.timestamp) : new Date(),
          links: processedMessage.links
        }];
      });
    });

    socket.on('status', (payload: any) => {
      // Optionally handle status updates: processing/completed/error
      if (payload?.status === 'processing') setIsAiTyping(true);
      if (payload?.status === 'completed') setIsAiTyping(false);
    });

    socket.on('error', (payload: any) => {
      console.error('[socket] error', payload);
      setIsLoadingHistory(false);
      
      // Handle history loading errors specifically
      if (payload?.type === 'history_error') {
        setHistoryError(payload.message || 'Failed to load chat history');
      } else {
        // Show simple alert for other errors
        if (payload?.message) alert(payload.message);
      }
    });

    socket.on('console_log', (payload: any) => {
      const logMessage = {
        id: Date.now().toString() + Math.random(),
        message: payload?.message ?? 'Unknown log',
        level: payload?.level ?? 'info',
        timestamp: new Date()
      };
      setConsoleMessages(prev => [...prev, logMessage]);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, []);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      content: inputMessage.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    // Add user message immediately to UI for responsiveness
    setMessages(prev => [...prev, userMessage]);
    const messageContent = inputMessage;
    setInputMessage('');

    // Send to backend via socket
    if (socketRef.current && socketRef.current.connected) {
      socketRef.current.emit('send_message', { 
        message: messageContent,
        timestamp: userMessage.timestamp.toISOString(),
        client_message_id: userMessage.id
      });
    } else {
      // Fallback: simple local reply
      setTimeout(() => {
        setMessages(prev => [...prev, { 
          id: `offline-${Date.now()}`, 
          content: "(offline) The server is not connected. Please check your connection and try again.", 
          sender: 'ai', 
          timestamp: new Date() 
        }]);
      }, 300);
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    return timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const ThinkingStepsIndicator = () => (
    <div style={{
      display: 'flex',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '12px'
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        borderRadius: '12px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        border: '2px solid rgba(255, 255, 255, 0.2)',
        flexShrink: 0
      }}>
        ⚡
      </div>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '24px',
        padding: '16px 20px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        border: '1px solid #e2e8f0',
        maxWidth: '75%'
      }}>
        <div style={{
          fontSize: '13px',
          color: '#64748b',
          marginBottom: '8px',
          fontWeight: '500'
        }}>
          🧠 Thinking...
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {currentThinkingSteps.map((step) => (
            <div 
              key={step.id} 
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '12px',
                color: step.completed ? '#10b981' : '#94a3b8',
                transition: 'color 0.3s ease'
              }}
            >
              <span style={{
                width: '12px',
                height: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {step.completed ? '✓' : '⏳'}
              </span>
              <span style={{
                textDecoration: step.completed ? 'line-through' : 'none',
                opacity: step.completed ? 0.7 : 1
              }}>
                {step.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const TypingIndicator = () => (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '16px 20px',
      marginBottom: '12px'
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        borderRadius: '12px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        border: '2px solid rgba(255, 255, 255, 0.2)'
      }}>
        ⚡
      </div>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '24px',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{
          display: 'flex',
          gap: '6px',
          alignItems: 'center'
        }}>
          <div 
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#667eea',
              animation: 'typing-bounce 1.4s ease-in-out infinite both'
            }}
          />
          <div 
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#667eea',
              animation: 'typing-bounce 1.4s ease-in-out 0.2s infinite both'
            }}
          />
          <div 
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#667eea',
              animation: 'typing-bounce 1.4s ease-in-out 0.4s infinite both'
            }}
          />
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'stretch',
      backgroundColor: '#f8fafc',
      padding: '24px'
    }}>
      <div style={{
        width: '75%',
        maxWidth: '1100px',
        minWidth: '700px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        backgroundColor: '#ffffff',
        borderRadius: '12px',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        border: '2px solid #e2e8f0',
        borderTop: '3px solid #3b82f6',
        position: 'relative',
        overflow: 'hidden'
      }}>
      
      {/* Header with Session Info */}
      <div style={{
        padding: '12px 24px',
        borderBottom: '1px solid #e2e8f0',
        backgroundColor: '#ffffff',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '12px',
        color: '#6b7280'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: socketRef.current?.connected ? '#10b981' : '#ef4444'
            }}></div>
            <span>{socketRef.current?.connected ? 'Connected' : 'Disconnected'}</span>
          </div>
          {sessionId && (
            <div>Session: {sessionId.substring(0, 8)}...</div>
          )}
          <div>{messages.length} message{messages.length !== 1 ? 's' : ''}</div>
          {isLoadingHistory && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#3b82f6' }}>
              <div style={{
                width: '10px',
                height: '10px',
                border: '1px solid #e5e7eb',
                borderTop: '1px solid #3b82f6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              <span>Syncing...</span>
            </div>
          )}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isLoadingHistory && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <div style={{
                width: '12px',
                height: '12px',
                border: '1px solid #e5e7eb',
                borderTop: '1px solid #3b82f6',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              <span>Loading history...</span>
            </div>
          )}
          
          {historyError && (
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '4px',
              color: '#ef4444'
            }}>
              <span>⚠️</span>
              <span>Sync failed</span>
            </div>
          )}
          
          <span>AI Learning Agent</span>
        </div>
      </div>
      <style>
        {`
          @keyframes typing-bounce {
            0%, 80%, 100% {
              transform: translateY(0);
              opacity: 0.5;
            }
            40% {
              transform: translateY(-8px);
              opacity: 1;
            }
          }
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
      
      {/* Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        backgroundColor: '#fafbfc'
      }}>
        {/* Loading History Indicator */}
        {isLoadingHistory && messages.length === 0 && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 20px',
            color: '#6b7280',
            fontSize: '14px',
            gap: '12px'
          }}>
            <div style={{
              width: '20px',
              height: '20px',
              border: '2px solid #e5e7eb',
              borderTop: '2px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <span>Loading chat history...</span>
          </div>
        )}

        {/* History Error Indicator */}
        {historyError && messages.length === 0 && !isLoadingHistory && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px 20px',
            color: '#ef4444',
            fontSize: '14px',
            gap: '12px',
            backgroundColor: '#fef2f2',
            borderRadius: '8px',
            border: '1px solid #fecaca'
          }}>
            <span>⚠️</span>
            <span>{historyError}</span>
            <button
              onClick={fetchChatHistory}
              style={{
                marginLeft: '12px',
                background: 'none',
                border: '1px solid #ef4444',
                borderRadius: '4px',
                padding: '4px 8px',
                fontSize: '12px',
                color: '#ef4444',
                cursor: 'pointer'
              }}
            >
              Retry
            </button>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '12px',
              flexDirection: message.sender === 'user' ? 'row-reverse' : 'row'
            }}
          >
            {/* Avatar */}
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: message.sender === 'user' 
                ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
                : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '18px',
              flexShrink: 0,
              boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
              border: '2px solid rgba(255, 255, 255, 0.2)'
            }}>
              {message.sender === 'user' ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z"
                    fill="white"
                  />
                  <path
                    d="M12 14C7.58172 14 4 17.5817 4 22H20C20 17.5817 16.4183 14 12 14Z"
                    fill="white"
                  />
                </svg>
              ) : '⚡'}
            </div>

            {/* Message Bubble */}
            <div style={{
              maxWidth: '75%',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px'
            }}>
              <div style={{
                backgroundColor: message.sender === 'user' ? '#3b82f6' : 'white',
                color: message.sender === 'user' ? 'white' : '#1e293b',
                borderRadius: message.sender === 'user' ? '20px 20px 6px 20px' : '20px 20px 20px 6px',
                padding: '12px 16px',
                fontSize: '14px',
                lineHeight: '1.5',
                fontWeight: '400',
                whiteSpace: 'pre-wrap',
                boxShadow: message.sender === 'user' 
                  ? '0 4px 12px rgba(59, 130, 246, 0.3)' 
                  : '0 4px 12px rgba(0, 0, 0, 0.08)',
                border: message.sender === 'user' ? 'none' : '1px solid #e2e8f0'
              }}>
                {renderMessageContent(message.content)}
              </div>
              
              {/* Links - Only show for non-search results */}
              {message.links && message.links.length > 0 && !message.content.includes('## 🔍 Search Results') && (
                <div style={{
                  marginTop: '16px',
                  marginLeft: message.sender === 'user' ? '0' : '8px',
                  marginRight: message.sender === 'user' ? '8px' : '0'
                }}>
                  <div style={{
                    fontSize: '11px',
                    color: '#64748b',
                    fontWeight: '600',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px'
                  }}>
                    📚 Resources ({message.links.length})
                  </div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '8px'
                  }}>
                    {message.links.map((link, index) => (
                      <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '12px 14px',
                          backgroundColor: message.sender === 'user' ? 'rgba(255, 255, 255, 0.15)' : '#ffffff',
                          borderRadius: '8px',
                          textDecoration: 'none',
                          fontSize: '13px',
                          fontWeight: '500',
                          color: message.sender === 'user' ? 'white' : '#1e293b',
                          border: message.sender === 'user' ? '1px solid rgba(255, 255, 255, 0.2)' : '1px solid #e2e8f0',
                          transition: 'all 0.2s ease',
                          boxShadow: message.sender === 'user' ? 'none' : '0 2px 4px rgba(0, 0, 0, 0.04)',
                          minHeight: '44px'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.backgroundColor = message.sender === 'user' ? 'rgba(255, 255, 255, 0.25)' : '#f8fafc';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = message.sender === 'user' ? '0 4px 8px rgba(0, 0, 0, 0.1)' : '0 4px 12px rgba(0, 0, 0, 0.1)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.backgroundColor = message.sender === 'user' ? 'rgba(255, 255, 255, 0.15)' : '#ffffff';
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = message.sender === 'user' ? 'none' : '0 2px 4px rgba(0, 0, 0, 0.04)';
                        }}
                      >
                        <span style={{ 
                          fontSize: '16px',
                          width: '20px',
                          textAlign: 'center',
                          flexShrink: 0
                        }}>
                          {link.type === 'article' && '📄'}
                          {link.type === 'video' && '🎥'}
                          {link.type === 'documentation' && '📚'}
                          {link.type === 'tutorial' && '🎓'}
                          {link.type === 'website' && '🌐'}
                          {link.type === 'other' && '🔗'}
                        </span>
                        <div style={{ 
                          flex: 1,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '2px',
                          minWidth: 0
                        }}>
                          <span style={{ 
                            fontWeight: '600',
                            fontSize: '13px',
                            lineHeight: '1.2',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}>
                            {link.name}
                          </span>
                          <span style={{ 
                            fontSize: '11px', 
                            opacity: 0.7,
                            textTransform: 'capitalize',
                            color: message.sender === 'user' ? 'rgba(255, 255, 255, 0.8)' : '#64748b'
                          }}>
                            {link.type}
                          </span>
                        </div>
                        <span style={{ 
                          fontSize: '12px', 
                          opacity: 0.6,
                          flexShrink: 0
                        }}>
                          ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
              
              <span style={{
                fontSize: '11px',
                color: '#94a3b8',
                alignSelf: message.sender === 'user' ? 'flex-end' : 'flex-start',
                marginLeft: message.sender === 'user' ? '0' : '8px',
                marginRight: message.sender === 'user' ? '8px' : '0',
                fontWeight: '500'
              }}>
                {formatTimestamp(message.timestamp)}
              </span>
            </div>
          </div>
        ))}
        
        {/* Thinking Steps Indicator */}
        {isShowingThinking && <ThinkingStepsIndicator />}
        
        {/* Final Typing Indicator */}
        {isAiTyping && !isShowingThinking && <TypingIndicator />}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Console Panel */}
      {showConsole && (
        <div style={{
          borderTop: '1px solid #e2e8f0',
          backgroundColor: '#1e293b',
          color: '#e2e8f0',
          height: '200px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            padding: '8px 16px',
            borderBottom: '1px solid #374151',
            backgroundColor: '#111827',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '12px',
            fontWeight: '600'
          }}>
            <span>🖥️</span>
            <span>Agent Console</span>
            <div style={{ flex: 1 }}></div>
            <button
              onClick={() => setConsoleMessages([])}
              style={{
                background: 'none',
                border: 'none',
                color: '#9ca3af',
                cursor: 'pointer',
                fontSize: '10px'
              }}
            >
              Clear
            </button>
          </div>
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '8px 16px',
            fontSize: '11px',
            fontFamily: '"Monaco", "Menlo", "Ubuntu Mono", monospace',
            lineHeight: '1.4'
          }}>
            {consoleMessages.map((log) => (
              <div
                key={log.id}
                style={{
                  display: 'flex',
                  gap: '8px',
                  marginBottom: '2px',
                  color: log.level === 'error' ? '#ef4444' : 
                        log.level === 'warning' ? '#f59e0b' : 
                        log.level === 'debug' ? '#8b5cf6' : '#10b981'
                }}
              >
                <span style={{ color: '#6b7280', flexShrink: 0 }}>
                  {log.timestamp.toLocaleTimeString([], { hour12: false, timeStyle: 'medium' })}
                </span>
                <span style={{ 
                  backgroundColor: log.level === 'error' ? '#7f1d1d' : 
                                   log.level === 'warning' ? '#78350f' : 
                                   log.level === 'debug' ? '#581c87' : '#064e3b',
                  color: 'white',
                  padding: '1px 4px',
                  borderRadius: '2px',
                  fontSize: '9px',
                  fontWeight: '600',
                  textTransform: 'uppercase',
                  flexShrink: 0
                }}>
                  {log.level}
                </span>
                <span style={{ wordBreak: 'break-word' }}>{log.message}</span>
              </div>
            ))}
            <div ref={consoleEndRef} />
          </div>
        </div>
      )}

      {/* Input */}
      <div style={{
        padding: '16px 24px',
        borderTop: '1px solid #f1f5f9',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
      }}>
        {/* Console Toggle */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {/* Chat History Controls */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={fetchChatHistory}
              disabled={isLoadingHistory || !socketRef.current?.connected}
              style={{
                background: 'none',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                padding: '4px 8px',
                fontSize: '11px',
                color: '#6b7280',
                cursor: isLoadingHistory ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.2s ease',
                opacity: isLoadingHistory ? 0.6 : 1
              }}
              onMouseEnter={(e) => {
                if (!isLoadingHistory) {
                  e.currentTarget.style.backgroundColor = '#f8fafc';
                  e.currentTarget.style.borderColor = '#cbd5e1';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
            >
              <span>{isLoadingHistory ? '⏳' : '🔄'}</span>
              <span>{isLoadingHistory ? 'Loading...' : 'Refresh History'}</span>
            </button>
            
            <button
              onClick={clearChatHistory}
              disabled={!socketRef.current?.connected}
              style={{
                background: 'none',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                padding: '4px 8px',
                fontSize: '11px',
                color: '#ef4444',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#fef2f2';
                e.currentTarget.style.borderColor = '#fecaca';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = '#e2e8f0';
              }}
            >
              <span>🗑️</span>
              <span>Clear History</span>
            </button>

            {historyError && (
              <div style={{
                fontSize: '11px',
                color: '#ef4444',
                backgroundColor: '#fef2f2',
                border: '1px solid #fecaca',
                borderRadius: '4px',
                padding: '2px 6px'
              }}>
                ⚠️ {historyError}
              </div>
            )}
          </div>

          {/* Console Toggle */}
          <button
            onClick={() => setShowConsole(!showConsole)}
            style={{
              background: 'none',
              border: '1px solid #e2e8f0',
              borderRadius: '6px',
              padding: '4px 8px',
              fontSize: '11px',
              color: '#6b7280',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f8fafc';
              e.currentTarget.style.borderColor = '#cbd5e1';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.borderColor = '#e2e8f0';
            }}
          >
            <span>{showConsole ? '🔽' : '▶️'}</span>
            <span>{showConsole ? 'Hide' : 'Show'} Console</span>
            {consoleMessages.length > 0 && (
              <span style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                borderRadius: '10px',
                padding: '1px 6px',
                fontSize: '9px',
                fontWeight: '600'
              }}>
                {consoleMessages.length}
              </span>
            )}
          </button>
        </div>
        <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <input
            ref={inputRef}
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            placeholder="Type your message..."
            disabled={isAiTyping}
            style={{
              flex: 1,
              padding: '10px 16px',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              fontSize: '14px',
              fontFamily: 'inherit',
              outline: 'none',
              backgroundColor: 'white',
              transition: 'all 0.2s ease',
              opacity: isAiTyping ? 0.6 : 1,
              height: '40px'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#3b82f6';
              e.target.style.boxShadow = '0 0 0 2px rgba(59, 130, 246, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e2e8f0';
              e.target.style.boxShadow = 'none';
            }}
          />
          <button
            type="submit"
            disabled={!inputMessage.trim() || isAiTyping}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '20px',
              border: 'none',
              background: inputMessage.trim() && !isAiTyping 
                ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
                : '#f1f5f9',
              color: inputMessage.trim() && !isAiTyping ? 'white' : '#9ca3af',
              cursor: inputMessage.trim() && !isAiTyping ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '16px',
              transition: 'all 0.2s ease',
              opacity: inputMessage.trim() && !isAiTyping ? 1 : 0.7
            }}
            onMouseEnter={(e) => {
              if (inputMessage.trim() && !isAiTyping) {
                e.currentTarget.style.transform = 'scale(1.05)';
              }
            }}
            onMouseLeave={(e) => {
              if (inputMessage.trim() && !isAiTyping) {
                e.currentTarget.style.transform = 'scale(1)';
              }
            }}
          >
            ➤
          </button>
        </form>
      </div>
      </div>
    </div>
  );
};

export default ChatComponent;