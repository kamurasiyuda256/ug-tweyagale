import React from 'react';
import { Lock, Play, Eye, Clock, Star, Crown } from 'lucide-react';
import { VideoContent } from '../types';
import { Button } from './Button';

interface VideoCardProps {
  video: VideoContent;
  isUnlocked: boolean;
  onUnlock: (video: VideoContent) => void;
  onPlay: (video: VideoContent) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, isUnlocked, onUnlock, onPlay }) => {
  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden shadow-xl border border-slate-700 hover:border-indigo-500/50 transition-all duration-300 group relative">
      {/* Tier Badge */}
      <div className="absolute top-3 left-3 z-10">
        {video.tier === 'VIP' ? (
          <div className="bg-gradient-to-r from-amber-500 to-yellow-600 text-white px-3 py-1 rounded-full font-bold shadow-lg text-xs flex items-center gap-1 border border-yellow-400/50">
            <Crown className="w-3 h-3 fill-current" />
            VIP
          </div>
        ) : (
          <div className="bg-slate-700/90 backdrop-blur-md text-slate-200 px-3 py-1 rounded-full font-bold shadow-lg text-xs flex items-center gap-1 border border-slate-600">
            <Star className="w-3 h-3" />
            ORDINARY
          </div>
        )}
      </div>

      {/* Thumbnail Container */}
      <div className="relative aspect-video bg-slate-900 overflow-hidden">
        <img 
          src={video.thumbnailUrl} 
          alt={video.title} 
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${!isUnlocked ? 'blur-sm opacity-50' : ''}`}
        />
        
        {/* Overlay Content */}
        <div className="absolute inset-0 flex items-center justify-center">
          {!isUnlocked ? (
            <div className="bg-slate-900/80 p-4 rounded-full backdrop-blur-md border border-slate-600">
              <Lock className="w-8 h-8 text-indigo-400" />
            </div>
          ) : (
            <button 
              onClick={() => onPlay(video)}
              className="bg-indigo-600/90 p-4 rounded-full backdrop-blur-md hover:bg-indigo-500 transition-transform hover:scale-110"
            >
              <Play className="w-8 h-8 text-white fill-current" />
            </button>
          )}
        </div>

        {/* Price Tag if locked */}
        {!isUnlocked && (
          <div className="absolute bottom-3 right-3 bg-slate-900/90 text-white px-3 py-1 rounded-lg font-mono font-bold shadow-lg text-sm border border-slate-700">
            {video.price.toLocaleString()} UGX
          </div>
        )}
      </div>

      {/* Content Info */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-white line-clamp-1">{video.title}</h3>
        </div>
        
        <p className="text-slate-400 text-sm mb-4 line-clamp-2 h-10">
          {video.description}
        </p>

        <div className="flex items-center gap-2 mb-4">
          {video.tags.map(tag => (
            <span key={tag} className="text-xs font-medium px-2 py-1 rounded bg-slate-700 text-indigo-300">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 mb-4">
          <div className="flex items-center gap-1">
            <Eye className="w-3 h-3" /> {video.views.toLocaleString()}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {new Date(video.uploadDate).toLocaleDateString()}
          </div>
        </div>

        {!isUnlocked ? (
          <Button 
            onClick={() => onUnlock(video)} 
            className={`w-full ${video.tier === 'VIP' ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-500/20' : ''}`}
          >
            Unlock {video.tier} Group
          </Button>
        ) : (
          <Button 
            onClick={() => onPlay(video)} 
            variant="secondary"
            className="w-full"
          >
            Watch Now
          </Button>
        )}
      </div>
    </div>
  );
};