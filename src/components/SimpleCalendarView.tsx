import React from 'react';

const SimpleCalendarView: React.FC = () => {
  return (
    <div style={{
      padding: '20px',
      backgroundColor: '#f9fafb',
      minHeight: '100vh'
    }}>
      <h1 style={{ fontSize: '24px', marginBottom: '20px' }}>Calendar View</h1>
      <p>This is a test calendar view to check if the component renders properly.</p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 2fr',
        gap: '20px',
        marginTop: '20px'
      }}>
        {/* Left Panel */}
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2>Tasks</h2>
          <div style={{ marginTop: '10px' }}>
            <div style={{
              padding: '10px',
              backgroundColor: '#f3f4f6',
              borderRadius: '4px',
              marginBottom: '10px'
            }}>
              Sample Task 1
            </div>
            <div style={{
              padding: '10px',
              backgroundColor: '#f3f4f6',
              borderRadius: '4px',
              marginBottom: '10px'
            }}>
              Sample Task 2
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div style={{
          backgroundColor: 'white',
          padding: '20px',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
        }}>
          <h2>Calendar</h2>
          <div style={{ marginTop: '10px' }}>
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                style={{
                  padding: '10px',
                  borderBottom: '1px solid #e5e7eb',
                  height: '50px'
                }}
              >
                {i + 12 > 12 ? `${i + 12 - 12} PM` : `${i + 12} PM`}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimpleCalendarView;