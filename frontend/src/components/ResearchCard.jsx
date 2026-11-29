import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  FileText, 
  Database, 
  BookOpen, 
  Sparkles, 
  Eye, 
  Download, 
  Bookmark, 
  Calendar, 
  User, 
  MapPin 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function ResearchCard({ item, initialBookmarked = false, onBookmarkToggle }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);

  const handleBookmarkClick = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      setBookmarkLoading(true);
      const res = await api.post(`/user/bookmarks/${item.id}/toggle`);
      setBookmarked(res.data.bookmarked);
      if (onBookmarkToggle) onBookmarkToggle(item.id, res.data.bookmarked);
    } catch (err) {
      console.error('Bookmark toggle error:', err);
    } finally {
      setBookmarkLoading(false);
    }
  };

  const getRegionBadge = (region) => {
    switch (region) {
      case 'ANTARCTICA':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'ARCTIC':
        return 'bg-cyan-100 text-cyan-800 border-cyan-200';
      case 'SOUTHERN_OCEAN':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'HIMALAYA_CRYOSPHERE':
        return 'bg-teal-100 text-teal-800 border-teal-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'DATASET':
        return <Database className="w-3.5 h-3.5 mr-1 text-emerald-600" />;
      case 'REPORT':
        return <FileText className="w-3.5 h-3.5 mr-1 text-polar-600" />;
      case 'PUBLICATION':
      case 'RESEARCH_PAPER':
        return <BookOpen className="w-3.5 h-3.5 mr-1 text-purple-600" />;
      default:
        return <FileText className="w-3.5 h-3.5 mr-1 text-slate-600" />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200/90 shadow-xs hover:shadow-polar transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1">
      {/* Thumbnail or Top Banner */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <img
          src={item.thumbnailUrl || 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=600&q=80'}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10"></div>
        
        {/* Region & Type Pills */}
        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border shadow-xs ${getRegionBadge(item.region)}`}>
            {item.region?.replace('_', ' ')}
          </span>
          <span className="bg-white/90 backdrop-blur-xs text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs flex items-center">
            {getTypeIcon(item.contentType)}
            {item.contentType?.replace('_', ' ')}
          </span>
        </div>

        {/* Bookmark Button */}
        <button
          onClick={handleBookmarkClick}
          disabled={bookmarkLoading}
          className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-white/85 hover:bg-white text-slate-700 shadow-xs backdrop-blur-xs transition z-10"
          title={bookmarked ? 'Remove Bookmark' : 'Bookmark this research'}
        >
          <Bookmark className={`w-4 h-4 ${bookmarked ? 'text-amber-500 fill-amber-500' : 'text-slate-600'}`} />
        </button>

        {/* Year & Research Area */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 flex justify-between items-center text-[11px] text-white/90">
          <span className="font-semibold bg-navy-950/70 px-2 py-0.5 rounded backdrop-blur-xs">
            {item.researchArea?.replace('_', ' ')}
          </span>
          <span className="flex items-center font-medium bg-navy-950/70 px-2 py-0.5 rounded backdrop-blur-xs">
            <Calendar className="w-3 h-3 mr-1" />
            {item.year}
          </span>
        </div>
      </div>

      {/* Content Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/research/${item.id}`} className="block">
            <h3 className="text-base font-bold text-slate-900 group-hover:text-polar-600 transition line-clamp-2 leading-snug">
              {item.title}
            </h3>
          </Link>
          <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {item.description}
          </p>
        </div>

        {/* Meta details */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-3">
            <span className="truncate max-w-[170px] flex items-center" title={item.author}>
              <User className="w-3 h-3 mr-1 text-slate-400 shrink-0" />
              {item.author || 'NCPOR Scientist'}
            </span>
            <div className="flex items-center space-x-2 text-slate-400 shrink-0">
              <span className="flex items-center"><Eye className="w-3 h-3 mr-0.5" />{item.viewsCount || 0}</span>
              <span className="flex items-center"><Download className="w-3 h-3 mr-0.5" />{item.downloadsCount || 0}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <Link
              to={`/research/${item.id}`}
              className="w-full text-center py-1.5 px-2 bg-slate-50 hover:bg-polar-50 hover:text-polar-700 text-slate-700 font-semibold text-xs rounded-lg border border-slate-200 transition"
            >
              View Details
            </Link>
            <button
              onClick={() => navigate(`/ai-studio?researchId=${item.id}`)}
              className="w-full flex items-center justify-center py-1.5 px-2 bg-polar-600 hover:bg-polar-700 text-white font-semibold text-xs rounded-lg shadow-xs transition space-x-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-200" />
              <span>AI Studio</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
