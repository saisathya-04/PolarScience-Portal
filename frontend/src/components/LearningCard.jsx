import React from 'react';
import { BookOpen, Clock, ArrowRight, Lightbulb, Compass, Award } from 'lucide-react';

export default function LearningCard({ item, onSelectLesson }) {
  const getLevelBadge = (lvl) => {
    switch (lvl) {
      case 'BEGINNER':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'INTERMEDIATE':
        return 'bg-sky-100 text-sky-800 border-sky-200';
      case 'ADVANCED':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs hover:shadow-polar transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:-translate-y-1">
      {/* Thumbnail */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-900">
        <img
          src={item.thumbnailUrl || 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80'}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

        {/* Level & Category badges */}
        <div className="absolute top-2.5 left-2.5 flex items-center space-x-1.5 z-10">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border shadow-xs ${getLevelBadge(item.level)}`}>
            {item.level}
          </span>
          <span className="bg-navy-950/80 backdrop-blur-xs text-cyan-200 text-[10px] font-bold px-2 py-0.5 rounded-md">
            {item.category?.replace('_', ' ')}
          </span>
        </div>

        {/* Read time */}
        <div className="absolute bottom-2.5 left-2.5 flex items-center text-[11px] text-white/90 font-medium">
          <Clock className="w-3.5 h-3.5 mr-1 text-sky-300" />
          <span>{item.readTimeMinutes || 5} min read</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-slate-900 group-hover:text-polar-600 transition line-clamp-2 leading-snug">
            {item.title}
          </h3>
          <p className="mt-2 text-xs text-slate-600 line-clamp-2 leading-relaxed">
            {item.summary}
          </p>

          {item.didYouKnow && (
            <div className="mt-3 p-2.5 bg-amber-50/80 border border-amber-200/60 rounded-lg flex items-start space-x-2">
              <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-[11px] text-amber-900 line-clamp-2 leading-relaxed">
                <strong className="font-semibold text-amber-950">Did you know?</strong> {item.didYouKnow.replace('Did you know? ', '')}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 font-medium">
            {item.region?.replace('_', ' ') || 'Antarctica'}
          </span>
          <button
            onClick={() => onSelectLesson(item)}
            className="flex items-center space-x-1 text-xs font-bold text-polar-600 hover:text-polar-700 transition group-hover:translate-x-0.5"
          >
            <span>Read Lesson</span>
            <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
