import React from 'react';
import TasksList from './TasksList';

const TasksListPage: React.FC = () => {
  return (
    <div style={{
      padding: '24px',
      backgroundColor: '#f8fafc',
      minHeight: '100vh',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      {/* Header */}
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: '700',
          color: '#1f2937',
          margin: 0,
          marginBottom: '8px'
        }}>
          Tasks List
        </h1>
        <p style={{
          color: '#6b7280',
          fontSize: '16px',
          margin: 0
        }}>
          Manage and organize your tasks with advanced filtering and search capabilities
        </p>
      </div>

      {/* Tasks List Component */}
      <TasksList />
    </div>
  );
};

export default TasksListPage;