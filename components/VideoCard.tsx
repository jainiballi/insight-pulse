
import React from 'react';
import { Video } from '../types';

interface VideoCardProps {
  video: Video;
  onClick: (video: Video) => void;
}

const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  return (
    <div 
      className="flex flex-col gap-3 cursor-pointer group mb-4"
      onClick={() => onClick(video)}
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-[#272727]">
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium">
          {video.duration}
        </span>
      </div>
      
      <div className="flex gap-3 px-1">
        <div className="flex-shrink-0">
          <img 
            src={video.channelAvatar} 
            className="w-9 h-9 rounded-full mt-0.5"
            alt={video.channelName}
          />
        </div>
        <div className="flex flex-col overflow-hidden">
          <h3 className="text-sm font-semibold line-clamp-2 text-white leading-5">
            {video.title}
          </h3>
          <p className="text-sm text-gray-400 mt-1 hover:text-white transition-colors">
            {video.channelName}
          </p>
          <div className="flex items-center text-sm text-gray-400">
            <span>{video.views}</span>
            <span className="mx-1">•</span>
            <span>{video.timestamp}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
