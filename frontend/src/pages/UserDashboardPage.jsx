import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Bookmark, 
  GraduationCap, 
  Award, 
  Sparkles, 
  FileText, 
  CheckCircle2, 
  Clock, 
  RefreshCw, 
  Trash2, 
  BookOpen, 
  ExternalLink,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ResearchCard from '../components/ResearchCard';

export default function UserDashboardPage() {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('bookmarks');
  const [bookmarks, setBookmarks] = useState([]);
  const [quizAttempts, setQuizAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async () => {
    try {
      setLoading(true);
      const [bookmarksRes, attemptsRes] = await Promise.all([
        api.get('/user/bookmarks'),
        api.get('/quiz/attempts')
      ]);

      setBookmarks(bookmarksRes.data || []);
      setQuizAttempts(attemptsRes.data || []);
    } catch (err) {
      console.error('Error fetching user data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login');
      return;
    }
    if (isAuthenticated) {
      fetchUserData();
    }
  }, [isAuthenticated, authLoading]);

  const handleBookmarkRemoved = (removedId) => {
    setBookmarks(prev => prev.filter(b => b.id !== removedId));
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <RefreshCw className="w-10 h-10 text-polar-600 animate-spin mb-3" />
        <p className="text-slate-600 font-medium">Loading your Polar Science dashboard...</p>
      </div>
    );
  }

  // Calculate stats
  const totalQuizzesTaken = quizAttempts.length;
  const passedQuizzes = quizAttempts.filter(q => q.percentage >= 60).length;
  const avgScore = totalQuizzesTaken > 0
    ? Math.round(quizAttempts.reduce((acc, q) => acc + (q.percentage || 0), 0) / totalQuizzesTaken)
    : 0;

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* User Profile Banner */}
        <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-polar-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-polar-900/60">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-polar-600 to-sky-400 text-white flex items-center justify-center font-black text-2xl shadow-polar">
              {user?.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-2xl font-black tracking-tight">{user?.fullName || user?.username}</h1>
                <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-bold px-2 py-0.5 rounded border border-cyan-500/30 uppercase">
                  {user?.role?.replace('ROLE_', '')}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">{user?.email}</p>
              <p className="text-xs text-slate-400 mt-1">
                {user?.institution ? `${user.institution} • ` : ''}{user?.designation || 'Polar Science Learner'}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 bg-white/5 p-3 rounded-2xl border border-white/10">
            <div className="text-center px-3 border-r border-white/10">
              <span className="block text-xl font-bold text-cyan-300">{bookmarks.length}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Bookmarks</span>
            </div>
            <div className="text-center px-3 border-r border-white/10">
              <span className="block text-xl font-bold text-indigo-300">{totalQuizzesTaken}</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Quizzes</span>
            </div>
            <div className="text-center px-3">
              <span className="block text-xl font-bold text-emerald-300">{avgScore}%</span>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">Avg Score</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-slate-200">
          <nav className="flex space-x-6">
            <button
              onClick={() => setActiveTab('bookmarks')}
              className={`pb-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition ${
                activeTab === 'bookmarks'
                  ? 'border-polar-600 text-polar-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Saved Bookmarks ({bookmarks.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('quizzes')}
              className={`pb-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition ${
                activeTab === 'quizzes'
                  ? 'border-polar-600 text-polar-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Quiz Attempts & Badges ({quizAttempts.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('pathways')}
              className={`pb-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition ${
                activeTab === 'pathways'
                  ? 'border-polar-600 text-polar-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Smart Education Pathways</span>
            </button>
          </nav>
        </div>

        {/* TAB 1: SAVED BOOKMARKS */}
        {activeTab === 'bookmarks' && (
          <div>
            {bookmarks.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-xs max-w-md mx-auto my-8">
                <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-3">
                  <Bookmark className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-800">No bookmarks saved yet</h3>
                <p className="text-xs text-slate-500 mt-1 mb-5">
                  Browse the scientific repository to save expedition reports, ice core datasets, and publications for quick reference.
                </p>
                <Link
                  to="/repository"
                  className="px-4 py-2 bg-polar-600 hover:bg-polar-700 text-white rounded-xl text-xs font-semibold shadow-xs transition inline-flex items-center space-x-1"
                >
                  <span>Explore Repository</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookmarks.map((item) => (
                  <ResearchCard
                    key={item.id}
                    item={item}
                    initialBookmarked={true}
                    onBookmarkToggle={() => handleBookmarkRemoved(item.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: QUIZ ATTEMPTS & BADGES */}
        {activeTab === 'quizzes' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-navy-950">Quiz History & Assessment Records</h2>
                <p className="text-xs text-slate-500">Your test performance on polar science topics</p>
              </div>
              <Link
                to="/learn"
                className="text-xs font-semibold text-polar-600 hover:text-polar-800 flex items-center space-x-1"
              >
                <span>Take More Quizzes</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {quizAttempts.length === 0 ? (
              <div className="py-12 text-center text-slate-500">
                <Award className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">No quizzes attempted yet</p>
                <p className="text-xs text-slate-400 mt-1 mb-4">Test your polar knowledge and earn badges!</p>
                <Link
                  to="/learn"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-xl transition inline-block"
                >
                  Browse Available Quizzes
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Quiz Title</th>
                      <th className="py-3 px-4">Score</th>
                      <th className="py-3 px-4">Percentage</th>
                      <th className="py-3 px-4">Result</th>
                      <th className="py-3 px-4">Date Attempted</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {quizAttempts.map((attempt) => {
                      const isPassed = attempt.percentage >= 60;
                      return (
                        <tr key={attempt.id} className="hover:bg-slate-50/70 transition">
                          <td className="py-3.5 px-4 font-semibold text-navy-950">
                            {attempt.quiz?.title || `Quiz Assessment #${attempt.quiz?.id || attempt.id}`}
                          </td>
                          <td className="py-3.5 px-4 font-mono font-medium text-slate-700">
                            {attempt.score} / {attempt.totalQuestions}
                          </td>
                          <td className="py-3.5 px-4 font-bold">
                            <span className={isPassed ? 'text-emerald-600' : 'text-rose-600'}>
                              {attempt.percentage}%
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                              isPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                            }`}>
                              {isPassed ? 'PASSED' : 'RETRY NEEDED'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-500">
                            {attempt.attemptedAt ? new Date(attempt.attemptedAt).toLocaleDateString() : 'Recent'}
                          </td>
                          <td className="py-3.5 px-4 text-right">
                            <Link
                              to={`/quiz/${attempt.quiz?.id || 1}`}
                              className="text-polar-600 hover:text-polar-800 font-semibold"
                            >
                              Retake Quiz &rarr;
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: SMART EDUCATION PATHWAYS */}
        {activeTab === 'pathways' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Beginner */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-300 transition">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold mb-4">
                  01
                </div>
                <h3 className="text-base font-bold text-navy-950 mb-1">Polar Science Foundations</h3>
                <p className="text-xs text-slate-500 mb-4">
                  Introduction to Antarctica, the Arctic, and India's polar research stations (Dakshin Gangotri, Maitri, Bharati, Himadri).
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded">Beginner</span>
                  <Link to="/learn" className="text-xs font-semibold text-polar-600 hover:underline">
                    View Modules &rarr;
                  </Link>
                </div>
              </div>

              {/* Intermediate */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-cyan-300 transition">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold mb-4">
                  02
                </div>
                <h3 className="text-base font-bold text-navy-950 mb-1">Cryosphere & Climate Dynamics</h3>
                <p className="text-xs text-slate-500 mb-4">
                  Study ice core paleoclimatology, glacier mass balance, and Southern Ocean teleconnections to the Indian Monsoon.
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs text-cyan-700 font-semibold bg-cyan-50 px-2 py-0.5 rounded">Intermediate</span>
                  <Link to="/learn" className="text-xs font-semibold text-polar-600 hover:underline">
                    View Modules &rarr;
                  </Link>
                </div>
              </div>

              {/* Advanced */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs hover:border-purple-300 transition">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold mb-4">
                  03
                </div>
                <h3 className="text-base font-bold text-navy-950 mb-1">Polar Geophysics & AI Analytics</h3>
                <p className="text-xs text-slate-500 mb-4">
                  Analyze satellite synthetic aperture radar (SAR), ice shelf calving dynamics, and AI scientific summarization.
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <span className="text-xs text-purple-700 font-semibold bg-purple-50 px-2 py-0.5 rounded">Advanced</span>
                  <Link to="/learn" className="text-xs font-semibold text-polar-600 hover:underline">
                    View Modules &rarr;
                  </Link>
                </div>
              </div>

            </div>

            {/* AI Dissemination Shortcut */}
            <div className="bg-gradient-to-r from-polar-900 to-navy-950 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center border border-cyan-500/30">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold">Try the AI Polar Science Studio</h4>
                  <p className="text-xs text-slate-300">
                    Transform dense expedition reports into social media visual cards, classroom notes & quizzes.
                  </p>
                </div>
              </div>
              <Link
                to="/ai-studio"
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-polar-500 text-white text-xs font-bold rounded-xl shadow-md hover:from-cyan-400 hover:to-polar-400 transition shrink-0"
              >
                Launch AI Studio &rarr;
              </Link>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
