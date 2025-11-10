import React, { useState, useRef, useEffect } from 'react';
import { NodeViewWrapper, NodeViewProps } from '@tiptap/react';

// Default audio clip URL - you can replace this with your own audio source
const DEFAULT_AUDIO_URL = 'https://www.soundjay.com/misc/sounds/bell-ringing-05.wav';
const DEFAULT_AUDIO_NAME = 'Sample Audio Clip';

const AudioClipComponent: React.FC<NodeViewProps> = ({ node, updateAttributes }) => {
  const [audioUrl, setAudioUrl] = useState<string>(node.attrs.audioUrl || DEFAULT_AUDIO_URL);
  const [fileName, setFileName] = useState<string>(node.attrs.fileName || DEFAULT_AUDIO_NAME);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playbackTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Initialize with default values if no attributes are set
    if (!node.attrs.audioUrl) {
      updateAttributes({ 
        audioUrl: DEFAULT_AUDIO_URL, 
        fileName: DEFAULT_AUDIO_NAME 
      });
    } else if (node.attrs.audioUrl !== audioUrl) {
      setAudioUrl(node.attrs.audioUrl);
      setFileName(node.attrs.fileName || DEFAULT_AUDIO_NAME);
    }
  }, [node.attrs.audioUrl, node.attrs.fileName]);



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



  return (
    <NodeViewWrapper className="audio-clip-wrapper">
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        padding: '12px',
        backgroundColor: '#F0F9FF',
        border: '1px solid #BFDBFE',
        borderRadius: '8px',
        margin: '8px 0',
        maxWidth: '400px',
      }}>
        {/* Top Row: Play Button and Title */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}>
          {/* Play/Stop Button */}
          <button
            onClick={togglePlayback}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: '#3B82F6',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
              flexShrink: 0
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#2563EB';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#3B82F6';
            }}
          >
            {isPlaying ? (
              <div style={{ display: 'flex', gap: '1px' }}>
                <div style={{ width: '2px', height: '8px', backgroundColor: 'white', borderRadius: '1px' }} />
                <div style={{ width: '2px', height: '8px', backgroundColor: 'white', borderRadius: '1px' }} />
              </div>
            ) : (
              <div style={{
                width: '0',
                height: '0',
                borderLeft: '8px solid white',
                borderTop: '5px solid transparent',
                borderBottom: '5px solid transparent',
                marginLeft: '1px'
              }} />
            )}
          </button>
          
          {/* Audio Title */}
          <span style={{ 
            fontSize: '14px', 
            color: '#374151',
            fontWeight: '500',
            flex: 1
          }}>
            🎵 {fileName}
          </span>
          
          {/* Time Display */}
          <span style={{ 
            fontSize: '12px', 
            fontFamily: 'monospace',
            color: '#6B7280',
            minWidth: '60px',
            textAlign: 'right'
          }}>
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div 
          onClick={handleSeek}
          style={{
            width: '100%',
            height: '4px',
            backgroundColor: '#E5E7EB',
            borderRadius: '2px',
            cursor: 'pointer',
            position: 'relative'
          }}
        >
          <div style={{
            width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%`,
            height: '100%',
            backgroundColor: '#3B82F6',
            borderRadius: '2px',
            transition: 'width 0.1s'
          }} />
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
    </NodeViewWrapper>
  );
};

export default AudioClipComponent;