import React from 'react';

interface CompetitiveIntelligenceResponseProps {
  onOptionClick: (option: string) => void;
}

const CompetitiveIntelligenceResponse: React.FC<CompetitiveIntelligenceResponseProps> = ({ onOptionClick }) => {
  const tiers = [
    {
      id: 'automated-monitoring',
      tier: 'TIER 1',
      title: 'Foundation',
      subtitle: 'Automated Competitor Monitoring',
      description: 'Set up intelligent website tracking, price monitoring, and product update alerts',
      icon: '🤖',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-800'
    },
    {
      id: 'social-listening',
      tier: 'TIER 2',
      title: 'Social Intelligence',
      subtitle: 'Social Media Monitoring',
      description: 'Real-time sentiment analysis and conversation tracking across platforms',
      icon: '👂',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-800'
    },
    {
      id: 'news-alerts',
      tier: 'TIER 3',
      title: 'News Intelligence',
      subtitle: 'Smart News Filtering',
      description: 'AI-powered news curation with relevance scoring and trend detection',
      icon: '📰',
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      textColor: 'text-amber-800'
    },
    {
      id: 'industry-reports',
      tier: 'TIER 4',
      title: 'Market Analytics',
      subtitle: 'Industry Report Automation',
      description: 'Automated collection and analysis of market research and competitive data',
      icon: '📊',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-800'
    },
    {
      id: 'comprehensive-system',
      tier: 'TIER 5',
      title: 'Complete System',
      subtitle: 'Unified Intelligence Platform',
      description: 'Full integration with predictive insights and strategic recommendations',
      icon: '🎯',
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-800'
    }
  ];

  const tutorials = [
    { name: 'CI Automation Masterclass', time: '15 min', level: 'Beginner', rating: 5 },
    { name: 'Social Listening Strategies', time: '22 min', level: 'Intermediate', rating: 5 },
    { name: 'Alert System Configuration', time: '18 min', level: 'Advanced', rating: 4 },
    { name: 'Platform Integration Guide', time: '25 min', level: 'Expert', rating: 5 }
  ];

  const benefits = [
    {
      icon: '✅',
      title: 'Step-by-Step Roadmap',
      subtitle: '2-4 week timeline',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: '🛠️',
      title: 'Tool Recommendations',
      subtitle: 'with setup tutorials',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: '📅',
      title: 'Milestone Integration',
      subtitle: 'added to your project',
      color: 'from-amber-500 to-amber-600'
    },
    {
      icon: '📈',
      title: 'Success Metrics',
      subtitle: 'KPI tracking dashboard',
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <div className="competitive-analysis-container space-y-8 p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl shadow-lg">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-full shadow-lg">
          <span className="text-2xl">🚀</span>
          <h1 className="text-xl font-bold">Competitive Intelligence Solution</h1>
        </div>
        <p className="text-gray-600 font-medium italic">Transform competitor tracking chaos into strategic advantage</p>
      </div>

      {/* Challenge Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-xl shadow-lg">
        <div className="flex items-start space-x-4">
          <span className="text-3xl">🎯</span>
          <div>
            <h2 className="text-xl font-bold mb-3">The Challenge</h2>
            <blockquote className="text-lg italic mb-4 opacity-90">
              "How do I track multiple competitors without drowning in information overload?"
            </blockquote>
            <p className="text-indigo-100">
              <strong>The Problem:</strong> Manual competitor monitoring creates blind spots, wastes time, 
              and forces reactive decisions. You need a systematic approach that turns data into actionable intelligence.
            </p>
          </div>
        </div>
      </div>

      {/* Strategic Tiers */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center flex items-center justify-center space-x-3">
          <span>🎪</span>
          <span>Strategic Implementation Tiers</span>
        </h2>
        <p className="text-center text-gray-600 italic">Click any tier to implement</p>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.id}
              onClick={() => onOptionClick(tier.id)}
              className={`${tier.bgColor} ${tier.borderColor} border-2 rounded-xl p-6 cursor-pointer 
                hover:shadow-lg transition-all duration-300 hover:scale-105 group`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`${tier.textColor} text-xs font-bold px-3 py-1 rounded-full bg-white`}>
                    {tier.tier}
                  </span>
                  <span className="text-2xl group-hover:scale-110 transition-transform">
                    {tier.icon}
                  </span>
                </div>
                
                <div>
                  <h3 className={`${tier.textColor} font-bold text-lg mb-1`}>{tier.title}</h3>
                  <h4 className={`${tier.textColor} font-semibold text-sm mb-2 opacity-80`}>{tier.subtitle}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{tier.description}</p>
                </div>

                <div className={`w-full h-1 bg-gradient-to-r ${tier.color} rounded-full opacity-60 group-hover:opacity-100 transition-opacity`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Learning Resources */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center flex items-center justify-center space-x-3">
          <span>📚</span>
          <span>Learning Resources</span>
        </h2>
        
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    🎥 Tutorial
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ⏱️ Time
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    🎯 Level
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ⭐ Rating
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {tutorials.map((tutorial, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">
                      {tutorial.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-gray-600">
                      {tutorial.time}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        tutorial.level === 'Beginner' ? 'bg-green-100 text-green-800' :
                        tutorial.level === 'Intermediate' ? 'bg-blue-100 text-blue-800' :
                        tutorial.level === 'Advanced' ? 'bg-orange-100 text-orange-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {tutorial.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      {'⭐'.repeat(tutorial.rating)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Implementation Benefits */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-center flex items-center justify-center space-x-3">
          <span>⚡</span>
          <span>Implementation Benefits</span>
        </h2>
        <p className="text-center text-gray-600 font-medium">👆 Click any tier above to unlock:</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${benefit.color} rounded-full flex items-center justify-center text-white text-xl shadow-lg`}>
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-bold text-gray-900">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm italic">{benefit.subtitle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strategic Recommendation */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white p-6 rounded-xl shadow-lg">
        <div className="flex items-start space-x-4">
          <span className="text-2xl">💡</span>
          <div>
            <h3 className="font-bold text-lg mb-2">Strategic Path</h3>
            <p className="text-green-100">
              Begin with Tier 1 for immediate wins, then systematically advance through each tier 
              over 6-8 weeks to build complete competitive intelligence mastery.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompetitiveIntelligenceResponse;