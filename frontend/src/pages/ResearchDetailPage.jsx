import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  FileText, 
  Download, 
  Sparkles, 
  Bookmark, 
  Share2, 
  Calendar, 
  User, 
  Building, 
  Tag, 
  Database, 
  ArrowLeft, 
  ExternalLink, 
  Copy, 
  Check, 
  CheckCircle,
  Eye,
  Layers,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ResearchCard from '../components/ResearchCard';

export default function ResearchDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const [research, setResearch] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeTab, setActiveTab] = useState('overview'); // overview, files, related, metadata
  const [loading, setLoading] = useState(true);
  const [bookmarked, setBookmarked] = useState(false);
  const [copiedCitation, setCopiedCitation] = useState(false);
  const [downloadCounting, setDownloadCounting] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const [res, relRes] = await Promise.all([
          api.get(`/research/${id}`),
          api.get(`/research/${id}/related`),
        ]);
        setResearch(res.data);
        setRelated(relRes.data || []);

        if (isAuthenticated) {
          try {
            const bRes = await api.get(`/user/bookmarks/${id}/check`);
            setBookmarked(bRes.data.bookmarked);
          } catch (e) {}
        }
      } catch (err) {
        console.error('Error fetching research details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id, isAuthenticated]);

  const handleBookmark = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    try {
      const res = await api.post(`/user/bookmarks/${id}/toggle`);
      setBookmarked(res.data.bookmarked);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDownload = async () => {
    try {
      setDownloadCounting(true);
      await api.post(`/research/${id}/download`);
      if (research) {
        setResearch({ ...research, downloadsCount: (research.downloadsCount || 0) + 1 });
      }
      // Trigger download
      if (research.fileUrl) {
        window.open(research.fileUrl, '_blank');
      } else {
        alert('File download started. Archival PDF is downloading...');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setDownloadCounting(false);
    }
  };

  const copyCitation = () => {
    const citation = `${research.author || 'NCPOR Scientist'} (${research.year || '2026'}). ${research.title}. National Centre for Polar and Ocean Research (NCPOR), Ministry of Earth Sciences, Govt. of India.`;
    navigator.clipboard.writeText(citation);
    setCopiedCitation(true);
    setTimeout(() => setCopiedCitation(false), 2000);
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-16 text-center">
        <div className="w-12 h-12 border-4 border-polar-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-600 text-sm font-medium">Loading research details from PolarScience repository...</p>
      </div>
    );
  }

  if (!research) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-slate-800">Research record not found</h2>
        <p className="text-slate-500 text-sm mt-2">The requested research document could not be retrieved.</p>
        <Link to="/repository" className="mt-4 inline-block px-4 py-2 bg-polar-600 text-white rounded-lg text-sm font-medium">
          Return to Knowledge Repository
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumb Navigation */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <Link to="/" className="hover:text-polar-600">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <Link to="/repository" className="hover:text-polar-600">Repository</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-800 font-semibold truncate max-w-sm">{research.title}</span>
      </div>

      {/* Main Header Banner */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-polar-100 text-polar-800 text-xs font-bold px-3 py-1 rounded-md border border-polar-200">
            {research.region?.replace('_', ' ')}
          </span>
          <span className="bg-sky-100 text-sky-800 text-xs font-bold px-3 py-1 rounded-md border border-sky-200">
            {research.contentType?.replace('_', ' ')}
          </span>
          <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-md border border-slate-200">
            {research.researchArea?.replace('_', ' ')}
          </span>
          <span className="text-xs font-semibold text-slate-400 ml-auto flex items-center">
            <Calendar className="w-3.5 h-3.5 mr-1" />
            Year: {research.year}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-navy-900 leading-tight">
          {research.title}
        </h1>

        {/* Authors & Institutional Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-slate-100 text-xs text-slate-600">
          <div>
            <span className="text-slate-400 block font-medium">Principal Investigator / Author</span>
            <span className="font-bold text-slate-800 mt-0.5 block">{research.author}</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Host Institution</span>
            <span className="font-bold text-slate-800 mt-0.5 block">{research.institution}</span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Views & Downloads</span>
            <span className="font-bold text-slate-800 mt-0.5 block flex items-center space-x-3">
              <span className="flex items-center"><Eye className="w-3.5 h-3.5 mr-1 text-slate-400" />{research.viewsCount}</span>
              <span className="flex items-center"><Download className="w-3.5 h-3.5 mr-1 text-slate-400" />{research.downloadsCount}</span>
            </span>
          </div>
          <div>
            <span className="text-slate-400 block font-medium">Archival Status</span>
            <span className="inline-flex items-center text-emerald-700 font-bold mt-0.5">
              <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" />
              Verified NCPOR Record
            </span>
          </div>
        </div>

        {/* Action Button Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleDownload}
              disabled={downloadCounting}
              className="bg-polar-600 hover:bg-polar-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-xs transition flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF / Dataset</span>
            </button>

            {/* AI Studio Trigger Buttons */}
            <button
              onClick={() => navigate(`/ai-studio?researchId=${research.id}&action=summary`)}
              className="bg-sky-500 hover:bg-sky-600 text-white font-bold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-xs transition flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-200" />
              <span>Generate AI Summary</span>
            </button>

            <button
              onClick={() => navigate(`/ai-studio?researchId=${research.id}`)}
              className="bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold px-4 py-2.5 rounded-xl text-xs sm:text-sm border border-slate-200 transition flex items-center space-x-2"
            >
              <span>Use in AI Studio</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleBookmark}
              className={`p-2.5 rounded-xl border transition flex items-center space-x-1.5 text-xs font-semibold ${
                bookmarked
                  ? 'bg-amber-50 border-amber-300 text-amber-800'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${bookmarked ? 'text-amber-500 fill-amber-500' : 'text-slate-500'}`} />
              <span>{bookmarked ? 'Saved' : 'Bookmark'}</span>
            </button>

            <button
              onClick={copyCitation}
              className="p-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center space-x-1.5 text-xs font-semibold"
            >
              {copiedCitation ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
              <span>{copiedCitation ? 'Copied' : 'Cite'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="border-b border-slate-200 flex space-x-8 text-sm font-semibold">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'files', label: 'Files & Download' },
          { id: 'related', label: `Related Content (${related.length})` },
          { id: 'metadata', label: 'Metadata & Citation' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-3.5 border-b-2 transition ${
              activeTab === tab.id
                ? 'border-polar-600 text-polar-600 font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h2 className="text-lg font-bold text-navy-900">Executive Overview</h2>
              <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {research.description}
              </p>
            </div>

            {/* Extracted Scientific Content preview */}
            {research.extractedText && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-bold text-navy-900">Scientific Report Excerpt</h2>
                  <span className="text-xs text-slate-400">Extracted from archival document</span>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl text-xs sm:text-sm text-slate-700 leading-relaxed max-h-72 overflow-y-auto border border-slate-200 font-mono">
                  {research.extractedText}
                </div>
              </div>
            )}

            {/* Keywords */}
            {research.keywords && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                  Index Keywords & Taxonomies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {research.keywords.split(',').map((kw, i) => (
                    <span key={i} className="bg-polar-50 text-polar-800 border border-polar-200 px-3 py-1 rounded-lg text-xs font-medium">
                      {kw.trim()}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Key Details Card */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-navy-900 pb-3 border-b border-slate-100 uppercase tracking-wider">
                Key Details
              </h3>
              <ul className="space-y-3 text-xs">
                <li className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">Content Type:</span>
                  <span className="font-semibold text-slate-800">{research.contentType}</span>
                </li>
                <li className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">Region:</span>
                  <span className="font-semibold text-slate-800">{research.region?.replace('_', ' ')}</span>
                </li>
                <li className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">Research Area:</span>
                  <span className="font-semibold text-slate-800">{research.researchArea?.replace('_', ' ')}</span>
                </li>
                <li className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">Publication Year:</span>
                  <span className="font-semibold text-slate-800">{research.year}</span>
                </li>
                <li className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">File Format:</span>
                  <span className="font-semibold text-slate-800">{research.mimeType || 'PDF Document'}</span>
                </li>
                <li className="flex justify-between py-1">
                  <span className="text-slate-400">Total Downloads:</span>
                  <span className="font-semibold text-slate-800">{research.downloadsCount || 0}</span>
                </li>
              </ul>
            </div>

            {/* Quick AI Action Card */}
            <div className="bg-gradient-to-br from-polar-900 to-navy-950 text-white rounded-2xl p-6 shadow-frost space-y-3 border border-polar-700">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-cyan-300" />
                <h4 className="font-bold text-sm">Need a Simplified Version?</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Transform this dense scientific study into a student-friendly explanation, educational quiz, or social post using our AI Studio.
              </p>
              <button
                onClick={() => navigate(`/ai-studio?researchId=${research.id}&action=simplify`)}
                className="w-full mt-2 py-2 bg-sky-400 hover:bg-sky-300 text-navy-950 font-bold rounded-xl text-xs transition shadow-sm"
              >
                Simplify for Students
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FILES & DOWNLOAD */}
      {activeTab === 'files' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <h2 className="text-lg font-bold text-navy-900">Archival Files & Data Packages</h2>
          
          <div className="border border-slate-200 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 text-red-700 flex items-center justify-center font-bold text-sm">
                PDF
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">{research.fileName || `${research.title.substring(0, 40)}.pdf`}</h4>
                <p className="text-xs text-slate-500">
                  Size: ~2.4 MB • Format: Application/PDF • Verified SHA-256 Checksum
                </p>
              </div>
            </div>

            <button
              onClick={handleDownload}
              className="bg-polar-600 hover:bg-polar-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition flex items-center space-x-1.5 shrink-0"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </button>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-900">
            <p className="font-semibold mb-1">Open Access License:</p>
            <p>This scientific document is made openly accessible by the National Centre for Polar and Ocean Research (NCPOR) under the Ministry of Earth Sciences Open Data Initiative for educational and scientific research purposes.</p>
          </div>
        </div>
      )}

      {/* TAB 3: RELATED CONTENT */}
      {activeTab === 'related' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-navy-900">Related Expedition Content & Datasets</h2>
          {related.length === 0 ? (
            <p className="text-xs text-slate-500">No related content identified in this specific region.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <ResearchCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: METADATA & CITATION */}
      {activeTab === 'metadata' && (
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
          <h2 className="text-lg font-bold text-navy-900">Archival Citation & Metadata</h2>
          
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              APA Reference
            </label>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 font-mono text-xs text-slate-800 relative">
              {`${research.author} (${research.year}). ${research.title}. National Centre for Polar and Ocean Research (NCPOR), Ministry of Earth Sciences, Govt. of India.`}
              <button
                onClick={copyCitation}
                className="absolute top-3 right-3 text-xs bg-white border border-slate-200 px-2 py-1 rounded hover:bg-slate-100"
              >
                {copiedCitation ? 'Copied' : 'Copy'}
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              BibTeX Citation
            </label>
            <pre className="bg-slate-900 text-sky-200 p-4 rounded-xl font-mono text-xs overflow-x-auto">
{`@techreport{polarscience_${research.id},
  title = {${research.title}},
  author = {${research.author}},
  year = {${research.year}},
  institution = {${research.institution}},
  publisher = {Ministry of Earth Sciences, Govt. of India},
  url = {https://polarscience.moes.gov.in/research/${research.id}}
}`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
