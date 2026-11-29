import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Filter, 
  SlidersHorizontal, 
  RotateCcw, 
  Grid, 
  List as ListIcon, 
  FileText, 
  Database, 
  BookOpen, 
  Sparkles, 
  Download, 
  Eye, 
  Calendar, 
  User, 
  ChevronLeft, 
  ChevronRight,
  Layers
} from 'lucide-react';
import api from '../services/api';
import ResearchCard from '../components/ResearchCard';

export default function RepositoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [researchData, setResearchData] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Filter states initialized from URL search params
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || '');
  const [selectedType, setSelectedType] = useState(searchParams.get('contentType') || '');
  const [selectedArea, setSelectedArea] = useState(searchParams.get('researchArea') || '');
  const [selectedYear, setSelectedYear] = useState(searchParams.get('year') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest');
  const [currentPage, setCurrentPage] = useState(0);

  const regions = [
    { label: 'All Regions', value: '' },
    { label: 'Antarctica', value: 'ANTARCTICA' },
    { label: 'Arctic', value: 'ARCTIC' },
    { label: 'Southern Ocean', value: 'SOUTHERN_OCEAN' },
    { label: 'Himalaya (Third Pole)', value: 'HIMALAYA_CRYOSPHERE' },
    { label: 'Indian Ocean', value: 'INDIAN_OCEAN' },
  ];

  const contentTypes = [
    { label: 'All Types', value: '' },
    { label: 'Expedition Reports', value: 'REPORT' },
    { label: 'Scientific Datasets', value: 'DATASET' },
    { label: 'Peer-Reviewed Publications', value: 'PUBLICATION' },
    { label: 'Research Papers', value: 'RESEARCH_PAPER' },
    { label: 'Institutional Activities', value: 'ACTIVITY' },
  ];

  const researchAreas = [
    { label: 'All Research Areas', value: '' },
    { label: 'Climate', value: 'CLIMATE' },
    { label: 'Oceanography', value: 'OCEANOGRAPHY' },
    { label: 'Glaciology', value: 'GLACIOLOGY' },
    { label: 'Marine Biology', value: 'MARINE_BIOLOGY' },
    { label: 'Atmospheric Science', value: 'ATMOSPHERIC_SCIENCE' },
    { label: 'Meteorology', value: 'METEOROLOGY' },
    { label: 'Geology', value: 'GEOLOGY' },
    { label: 'Polar Ecology', value: 'POLAR_ECOLOGY' },
  ];

  const years = ['', '2026', '2025', '2024', '2023', '2022', '2021', '2020'];

  const fetchResearch = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        size: 12,
        sort: sortBy,
      };
      if (searchQuery.trim()) params.q = searchQuery.trim();
      if (selectedRegion) params.region = selectedRegion;
      if (selectedType) params.contentType = selectedType;
      if (selectedArea) params.researchArea = selectedArea;
      if (selectedYear) params.year = selectedYear;

      const res = await api.get('/research', { params });
      setResearchData(res.data.content || []);
      setTotalElements(res.data.totalElements || 0);
      setTotalPages(res.data.totalPages || 0);
    } catch (err) {
      console.error('Error fetching repository data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResearch();
  }, [selectedRegion, selectedType, selectedArea, selectedYear, sortBy, currentPage]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setCurrentPage(0);
    fetchResearch();
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedRegion('');
    setSelectedType('');
    setSelectedArea('');
    setSelectedYear('');
    setSortBy('newest');
    setCurrentPage(0);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-polar-50 border border-polar-200/80 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-polar-600 uppercase tracking-wider">MoES / NCPOR Digital Archive</span>
          <h1 className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">Knowledge Repository</h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
            Search, filter, and access official expedition reports, observational datasets, and scientific publications from India's polar research program.
          </p>
        </div>
        <div className="flex items-center space-x-3 self-start md:self-auto shrink-0">
          <span className="bg-white border border-polar-300 text-polar-900 text-xs font-bold px-3 py-1.5 rounded-xl shadow-xs">
            {totalElements} Research Items
          </span>
        </div>
      </div>

      {/* Main Grid: Sidebar Filters + Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        {/* LEFT SIDEBAR FILTERS */}
        <aside className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-6 sticky top-20">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
              <Filter className="w-4 h-4 text-polar-600" />
              <span>Filters</span>
            </div>
            <button
              onClick={resetFilters}
              className="text-[11px] font-semibold text-slate-500 hover:text-polar-600 flex items-center transition"
            >
              <RotateCcw className="w-3 h-3 mr-1" />
              Reset All
            </button>
          </div>

          {/* Region Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Region
            </label>
            <select
              value={selectedRegion}
              onChange={(e) => { setSelectedRegion(e.target.value); setCurrentPage(0); }}
              className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-hidden focus:border-polar-500"
            >
              {regions.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>

          {/* Content Type Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Content Type
            </label>
            <select
              value={selectedType}
              onChange={(e) => { setSelectedType(e.target.value); setCurrentPage(0); }}
              className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-hidden focus:border-polar-500"
            >
              {contentTypes.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          {/* Research Area Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Research Area
            </label>
            <select
              value={selectedArea}
              onChange={(e) => { setSelectedArea(e.target.value); setCurrentPage(0); }}
              className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-hidden focus:border-polar-500"
            >
              {researchAreas.map((a) => (
                <option key={a.value} value={a.value}>{a.label}</option>
              ))}
            </select>
          </div>

          {/* Year Filter */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Year of Publication
            </label>
            <select
              value={selectedYear}
              onChange={(e) => { setSelectedYear(e.target.value); setCurrentPage(0); }}
              className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2.5 outline-hidden focus:border-polar-500"
            >
              <option value="">All Years</option>
              {years.filter(Boolean).map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          {/* Keywords / Tags info */}
          <div className="pt-2 border-t border-slate-100">
            <span className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Common Keywords
            </span>
            <div className="flex flex-wrap gap-1.5">
              {['Cryosphere', 'Albedo', 'Sea Ice', 'Bharati', 'Maitri', 'Kongsfjorden', 'Ozone'].map((kw) => (
                <button
                  key={kw}
                  onClick={() => { setSearchQuery(kw); setCurrentPage(0); }}
                  className="text-[11px] bg-slate-100 hover:bg-polar-100 hover:text-polar-800 text-slate-600 px-2 py-0.5 rounded transition"
                >
                  {kw}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* MAIN AREA */}
        <main className="lg:col-span-3 space-y-6">
          {/* Search & Sort Controls Bar */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col sm:flex-row gap-3 items-center justify-between">
            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search repository titles, keywords..."
                className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 outline-hidden focus:border-polar-500"
              />
            </form>

            <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-end">
              {/* Sort By Dropdown */}
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500 font-medium shrink-0">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => { setSortBy(e.target.value); setCurrentPage(0); }}
                  className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2 outline-hidden focus:border-polar-500"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="views">Most Viewed</option>
                  <option value="year">Year</option>
                </select>
              </div>

              {/* Grid / List View Toggle */}
              <div className="flex items-center space-x-1 border border-slate-200 rounded-lg p-1 bg-slate-50">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white shadow-xs text-polar-600' : 'text-slate-400 hover:text-slate-700'}`}
                  title="Grid View"
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white shadow-xs text-polar-600' : 'text-slate-400 hover:text-slate-700'}`}
                  title="List View"
                >
                  <ListIcon className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Results List / Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="h-80 bg-slate-100 rounded-xl animate-pulse"></div>
              ))}
            </div>
          ) : researchData.length === 0 ? (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
              <Layers className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800">No research found</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                No research records match the current filter criteria. Try clearing search keywords or resetting filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 px-4 py-2 bg-polar-600 hover:bg-polar-700 text-white font-semibold text-xs rounded-lg transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {researchData.map((item) => (
                <ResearchCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            /* List View Mode */
            <div className="space-y-4">
              {researchData.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-xs hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold">
                      <span className="bg-sky-100 text-sky-800 px-2 py-0.5 rounded">
                        {item.region?.replace('_', ' ')}
                      </span>
                      <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                        {item.contentType?.replace('_', ' ')}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">{item.researchArea?.replace('_', ' ')}</span>
                      <span className="text-slate-400">•</span>
                      <span className="text-slate-500">{item.year}</span>
                    </div>

                    <h3 
                      onClick={() => navigate(`/research/${item.id}`)}
                      className="text-base font-bold text-slate-900 hover:text-polar-600 cursor-pointer transition leading-snug"
                    >
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-600 line-clamp-1">
                      {item.description}
                    </p>

                    <div className="text-[11px] text-slate-400 flex items-center space-x-3">
                      <span>{item.author} ({item.institution || 'NCPOR'})</span>
                      <span>•</span>
                      <span className="flex items-center"><Eye className="w-3 h-3 mr-1" />{item.viewsCount} views</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                    <button
                      onClick={() => navigate(`/research/${item.id}`)}
                      className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => navigate(`/ai-studio?researchId=${item.id}`)}
                      className="px-3 py-1.5 bg-polar-600 hover:bg-polar-700 text-white font-semibold text-xs rounded-lg transition flex items-center space-x-1"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-200" />
                      <span>AI Studio</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-6 border-t border-slate-200">
              <p className="text-xs text-slate-500">
                Showing page <strong className="text-slate-800">{currentPage + 1}</strong> of{' '}
                <strong className="text-slate-800">{totalPages}</strong>
              </p>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
                  disabled={currentPage === 0}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition flex items-center"
                >
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
                  disabled={currentPage >= totalPages - 1}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 disabled:opacity-40 hover:bg-slate-50 transition flex items-center"
                >
                  Next
                  <ChevronRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
