import React, { useState, useRef, useEffect } from 'react';
import { NodeViewWrapper, NodeViewProps } from '@tiptap/react';

const AudioRecorderComponent: React.FC<NodeViewProps> = ({ node, updateAttributes }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string>(node.attrs.audioUrl || '');
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recordingTimer = useRef<NodeJS.Timeout | null>(null);
  const playbackTimer = useRef<NodeJS.Timeout | null>(null);

  const [recordingTime, setRecordingTime] = useState(0);

  useEffect(() => {
    if (node.attrs.audioUrl && node.attrs.audioUrl !== audioUrl) {
      setAudioUrl(node.attrs.audioUrl);
    }
  }, [node.attrs.audioUrl]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      chunksRef.current = [];
      
      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };
      
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(blob);
        setAudioUrl(url);
        updateAttributes({ audioUrl: url });
        
        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };
      
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setRecordingTime(0);
      
      recordingTimer.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
      
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Unable to access microphone. Please check your browser permissions.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      if (recordingTimer.current) {
        clearInterval(recordingTimer.current);
      }
    }
  };

  const togglePlayback = () => {
    if (!audioRef.current || !audioUrl) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      if (playbackTimer.current) {
        clearInterval(playbackTimer.current);
      }
    } else {
      audioRef.current.play();
      setIsPlaying(true);
      
      playbackTimer.current = setInterval(() => {
        if (audioRef.current) {
          setCurrentTime(audioRef.current.currentTime);
        }
      }, 100);
    }
  };

  const onAudioLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const onAudioEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (playbackTimer.current) {
      clearInterval(playbackTimer.current);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const percentage = clickX / rect.width;
    const newTime = percentage * duration;
    
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const deleteRecording = () => {
    if (audioUrl) {
      URL.revokeObjectURL(audioUrl);
    }
    setAudioUrl('');
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    updateAttributes({ audioUrl: '' });
  };

  return (
    <NodeViewWrapper className="audio-recorder-wrapper">
      <div style={{
        border: '2px solid #E5E7EB',
        borderRadius: '16px',
        overflow: 'hidden',
        margin: '16px 0',
        backgroundColor: 'white',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      }}>
        {/* Header */}
        <div style={{
          padding: '16px 20px',
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid #E5E7EB',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              backgroundColor: '#F97316',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="white" strokeWidth="1.5">
                <rect x="5" y="2" width="6" height="10" rx="3"/>
                <path d="M3 10v1a5 5 0 0 0 10 0v-1"/>
                <line x1="8" y1="15" x2="8" y2="12"/>
                <line x1="5" y1="15" x2="11" y2="15"/>
              </svg>
            </div>
            <div>
              <h3 style={{ 
                fontSize: '16px', 
                fontWeight: '600', 
                color: '#1F2937',
                margin: 0,
                marginBottom: '2px'
              }}>
                🎙️ Audio Recorder
              </h3>
              <p style={{ 
                fontSize: '14px', 
                color: '#6B7280',
                margin: 0
              }}>
                {audioUrl ? 'Audio recorded' : 'Record your voice notes'}
              </p>
            </div>
          </div>
          
          {audioUrl && (
            <button
              onClick={deleteRecording}
              style={{
                padding: '6px',
                border: 'none',
                borderRadius: '6px',
                backgroundColor: '#FEE2E2',
                color: '#DC2626',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#FECACA';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#FEE2E2';
              }}
              title="Delete recording"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M3 4h10M5 4V3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v1m2 0v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4"/>
                <line x1="7" y1="7" x2="7" y2="11"/>
                <line x1="9" y1="7" x2="9" y2="11"/>
              </svg>
            </button>
          )}
        </div>
        
        {/* Recording/Playback Area */}
        <div style={{ padding: '24px' }}>
          {!audioUrl ? (
            // Recording Interface
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              gap: '20px' 
            }}>
              {/* Recording Button */}
              <button
                onClick={isRecording ? stopRecording : startRecording}
                disabled={!navigator.mediaDevices}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  border: 'none',
                  backgroundColor: isRecording ? '#DC2626' : '#F97316',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'all 0.3s ease',
                  boxShadow: isRecording ? '0 0 20px rgba(220, 38, 38, 0.5)' : '0 4px 12px rgba(249, 115, 22, 0.3)',
                  animation: isRecording ? 'pulse 2s infinite' : 'none'
                }}
                onMouseEnter={(e) => {
                  if (!isRecording) {
                    e.currentTarget.style.backgroundColor = '#EA580C';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isRecording) {
                    e.currentTarget.style.backgroundColor = '#F97316';
                    e.currentTarget.style.transform = 'scale(1)';
                  }
                }}
              >
                {isRecording ? (
                  <div style={{
                    width: '24px',
                    height: '24px',
                    backgroundColor: 'white',
                    borderRadius: '4px'
                  }} />
                ) : (
                  <div style={{
                    width: '0',
                    height: '0',
                    borderLeft: '20px solid white',
                    borderTop: '14px solid transparent',
                    borderBottom: '14px solid transparent',
                    marginLeft: '4px'
                  }} />
                )}
              </button>
              
              {/* Recording Time */}
              {isRecording && (
                <div style={{
                  fontSize: '24px',
                  fontWeight: '600',
                  color: '#DC2626',
                  fontFamily: 'monospace'
                }}>
                  {formatTime(recordingTime)}
                </div>
              )}
              
              {/* Instructions */}
              <div style={{ 
                textAlign: 'center', 
                color: '#6B7280',
                fontSize: '14px',
                lineHeight: '1.5'
              }}>
                {isRecording ? (
                  <div>
                    <div style={{ fontWeight: '500', color: '#DC2626' }}>🔴 Recording...</div>
                    <div>Click the stop button when finished</div>
                  </div>
                ) : (
                  <div>
                    <div style={{ fontWeight: '500' }}>Click to start recording</div>
                    <div>Make sure your microphone is enabled</div>
                  </div>
                )}
              </div>
            </div>
          ) : (
            // Playback Interface
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '16px' 
            }}>
              {/* Playback Controls */}
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '12px' 
              }}>
                <button
                  onClick={togglePlayback}
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '50%',
                    border: 'none',
                    backgroundColor: '#F97316',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.2s',
                    boxShadow: '0 2px 8px rgba(249, 115, 22, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#EA580C';
                    e.currentTarget.style.transform = 'scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#F97316';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {isPlaying ? (
                    <div style={{ display: 'flex', gap: '2px' }}>
                      <div style={{ width: '3px', height: '12px', backgroundColor: 'white', borderRadius: '1px' }} />
                      <div style={{ width: '3px', height: '12px', backgroundColor: 'white', borderRadius: '1px' }} />
                    </div>
                  ) : (
                    <div style={{
                      width: '0',
                      height: '0',
                      borderLeft: '12px solid white',
                      borderTop: '8px solid transparent',
                      borderBottom: '8px solid transparent',
                      marginLeft: '2px'
                    }} />
                  )}
                </button>
                
                {/* Time Display */}
                <div style={{ 
                  fontSize: '14px', 
                  fontFamily: 'monospace',
                  color: '#374151',
                  minWidth: '80px'
                }}>
                  {formatTime(currentTime)} / {formatTime(duration)}
                </div>
              </div>
              
              {/* Progress Bar */}
              <div 
                onClick={handleSeek}
                style={{
                  width: '100%',
                  height: '6px',
                  backgroundColor: '#E5E7EB',
                  borderRadius: '3px',
                  cursor: 'pointer',
                  position: 'relative'
                }}
              >
                <div style={{
                  width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%`,
                  height: '100%',
                  backgroundColor: '#F97316',
                  borderRadius: '3px',
                  transition: 'width 0.1s'
                }} />
              </div>
            </div>
          )}
        </div>
        
        {/* Hidden Audio Element */}
        {audioUrl && (
          <audio
            ref={audioRef}
            src={audioUrl}
            onLoadedMetadata={onAudioLoadedMetadata}
            onEnded={onAudioEnded}
            style={{ display: 'none' }}
          />
        )}
      </div>
      
      {/* Add CSS animation for recording pulse */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </NodeViewWrapper>
  );
};

export default AudioRecorderComponent;