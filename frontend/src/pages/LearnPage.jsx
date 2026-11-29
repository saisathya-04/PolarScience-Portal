import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  BookOpen, 
  Lightbulb, 
  CheckCircle, 
  Clock, 
  HelpCircle, 
  Film, 
  ArrowRight, 
  X, 
  Sparkles,
  Award
} from 'lucide-react';
import api from '../services/api';
import LearningCard from '../components/LearningCard';

export default function LearnPage() {
  const [resources, setResources] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ALL'); // ALL, STUDENT_RESOURCE, SIMPLIFIED_RESEARCH, QUIZZES, LEARNING_VIDEO
  const [activeLevel, setActiveLevel] = useState('ALL'); // ALL, BEGINNER, INTERMEDIATE, ADVANCED
  const [selectedLesson, setSelectedLesson] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [learnRes, quizRes] = await Promise.all([
          api.get('/learning?size=20'),
          api.get('/quiz'),
        ]);
        setResources(learnRes.data.content || []);
        setQuizzes(quizRes.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredResources = resources.filter((item) => {
    const matchCategory = activeTab === 'ALL' || item.category === activeTab;
    const matchLevel = activeLevel === 'ALL' || item.level === activeLevel;
    return matchCategory && matchLevel;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-navy-950 via-polar-900 to-navy-900 text-white rounded-3xl p-8 sm:p-10 shadow-frost border border-polar-800">
        <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-3 py-1 rounded-full border border-emerald-400/30 mb-2">
          <GraduationCap className="w-4 h-4 text-emerald-400" />
          <span>Smart Education & Polar Science Outreach</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white">Learn & Explore</h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
          From school students discovering the magic of polar ice to university scholars investigating deep ocean circulation—explore simplified scientific lessons, learning paths, and interactive quizzes.
        </p>

        {/* Learning Paths Selector */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Learning Paths:</span>
          {[
            { id: 'ALL', label: 'All Levels' },
            { id: 'BEGINNER', label: '🌱 Beginner (Schools & Kids)' },
            { id: 'INTERMEDIATE', label: '🌿 Intermediate (Colleges)' },
            { id: 'ADVANCED', label: '🌳 Advanced (Geosciences)' },
          ].map((lvl) => (
            <button
              key={lvl.id}
              onClick={() => setActiveLevel(lvl.id)}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition ${
                activeLevel === lvl.id
                  ? 'bg-sky-400 text-navy-950 shadow-xs'
                  : 'bg-white/10 text-white hover:bg-white/20'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category Tabs Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-2 shadow-xs flex flex-wrap gap-2">
        {[
          { id: 'ALL', label: 'All Resources', icon: BookOpen },
          { id: 'SIMPLIFIED_RESEARCH', label: 'Simplified Research', icon: Sparkles },
          { id: 'STUDENT_RESOURCE', label: 'Student Resources', icon: GraduationCap },
          { id: 'QUIZZES', label: 'Interactive Quizzes', icon: HelpCircle },
          { id: 'LEARNING_VIDEO', label: 'Learning Videos', icon: Film },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-bold transition ${
                active
                  ? 'bg-polar-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Special Feature: Interactive Polar Quizzes Shelf (if tab is ALL or QUIZZES) */}
      {(activeTab === 'ALL' || activeTab === 'QUIZZES') && quizzes.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-navy-900 flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>Test Your Polar Knowledge</span>
            </h2>
            <span className="text-xs text-slate-500 font-medium">Earn completion scores</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quizzes.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-polar transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold mb-2">
                    <span className="bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">
                      {quiz.targetAudience?.replace('_', ' ')}
                    </span>
                    <span className="bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                      {quiz.difficulty}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {quiz.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-2 line-clamp-2">
                    {quiz.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">
                    {quiz.questions?.length || 5} Questions
                  </span>
                  <Link
                    to={`/quiz/${quiz.id}`}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-polar-600 hover:bg-polar-700 text-white text-xs font-bold rounded-lg shadow-xs transition"
                  >
                    <span>Take Quiz</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Educational Lessons Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-navy-900">
          Featured Educational Lessons & Guides
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="h-72 bg-slate-100 rounded-2xl animate-pulse"></div>
            ))}
          </div>
        ) : filteredResources.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
            <GraduationCap className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No resources found</h3>
            <p className="text-xs text-slate-500 mt-1">Try resetting the difficulty level or category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((item) => (
              <LearningCard
                key={item.id}
                item={item}
                onSelectLesson={(lesson) => setSelectedLesson(lesson)}
              />
            ))}
          </div>
        )}
      </div>

      {/* LESSON READER MODAL */}
      {selectedLesson && (
        <div className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[85vh] overflow-y-auto border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <div className="flex items-center space-x-2 text-xs font-bold text-polar-600 mb-1">
                  <span>{selectedLesson.category?.replace('_', ' ')}</span>
                  <span>•</span>
                  <span>{selectedLesson.level}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-navy-900 leading-snug">
                  {selectedLesson.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedLesson(null)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Lesson Body */}
            <div className="space-y-6 text-slate-800 text-sm leading-relaxed">
              {/* Summary */}
              <div className="bg-polar-50 p-4 rounded-xl border border-polar-100 font-medium text-polar-950 text-xs sm:text-sm">
                {selectedLesson.summary}
              </div>

              {/* Full Content */}
              <div className="whitespace-pre-line leading-relaxed text-slate-700">
                {selectedLesson.fullContent}
              </div>

              {/* Key Points */}
              {selectedLesson.keyPoints && (
                <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Key Points to Remember
                  </h4>
                  <div className="whitespace-pre-line text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {selectedLesson.keyPoints}
                  </div>
                </div>
              )}

              {/* Did you know callout */}
              {selectedLesson.didYouKnow && (
                <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 flex items-start space-x-3 text-xs sm:text-sm text-amber-950">
                  <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="font-bold">Did you know? </strong>
                    {selectedLesson.didYouKnow.replace('Did you know? ', '')}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-400">Published by NCPOR Outreach Unit</span>
              <button
                onClick={() => setSelectedLesson(null)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition"
              >
                Close Lesson
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
