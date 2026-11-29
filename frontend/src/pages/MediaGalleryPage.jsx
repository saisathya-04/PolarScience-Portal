import React, { useState, useEffect } from 'react';
import { 
  Image as ImageIcon, 
  Film, 
  Volume2, 
  Search, 
  Filter, 
  X, 
  Play, 
  Download, 
  Calendar, 
  MapPin, 
  ExternalLink 
} from 'lucide-react';
import api from '../services/api';
import MediaCard from '../components/MediaCard';

export default function MediaGalleryPage() {
  const [mediaList, setMediaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ALL'); // ALL, PHOTO, VIDEO, AUDIO
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('');
  const [selectedArea, setSelectedArea] = useState('');
  const [selectedMediaModal, setSelectedMediaModal] = useState(null);

  const fetchMedia = async () => {
    try {
      setLoading(true);
      const params = {
        size: 24,
      };
      if (activeTab !== 'ALL') params.mediaType = activeTab;
      if (searchQuery.trim()) params.q = searchQuery.trim();
      if (selectedRegion) params.region = selectedRegion;
      if (selectedArea) params.researchArea = selectedArea;

      const res = await api.get('/media', { params });
      setMediaList(res.data.content || []);
    } catch (err) {
      console.error('Error loading media:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMedia();
  }, [activeTab, selectedRegion, selectedArea]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchMedia();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-polar-900 to-navy-900 text-white rounded-3xl p-8 shadow-frost border border-polar-800">
        <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">MoES / NCPOR Multimedia Dissemination</span>
        <h1 className="text-2xl sm:text-4xl font-black mt-1 text-white">Polar Media Gallery</h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
          Explore high-definition expedition photography, 4K scientific documentaries, research station tours, and underwater audio recordings from Antarctica and the High Arctic.
        </p>
      </div>

      {/* Filter and Tab Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="flex items-center space-x-2 border-b md:border-b-0 pb-2 md:pb-0 overflow-x-auto">
            {[
              { id: 'ALL', label: 'All Media' },
              { id: 'PHOTO', label: 'Photos (4K)' },
              { id: 'VIDEO', label: 'Videos & Films' },
              { id: 'AUDIO', label: 'Audio' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-polar-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search media..."
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 outline-hidden focus:border-polar-500"
            />
          </form>
        </div>

        {/* Region & Area Selectors */}
        <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center space-x-1.5 text-slate-500 font-semibold">
            <Filter className="w-3.5 h-3.5" />
            <span>Filters:</span>
          </div>

          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-hidden text-xs"
          >
            <option value="">All Regions</option>
            <option value="ANTARCTICA">Antarctica</option>
            <option value="ARCTIC">Arctic</option>
            <option value="SOUTHERN_OCEAN">Southern Ocean</option>
            <option value="HIMALAYA_CRYOSPHERE">Himalaya</option>
          </select>

          <select
            value={selectedArea}
            onChange={(e) => setSelectedArea(e.target.value)}
            className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 outline-hidden text-xs"
          >
            <option value="">All Research Areas</option>
            <option value="CLIMATE">Climate</option>
            <option value="GLACIOLOGY">Glaciology</option>
            <option value="OCEANOGRAPHY">Oceanography</option>
            <option value="ATMOSPHERIC_SCIENCE">Atmospheric Science</option>
            <option value="POLAR_ECOLOGY">Polar Ecology</option>
          </select>

          {(selectedRegion || selectedArea || searchQuery) && (
            <button
              onClick={() => { setSelectedRegion(''); setSelectedArea(''); setSearchQuery(''); }}
              className="text-polar-600 font-semibold text-xs hover:underline ml-auto"
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* Media Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="h-64 bg-slate-100 rounded-xl animate-pulse"></div>
          ))}
        </div>
      ) : mediaList.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center">
          <ImageIcon className="w-12 h-12 text-slate-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-slate-800">No media available</h3>
          <p className="text-xs text-slate-500 mt-1">Try switching tabs or resetting filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {mediaList.map((item) => (
            <MediaCard
              key={item.id}
              item={item}
              onSelectMedia={(media) => setSelectedMediaModal(media)}
            />
          ))}
        </div>
      )}

      {/* MEDIA MODAL VIEWER */}
      {selectedMediaModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-navy-950 text-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-slate-800 shadow-2xl">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white truncate max-w-lg">
                  {selectedMediaModal.title}
                </h3>
                <span className="text-xs text-sky-400">
                  {selectedMediaModal.region?.replace('_', ' ')} • {selectedMediaModal.researchArea?.replace('_', ' ')}
                </span>
              </div>
              <button
                onClick={() => setSelectedMediaModal(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Player / Image Container */}
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[350px] max-h-[550px] overflow-hidden">
              {selectedMediaModal.mediaType === 'VIDEO' ? (
                <video
                  src={selectedMediaModal.mediaUrl}
                  controls
                  autoPlay
                  className="w-full max-h-[500px] object-contain"
                />
              ) : (
                <img
                  src={selectedMediaModal.mediaUrl}
                  alt={selectedMediaModal.title}
                  className="w-full max-h-[500px] object-contain"
                />
              )}
            </div>

            {/* Modal Metadata & Description */}
            <div className="p-5 bg-navy-900 border-t border-slate-800 space-y-3">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {selectedMediaModal.description}
              </p>
              <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
                <span>Attribution: {selectedMediaModal.author || 'NCPOR / MoES'}</span>
                <span>Resolution: {selectedMediaModal.resolution || '4K UHD'}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
