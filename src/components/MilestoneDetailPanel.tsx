import React from 'react';
import { TaskMilestone, ArticleLink, VideoLink, ChecklistItem } from './Tasks';

interface MilestoneDetailPanelProps {
  milestone: TaskMilestone | null;
  isOpen: boolean;
  onClose: () => void;
  onChecklistItemToggle: (milestoneId: string, itemId: string) => void;
}

export const MilestoneDetailPanel: React.FC<MilestoneDetailPanelProps> = ({
  milestone,
  isOpen,
  onClose,
  onChecklistItemToggle
}) => {
  const handleChecklistToggle = (itemId: string) => {
    if (milestone) {
      onChecklistItemToggle(milestone.id, itemId);
    }
  };

  return (
    <div 
      className={`fixed top-0 right-0 h-full w-96 bg-white shadow-2xl transform transition-transform duration-300 ease-in-out z-50 ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
      style={{ 
        borderLeft: '1px solid #e5e7eb'
      }}
    >
      {milestone && (
        <div className="h-full flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex items-center">
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 text-2xl font-bold w-12 h-12 flex items-center justify-center rounded-full hover:bg-white hover:bg-opacity-20 flex-shrink-0 mr-3 -ml-2"
              style={{
                transition: 'all 0.2s ease',
                minWidth: '48px',
                fontSize: '28px',
                lineHeight: '1'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.1)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
              }}
            >
              ×
            </button>
            <h2 className="text-lg font-bold truncate">{milestone.title}</h2>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Description */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2 uppercase tracking-wide">Description</h3>
              <p className="text-gray-700 text-sm leading-relaxed">{milestone.description}</p>
            </div>

            {/* Article Links */}
            {milestone.articleLinks.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">📚 Learning Resources</h3>
                <div className="space-y-2">
                  {milestone.articleLinks.map((article: ArticleLink, index: number) => (
                    <a
                      key={`article-${index}-${article.url}`}
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all duration-200"
                    >
                      <h4 className="font-medium text-blue-600 mb-1 text-sm">{article.title}</h4>
                      <p className="text-xs text-gray-600">{article.description}</p>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Video Links */}
            {milestone.videoLinks.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">🎥 Video Tutorials</h3>
                <div className="space-y-2">
                  {milestone.videoLinks.map((video: VideoLink, index: number) => (
                    <a
                      key={`video-${index}-${video.url}`}
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-3 border border-gray-200 rounded-lg hover:border-red-300 hover:shadow-sm transition-all duration-200 group"
                    >
                      <div className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white text-sm mr-3 flex-shrink-0 group-hover:bg-red-700 transition-colors">
                        ▶
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-gray-900 text-sm group-hover:text-red-600 transition-colors truncate">{video.title}</h4>
                        {video.duration && (
                          <p className="text-xs text-gray-500 mt-1">{video.duration}</p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Checklist */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wide">✅ Task Checklist</h3>
              <div className="space-y-1">
                {milestone.checklist.map((item: ChecklistItem) => (
                  <div
                    key={item.id}
                    className="flex items-center p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                    onClick={() => handleChecklistToggle(item.id)}
                  >
                    <div className={`w-4 h-4 border-2 rounded flex items-center justify-center mr-3 transition-colors ${
                      item.completed 
                        ? 'bg-green-500 border-green-500' 
                        : 'border-gray-300 hover:border-green-400'
                    }`}>
                      {item.completed && (
                        <span className="text-white text-xs font-bold">✓</span>
                      )}
                    </div>
                    <span className={`text-sm flex-1 transition-all ${
                      item.completed 
                        ? 'text-gray-500 line-through' 
                        : 'text-gray-900'
                    }`}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};