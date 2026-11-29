import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Search, 
  FileText, 
  Image, 
  GraduationCap, 
  Filter, 
  ArrowRight,
  Compass,
  AlertCircle,
  Loader2
} from 'lucide-react';
import api from '../services/api';
import ResearchCard from '../components/ResearchCard';
import MediaCard from '../components/MediaCard';
import LearningCard from '../components/LearningCard';

export default function SearchResultsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  
  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState('ALL');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [results, setResults] = useState({
    research: [],
    media: [],
    learning: [],
    totalResults: 0
  });

  const fetchSearchResults = async (searchQuery) => {
    if (!searchQuery.trim()) {
      setResults({ research: [], media: [], learning: [], totalResults: 0 });
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await api.get('/search', {
        params: { q: searchQuery }
      });
      setResults({
        research: res.data.research || [],
        media: res.data.media || [],
        learning: res.data.learning || [],
        totalResults: res.data.totalResults || 0
      });
    } catch (err) {
      console.error('Search error:', err);
      setError('Unable to fetch search results. Please check your network or backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const q = searchParams.get('q') || '';
    setQuery(q);
    fetchSearchResults(q);
  }, [searchParams]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    }
  };

  const sampleKeywords = [
    'Antarctica',
    'Himadri',
    'Maitri',
    'Bharti',
    'Southern Ocean',
    'Ice Core',
    'Glacier',
    'Penguin',
    'Climate Change'
  ];

  const totalResearch = results.research.length;
  const totalMedia = results.media.length;
  const totalLearning = results.learning.length;
  const grandTotal = totalResearch + totalMedia + totalLearning;

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search Header & Search Box */}
        <div className="bg-gradient-to-r from-navy-900 via-navy-950 to-polar-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl mb-8 border border-polar-900/50">
          <div className="max-w-3xl">
            <div className="flex items-center space-x-2 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-2">
              <Compass className="w-4 h-4" />
              <span>Unified Polar Science Search Engine</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-4">
              Explore Across Repository, Media & Education
            </h1>

            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search expeditions, ice core data, polar stations, aurora, marine biology..."
                className="w-full pl-11 pr-28 py-3.5 bg-white/10 hover:bg-white/15 focus:bg-white text-white focus:text-navy-900 placeholder-slate-400 rounded-xl border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400 transition shadow-inner text-sm sm:text-base"
              />
              <button
                type="submit"
                className="absolute right-2 px-4 py-2 bg-gradient-to-r from-polar-600 to-cyan-500 hover:from-polar-500 hover:to-cyan-400 text-white font-medium rounded-lg text-sm shadow-md transition"
              >
                Search
              </button>
            </form>

            {/* Keyword Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-2">
              <span className="text-xs text-slate-400 font-medium">Popular queries:</span>
              {sampleKeywords.map((kw) => (
                <button
                  key={kw}
                  type="button"
                  onClick={() => {
                    setQuery(kw);
                    setSearchParams({ q: kw });
                  }}
                  className="text-xs bg-white/10 hover:bg-white/20 text-slate-200 px-2.5 py-1 rounded-full border border-white/10 transition"
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Metadata & Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 mb-6 gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              {searchParams.get('q') ? (
                <>Search results for <span className="text-polar-700">"{searchParams.get('q')}"</span></>
              ) : (
                'All Search Results'
              )}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              Found <span className="font-semibold text-slate-700">{grandTotal}</span> matches across all scientific repositories
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex items-center space-x-1 bg-slate-200/80 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'ALL'
                  ? 'bg-white text-navy-950 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All ({grandTotal})
            </button>
            <button
              onClick={() => setActiveTab('RESEARCH')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'RESEARCH'
                  ? 'bg-white text-polar-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Research ({totalResearch})</span>
            </button>
            <button
              onClick={() => setActiveTab('MEDIA')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'MEDIA'
                  ? 'bg-white text-cyan-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Image className="w-3.5 h-3.5" />
              <span>Media ({totalMedia})</span>
            </button>
            <button
              onClick={() => setActiveTab('LEARN')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'LEARN'
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Learning ({totalLearning})</span>
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-20 flex flex-col items-center justify-center text-slate-500">
            <Loader2 className="w-10 h-10 text-polar-600 animate-spin mb-4" />
            <p className="text-sm font-medium">Scanning polar science archives...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl flex items-center space-x-3 mb-6">
            <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && grandTotal === 0 && (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-xs my-8 max-w-lg mx-auto">
            <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400 mb-4">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">No matches found</h3>
            <p className="text-sm text-slate-500 mb-6">
              We couldn't find any scientific datasets, media, or learning resources matching your query.
            </p>
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Try searching for</p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Antarctica', 'Himadri', 'Ice Core', 'Southern Ocean', 'Glacier'].map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setQuery(s);
                      setSearchParams({ q: s });
                    }}
                    className="text-xs bg-polar-50 hover:bg-polar-100 text-polar-700 px-3 py-1.5 rounded-full border border-polar-200 transition"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Results Container */}
        {!loading && !error && grandTotal > 0 && (
          <div className="space-y-12">
            
            {/* Section 1: Research Reports & Datasets */}
            {(activeTab === 'ALL' || activeTab === 'RESEARCH') && totalResearch > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-6 bg-polar-600 rounded-full"></span>
                    <h3 className="text-lg font-bold text-navy-950">
                      Research Papers, Reports & Datasets ({totalResearch})
                    </h3>
                  </div>
                  <Link
                    to="/repository"
                    className="text-xs font-semibold text-polar-600 hover:text-polar-800 flex items-center space-x-1"
                  >
                    <span>Browse All Repository</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.research.map((item) => (
                    <ResearchCard key={item.id} item={item} />
                  ))}
                </div>
              </div>
            )}

            {/* Section 2: Media Assets (Photos & Videos) */}
            {(activeTab === 'ALL' || activeTab === 'MEDIA') && totalMedia > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-6 bg-cyan-600 rounded-full"></span>
                    <h3 className="text-lg font-bold text-navy-950">
                      Polar Media Gallery ({totalMedia})
                    </h3>
                  </div>
                  <Link
                    to="/media"
                    className="text-xs font-semibold text-cyan-600 hover:text-cyan-800 flex items-center space-x-1"
                  >
                    <span>View Media Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {results.media.map((media) => (
                    <MediaCard key={media.id} media={media} />
                  ))}
                </div>
              </div>
            )}

            {/* Section 3: Educational Modules */}
            {(activeTab === 'ALL' || activeTab === 'LEARN') && totalLearning > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-2.5 h-6 bg-indigo-600 rounded-full"></span>
                    <h3 className="text-lg font-bold text-navy-950">
                      Smart Education & Learning Modules ({totalLearning})
                    </h3>
                  </div>
                  <Link
                    to="/learn"
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1"
                  >
                    <span>Go to Smart Education</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.learning.map((lesson) => (
                    <LearningCard key={lesson.id} resource={lesson} />
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
