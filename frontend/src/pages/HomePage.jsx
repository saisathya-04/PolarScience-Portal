import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Sparkles, 
  FileText, 
  Image, 
  GraduationCap, 
  Compass, 
  Database, 
  ArrowRight, 
  TrendingUp, 
  Globe, 
  Thermometer, 
  Layers, 
  CloudRain, 
  Fish, 
  Wind, 
  Mountain,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import api from '../services/api';
import ResearchCard from '../components/ResearchCard';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredResearch, setFeaturedResearch] = useState([]);
  const [latestResearch, setLatestResearch] = useState([]);
  const [stats, setStats] = useState({
    reports: 245,
    datasets: 128,
    papers: 316,
    photos: 2450,
    videos: 184
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [featRes, lateRes] = await Promise.all([
          api.get('/research/featured'),
          api.get('/research/latest'),
        ]);
        setFeaturedResearch(featRes.data);
        setLatestResearch(lateRes.data);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const researchAreas = [
    { name: 'Climate', key: 'CLIMATE', icon: Thermometer, color: 'bg-blue-50 text-blue-700 border-blue-200' },
    { name: 'Oceanography', key: 'OCEANOGRAPHY', icon: Globe, color: 'bg-cyan-50 text-cyan-700 border-cyan-200' },
    { name: 'Glaciology', key: 'GLACIOLOGY', icon: Layers, color: 'bg-sky-50 text-sky-700 border-sky-200' },
    { name: 'Marine Biology', key: 'MARINE_BIOLOGY', icon: Fish, color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    { name: 'Atmospheric Science', key: 'ATMOSPHERIC_SCIENCE', icon: CloudRain, color: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
    { name: 'Meteorology', key: 'METEOROLOGY', icon: Wind, color: 'bg-teal-50 text-teal-700 border-teal-200' },
    { name: 'Geology', key: 'GEOLOGY', icon: Mountain, color: 'bg-stone-50 text-stone-700 border-stone-200' },
    { name: 'Polar Ecology', key: 'POLAR_ECOLOGY', icon: Compass, color: 'bg-violet-50 text-violet-700 border-violet-200' },
  ];

  const polarRegions = [
    {
      name: 'Antarctica',
      key: 'ANTARCTICA',
      subtitle: 'Bharati & Maitri Stations (East Antarctica)',
      image: 'https://images.unsplash.com/photo-1517411032315-54ef2cb783bb?auto=format&fit=crop&w=800&q=80',
      description: 'The vast frozen continent holding 90% of Earth’s ice and 61% of its freshwater reserve.'
    },
    {
      name: 'Arctic',
      key: 'ARCTIC',
      subtitle: 'Himadri Station (Ny-Ålesund, Svalbard)',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      description: 'The northern high-latitude sea ice realm undergoing rapid climate amplification.'
    },
    {
      name: 'Southern Ocean',
      key: 'SOUTHERN_OCEAN',
      subtitle: 'Circumpolar Deep Water & ACC',
      image: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80',
      description: 'The unbroken oceanic engine regulating global heat, nutrients, and carbon sequestration.'
    },
    {
      name: 'Himalaya (Third Pole)',
      key: 'HIMALAYA_CRYOSPHERE',
      subtitle: 'Himansh Station (Chandra Basin, 4080m)',
      image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
      description: 'The monumental mountain water towers sustaining downstream river systems for 1.5B people.'
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-polar-hero-pattern text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8 border-b border-polar-900">
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-900/50 to-navy-950/90 pointer-events-none"></div>

        <div className="relative max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center space-x-2 bg-polar-900/80 border border-sky-400/30 px-3.5 py-1.5 rounded-full text-xs text-sky-200 backdrop-blur-md shadow-glow">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
            <span className="font-semibold tracking-wide uppercase">India's Polar Science Knowledge & Media Portal</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight">
            Explore. Learn. <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-200">Protect.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Discover expedition reports, scientific datasets, peer-reviewed publications, 4K media, and AI-powered educational transformations from India's polar science ecosystem.
          </p>

          {/* Large Hero Search Bar */}
          <form onSubmit={handleSearchSubmit} className="max-w-3xl mx-auto pt-4">
            <div className="relative flex items-center shadow-frost rounded-2xl bg-white p-2 border border-slate-200">
              <Search className="w-6 h-6 text-polar-500 ml-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for reports, datasets, publications, photos, videos..."
                className="w-full px-4 py-3 text-base text-slate-900 outline-hidden placeholder:text-slate-400 font-medium"
              />
              <button
                type="submit"
                className="bg-polar-600 hover:bg-polar-700 text-white font-bold px-6 py-3 rounded-xl transition shadow-md shrink-0 flex items-center space-x-1.5"
              >
                <span>Search</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Quick search tags */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-300">
              <span className="text-slate-400">Try searching:</span>
              {[
                'Antarctic temperature',
                'Sea ice and climate',
                'Bharati Station',
                'Kongsfjorden IndARC',
                'Himadri aerosol'
              ].map((term) => (
                <button
                  type="button"
                  key={term}
                  onClick={() => {
                    setSearchQuery(term);
                    navigate(`/search?q=${encodeURIComponent(term)}`);
                  }}
                  className="bg-white/10 hover:bg-white/20 text-sky-200 px-2.5 py-1 rounded-md border border-white/10 transition"
                >
                  {term}
                </button>
              ))}
            </div>
          </form>

          {/* Live Platform Stats */}
          <div className="pt-10 grid grid-cols-2 sm:grid-cols-5 gap-4 max-w-4xl mx-auto text-center border-t border-slate-800/80 mt-10">
            <div>
              <p className="text-2xl sm:text-3xl font-black text-sky-300">245+</p>
              <p className="text-xs text-slate-400 mt-0.5">Expedition Reports</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-cyan-300">128+</p>
              <p className="text-xs text-slate-400 mt-0.5">Scientific Datasets</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-teal-300">316+</p>
              <p className="text-xs text-slate-400 mt-0.5">Research Papers</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-black text-blue-300">2,450+</p>
              <p className="text-xs text-slate-400 mt-0.5">Archived Photos</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-2xl sm:text-3xl font-black text-indigo-300">184+</p>
              <p className="text-xs text-slate-400 mt-0.5">Polar 4K Videos</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOUR CORE FEATURE CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h2 className="text-xs font-bold text-polar-600 tracking-wider uppercase">Unified Portal Architecture</h2>
          <p className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">
            Research → Knowledge → Education → Outreach
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Card 1: Knowledge Repository */}
          <Link
            to="/repository"
            className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-polar transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-polar-50 text-polar-600 flex items-center justify-center mb-4 group-hover:bg-polar-600 group-hover:text-white transition-colors">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 group-hover:text-polar-600 transition">
                Knowledge Repository
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Search, filter, and download 40+ years of expedition reports, calibrated datasets, and peer-reviewed polar publications.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-bold text-polar-600 group-hover:translate-x-1 transition-transform">
              <span>Explore Repository</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </Link>

          {/* Card 2: Media Gallery */}
          <Link
            to="/media"
            className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-polar transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4 group-hover:bg-sky-600 group-hover:text-white transition-colors">
                <Image className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 group-hover:text-sky-600 transition">
                Media Gallery
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                High-resolution photographs, 4K expedition documentaries, and audio recordings from Antarctica, the Arctic, and Southern Ocean.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-bold text-sky-600 group-hover:translate-x-1 transition-transform">
              <span>View Gallery</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </Link>

          {/* Card 3: Learn & Explore */}
          <Link
            to="/learn"
            className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-polar transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 group-hover:text-emerald-600 transition">
                Learn & Explore
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Simplified scientific resources, learning paths for schools and colleges, polar trivia, and interactive quizzes.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition-transform">
              <span>Start Learning</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </Link>

          {/* Card 4: AI Content Studio */}
          <Link
            to="/ai-studio"
            className="group bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-polar transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden"
          >
            <div className="absolute top-3 right-3">
              <span className="bg-gradient-to-r from-cyan-500 to-polar-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs">
                AI Powered
              </span>
            </div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-polar-500 to-sky-400 text-white flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-navy-900 group-hover:text-polar-600 transition">
                AI Content Studio
              </h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Transform complex research into executive summaries, student explanations, articles, quizzes, and social media posts.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-bold text-polar-600 group-hover:translate-x-1 transition-transform">
              <span>Open AI Studio</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Research Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-3 border-b border-slate-200">
          <div>
            <div className="flex items-center space-x-2 text-polar-600 text-xs font-bold uppercase tracking-wider">
              <TrendingUp className="w-4 h-4" />
              <span>Highlighted Discoveries</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">Featured Research</h2>
          </div>
          <Link
            to="/repository"
            className="mt-3 sm:mt-0 flex items-center text-xs font-bold text-polar-600 hover:text-polar-700 transition"
          >
            <span>View All Repository Items ({stats.reports + stats.datasets})</span>
            <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-80 bg-slate-100 rounded-xl animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredResearch.map((item) => (
              <ResearchCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Explore by Research Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-xs font-bold text-polar-600 tracking-wider uppercase">Scientific Taxonomy</h2>
          <p className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">Explore by Research Area</p>
          <p className="text-xs text-slate-500 mt-1">Browse multidisciplinary polar science domains</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {researchAreas.map((area) => {
            const Icon = area.icon;
            return (
              <button
                key={area.key}
                onClick={() => navigate(`/repository?researchArea=${area.key}`)}
                className={`p-4 rounded-xl border flex flex-col items-center text-center transition-all hover:scale-102 hover:shadow-md ${area.color}`}
              >
                <div className="p-2.5 rounded-lg bg-white shadow-xs mb-2.5">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs sm:text-sm font-bold">{area.name}</span>
                <span className="text-[11px] opacity-75 mt-0.5">Explore reports →</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Explore by Region */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8">
          <h2 className="text-xs font-bold text-polar-600 tracking-wider uppercase">Geographic Frontiers</h2>
          <p className="text-2xl sm:text-3xl font-black text-navy-900 mt-1">Explore by Polar Region</p>
          <p className="text-xs text-slate-500 mt-1">India's expedition footprints across high latitudes</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {polarRegions.map((region) => (
            <div
              key={region.key}
              onClick={() => navigate(`/repository?region=${region.key}`)}
              className="group relative h-80 rounded-2xl overflow-hidden shadow-sm hover:shadow-polar transition-all duration-300 cursor-pointer flex flex-col justify-end p-5 text-white"
            >
              <img
                src={region.image}
                alt={region.name}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

              <div className="relative z-10 space-y-2">
                <span className="bg-sky-500/80 backdrop-blur-xs text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider inline-block">
                  {region.subtitle}
                </span>
                <h3 className="text-xl font-black text-white group-hover:text-cyan-200 transition">
                  {region.name}
                </h3>
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                  {region.description}
                </p>
                <div className="pt-2 flex items-center text-xs font-bold text-sky-300 group-hover:translate-x-1 transition-transform">
                  <span>Browse {region.name} Research</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Research */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8 pb-3 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold text-polar-600 uppercase tracking-wider">Fresh from the Field</span>
            <h2 className="text-2xl sm:text-3xl font-black text-navy-900 mt-0.5">Latest Research & Datasets</h2>
          </div>
          <Link to="/repository" className="text-xs font-bold text-polar-600 hover:text-polar-700 transition flex items-center">
            <span>View All</span>
            <ChevronRight className="w-4 h-4 ml-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestResearch.slice(0, 6).map((item) => (
            <ResearchCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      {/* Institutional Callout: NCPOR & MoES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-polar-gradient text-white p-8 sm:p-12 shadow-frost border border-polar-700 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-sky-400/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full text-xs text-sky-200 border border-white/10">
              <ShieldCheck className="w-4 h-4 text-cyan-300" />
              <span>National Centre for Polar and Ocean Research (NCPOR)</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Pioneering India's Presence at Earth's Frozen Edges
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed font-normal">
              From operating the round-the-year research bases Maitri and Bharati in Antarctica to the high-latitude Arctic station Himadri and subsea IndARC observatory, India's polar science program addresses fundamental questions about planetary climate, sea-level rise, and monsoon predictability.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <Link
                to="/ai-studio"
                className="bg-sky-400 hover:bg-sky-300 text-navy-950 font-bold px-5 py-2.5 rounded-xl text-sm transition shadow-md flex items-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-navy-900" />
                <span>Try AI Content Studio</span>
              </Link>
              <Link
                to="/learn"
                className="bg-white/10 hover:bg-white/20 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition border border-white/20"
              >
                Explore Student Modules
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
