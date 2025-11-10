import React from 'react'
import TopicEditor from './TopicEditor'

const AIMarketingDemo: React.FC = () => {
  // Demo data for the AI Marketing topic
  const demoSubject = {
    id: 'marketing-101',
    title: 'Digital Marketing Fundamentals',
    chapters: 5,
    complexity: 'Medium' as const
  }

  const demoChapter = {
    id: 'ai-chapter',
    title: 'Artificial Intelligence in Marketing',
    topics: 3,
    level: 'Medium' as const
  }

  const demoTopic = {
    id: 'ai-topic',
    title: 'What is AI and How It Transforms Marketing',
    level: 'Medium' as const,
    stats: {
      reviewedSessions: 0,
      comingReviewSessions: 2,
      learningTime: 0,
      practiceTime: 0,
      completionRate: 0,
      lastAccessed: '2024-11-08'
    },
    excludeFromReview: false,
    reviewSession: {
      enabled: true,
      frequency: 'Weekly' as const,
      nextReview: '2024-11-15'
    },
    relatedMilestones: ['Complete AI Marketing Course', 'Implement AI Tools']
  }

  const handleBack = () => {
    console.log('Back button clicked')
    // In a real app, this would navigate back to the topics list
  }

  return (
    <div className="w-full h-screen">
      <TopicEditor 
        subject={demoSubject}
        chapter={demoChapter} 
        topic={demoTopic}
        onBack={handleBack}
      />
    </div>
  )
}

export default AIMarketingDemo