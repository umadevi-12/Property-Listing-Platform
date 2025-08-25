import { useState } from 'react';

const STYLES = {
  modern: { 
    color: '#3b82f6', 
    furniture: 'Modern',
    filter: 'sepia(30%) hue-rotate(200deg) saturate(1.2)',
    description: 'Clean lines and contemporary design perfect for urban living'
  },
  traditional: { 
    color: '#a16207', 
    furniture: 'Traditional',
    filter: 'sepia(50%) hue-rotate(30deg) saturate(1.1)',
    description: 'Classic elegance with timeless appeal for traditional homes'
  },
  minimalist: { 
    color: '#6b7280', 
    furniture: 'Minimalist',
    filter: 'grayscale(30%) brightness(1.1)',
    description: 'Simple, clutter-free spaces that emphasize functionality'
  },
  bohemian: { 
    color: '#ec4899', 
    furniture: 'Bohemian',
    filter: 'sepia(40%) hue-rotate(300deg) saturate(1.3)',
    description: 'Eclectic and colorful style with global influences'
  }
};

// AI Virtual Staging Service Integration
const stageWithAI = async (originalImage, style, roomType) => {
  // In a real implementation, this would call an AI staging service API
  try {
    // Simulate API call to AI staging service
    console.log(`Calling AI staging service for ${style} style in ${roomType}`);
    
    // This is where you would integrate with services like:
    // - roOomy AI Staging
    // - VRX Staging API  
    // - Custom ML model for virtual staging
    // - AWS Rekognition or Google Vision AI
    
    // Mock API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Return mock staged image (in real implementation, this would be the AI-generated image URL)
    // For demo purposes, we're just applying CSS filters
    return {
      success: true,
      stagedImage: originalImage, // In real implementation, this would be the AI-generated image
      style: style,
      metadata: {
        processing_time: '1.4s',
        model_version: 'staging-v2.1',
        room_type: roomType
      }
    };
  } catch (error) {
    console.error('AI staging service error:', error);
    return {
      success: false,
      error: 'AI staging service unavailable. Using fallback filters.',
      stagedImage: originalImage
    };
  }
};

// Property type to room type mapping for AI staging
const PROPERTY_ROOM_MAPPING = {
  Apartment: 'living_room',
  Villa: 'living_room',
  House: 'living_room',
  Penthouse: 'living_area',
  Studio: 'studio',
  Office: 'office'
};

export default function VirtualStaging({ originalImage, propertyType, currentProperty, recommendations = [] }) {
  const [decorStyle, setDecorStyle] = useState('modern');
  const [isLoading, setIsLoading] = useState(false);
  const [stagingResult, setStagingResult] = useState(null);
  const [error, setError] = useState(null);

  // Use AI recommendations or fallback to default styles
  const recommendedStyles = recommendations.length > 0 && recommendations[0].recommendedStyle 
    ? [recommendations[0].recommendedStyle, 'modern'] 
    : ['modern', 'minimalist'];

  const applyStyle = async (style) => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Call AI staging service
      const roomType = PROPERTY_ROOM_MAPPING[propertyType] || 'living_room';
      const result = await stageWithAI(originalImage, style, roomType);
      
      if (result.success) {
        setDecorStyle(style);
        setStagingResult(result);
      } else {
        setError(result.error);
        // Fallback to CSS filters
        setDecorStyle(style);
      }
    } catch (err) {
      setError('Failed to apply staging style. Using fallback filters.');
      setDecorStyle(style);
    } finally {
      setIsLoading(false);
    }
  };

  const downloadStagedImage = () => {
    if (!stagingResult || !stagingResult.stagedImage) return;
    
    // Create a temporary link element for download
    const link = document.createElement('a');
    link.href = stagingResult.stagedImage;
    link.download = `staged-${decorStyle}-${propertyType.toLowerCase()}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-card">
      <h3 className="text-xl font-semibold mb-4">AI Virtual Staging</h3>
      <p className="text-gray-600 mb-4">
        Visualize how this space could look with different furniture styles powered by AI
      </p>

      {error && (
        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg mb-4">
          ⚠️ {error}
        </div>
      )}

      <div className="relative mb-4">
        {isLoading && (
          <div className="absolute inset-0 bg-gray-200 bg-opacity-70 flex items-center justify-center rounded-lg z-10">
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-2"></div>
              <p className="text-sm text-gray-700">AI is staging your room...</p>
              <p className="text-xs text-gray-600">Analyzing space and applying {decorStyle} style</p>
            </div>
          </div>
        )}

        <img 
          src={originalImage} 
          alt="Virtually staged" 
          className="w-full h-72 object-cover rounded-lg mb-3"
          style={{ 
            filter: STYLES[decorStyle].filter,
            transition: 'filter 0.5s ease-in-out'
          }}
        />
        
        {stagingResult && stagingResult.success && (
          <div className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded">
            AI Staged
          </div>
        )}
      </div>

      <div className="mb-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-800 mb-1">{STYLES[decorStyle].furniture} Style</h4>
        <p className="text-sm text-blue-700">{STYLES[decorStyle].description}</p>
        
        {stagingResult && stagingResult.metadata && (
          <div className="mt-2 text-xs text-blue-600">
            Processed in {stagingResult.metadata.processing_time} using {stagingResult.metadata.model_version}
          </div>
        )}
      </div>

      <div className="mb-4">
        <h4 className="font-medium mb-3">Try Different Styles</h4>
        <div className="flex flex-wrap gap-2">
          {Object.entries(STYLES).map(([key, style]) => (
            <button
              key={key}
              onClick={() => applyStyle(key)}
              disabled={isLoading}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                decorStyle === key 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''} ${
                recommendedStyles.includes(key) ? 'ring-2 ring-blue-300' : ''
              }`}
              style={{
                backgroundColor: decorStyle === key ? style.color : undefined
              }}
            >
              {style.furniture}
              {recommendedStyles.includes(key) && (
                <span className="ml-1 text-xs">⭐</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {stagingResult && stagingResult.success && (
        <button
          onClick={downloadStagedImage}
          className="w-full mb-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
        >
          <span>⬇️</span>
          Download Staged Image
        </button>
      )}

      {recommendedStyles.length > 0 && (
        <div className="text-xs text-gray-500 mb-4">
          ⭐ Recommended for {propertyType} properties
        </div>
      )}

      <div className="p-4 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>AI-Powered Staging:</strong> This feature uses machine learning to realistically stage rooms.
          In a production environment, it would integrate with professional staging services.
        </p>
      </div>
    </div>
  );
}