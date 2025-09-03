import React from 'react';
import { PlayIcon, EyeIcon } from '@heroicons/react/24/outline';

const MusicCard = ({ music, rank, isTop5 = false }) => {
  const getYouTubeVideoId = (url) => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/i;
    const match = url?.match(regex);
    return match ? match[1] : null;
  };

  const videoId = getYouTubeVideoId(music.youtube_url);
  const thumbnailUrl = videoId 
    ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
    : 'https://via.placeholder.com/400x225?text=Video+Thumbnail';

  const formatViews = (views) => {
    if (views >= 1000000) {
      return `${(views / 1000000).toFixed(1)}M`;
    } else if (views >= 1000) {
      return `${(views / 1000).toFixed(1)}K`;
    }
    return views?.toString() || '0';
  };

  const handlePlay = () => {
    if (music.youtube_url) {
      window.open(music.youtube_url, '_blank');
    }
  };

  return (
    <div className={`bg-white rounded-lg shadow-lg overflow-hidden card-shadow-hover ${
      isTop5 ? 'border-2 border-yellow-400' : ''
    }`}>
      {/* Rank Badge for Top 5 */}
      {isTop5 && rank && (
        <div className="absolute top-4 left-4 z-10 bg-yellow-400 text-yellow-900 rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm">
          {rank}
        </div>
      )}

      {/* Thumbnail */}
      <div className="relative group">
        <img
          src={thumbnailUrl}
          alt={music.title}
          className="w-full h-48 object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/400x225?text=Video+Thumbnail';
          }}
        />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
          <button
            onClick={handlePlay}
            className="bg-red-600 text-white rounded-full p-3 opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300 hover:bg-red-700"
          >
            <PlayIcon className="h-6 w-6" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
          {music.title}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <EyeIcon className="h-4 w-4 mr-1" />
            <span>{formatViews(music.views)} visualizações</span>
          </div>
          
          {music.position && (
            <div className="text-indigo-600 font-medium">
              #{music.position}
            </div>
          )}
        </div>

        <button
          onClick={handlePlay}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors font-medium"
        >
          Assistir no YouTube
        </button>
      </div>
    </div>
  );
};

export default MusicCard; 