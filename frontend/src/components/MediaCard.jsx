import React from 'react';
import { Play, ZoomIn, Film, Image as ImageIcon, Volume2, Calendar, MapPin } from 'lucide-react';

export default function MediaCard({ item, onSelectMedia }) {
  const isVideo = item.mediaType === 'VIDEO';
  const isAudio = item.mediaType === 'AUDIO';

  return (
    <div 
      onClick={() => onSelectMedia(item)}
      className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-polar transition-all duration-300 group cursor-pointer flex flex-col justify-between"
    >
      <div className="relative h-48 w-full bg-slate-900 overflow-hidden">
        <img
          src={item.thumbnailUrl || item.mediaUrl}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />
        
        {/* Play/Zoom Overlay */}
        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/15 transition flex items-center justify-center">
          {isVideo ? (
            <div className="w-12 h-12 rounded-full bg-polar-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 fill-white ml-0.5" />
            </div>
          ) : isAudio ? (
            <div className="w-12 h-12 rounded-full bg-indigo-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Volume2 className="w-6 h-6 text-white" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-full bg-white/80 text-slate-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ZoomIn className="w-5 h-5" />
            </div>
          )}
        </div>

        {/* Top Badges */}
        <div className="absolute top-2.5 left-2.5 flex items-center space-x-1.5">
          <span className="bg-navy-950/80 backdrop-blur-xs text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center">
            {isVideo && <Film className="w-3 h-3 mr-1 text-sky-400" />}
            {!isVideo && !isAudio && <ImageIcon className="w-3 h-3 mr-1 text-emerald-400" />}
            {isAudio && <Volume2 className="w-3 h-3 mr-1 text-purple-400" />}
            {item.mediaType}
          </span>
          {item.resolution && (
            <span className="bg-polar-900/80 backdrop-blur-xs text-cyan-200 text-[10px] font-bold px-1.5 py-0.5 rounded">
              {item.resolution}
            </span>
          )}
        </div>

        {/* Duration badge for videos */}
        {item.duration && (
          <div className="absolute bottom-2.5 right-2.5 bg-black/80 backdrop-blur-xs text-white text-[11px] font-mono px-2 py-0.5 rounded font-semibold">
            {item.duration}
          </div>
        )}
      </div>

      <div className="p-3.5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center space-x-2 text-[11px] text-polar-600 font-semibold mb-1">
            <span>{item.region?.replace('_', ' ')}</span>
            <span>•</span>
            <span className="text-slate-500">{item.researchArea?.replace('_', ' ')}</span>
          </div>
          <h4 className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-polar-600 transition">
            {item.title}
          </h4>
          <p className="mt-1 text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
          <span className="truncate max-w-[160px]">{item.institution || 'NCPOR'}</span>
          <span>{item.year || '2026'}</span>
        </div>
      </div>
    </div>
  );
}
