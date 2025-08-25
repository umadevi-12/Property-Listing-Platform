import { useState } from 'react';

const socialPlatforms = {
  linkedin: { name: 'LinkedIn', icon: '🔗', color: 'bg-blue-700' },
  twitter: { name: 'Twitter', icon: '🐦', color: 'bg-blue-400' },
  facebook: { name: 'Facebook', icon: '📘', color: 'bg-blue-600' },
  instagram: { name: 'Instagram', icon: '📸', color: 'bg-pink-500' }
};
export default function AgentSocialLinks({ agent }) {
  const [expanded, setExpanded] = useState(false);
  
  if (!agent.socialMedia) return null;
  
  const activePlatforms = Object.entries(agent.socialMedia)
    .filter(([_, url]) => url && url !== "");
  
  if (activePlatforms.length === 0) return null;
  
  return (
    <div className="mt-3">
      <button 
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-800"
      >
        <span>Follow on social media</span>
        <span className={`transform transition-transform ${expanded ? 'rotate-180' : ''}`}>▼</span>
      </button>
      
      {expanded && (
        <div className="mt-2 flex gap-2">
          {activePlatforms.map(([platform, url]) => (
            <a
              key={platform}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full text-white ${socialPlatforms[platform].color} hover:opacity-90 transition-opacity`}
              aria-label={`Connect on ${socialPlatforms[platform].name}`}
            >
              {socialPlatforms[platform].icon}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}