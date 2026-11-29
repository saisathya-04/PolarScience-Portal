import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Compass, 
  Upload, 
  FileText, 
  Plus, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  Sparkles, 
  Eye, 
  Trash2, 
  Download, 
  Filter, 
  RefreshCw,
  X,
  FileCheck,
  AlertTriangle,
  FileUp,
  FileSpreadsheet
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ResearcherDashboardPage() {
  const { user, isResearcher, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [myResearch, setMyResearch] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [notification, setNotification] = useState(null);

  // New research form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    contentType: 'EXPEDITION_REPORT',
    region: 'ANTARCTICA',
    researchArea: 'GLACIOLOGY',
    year: new Date().getFullYear(),
    keywords: '',
    fileUrl: '',
    fileName: '',
    fileSize: null,
    mimeType: '',
    extractedText: '',
    status: 'PENDING_APPROVAL'
  });

  const fetchMyResearch = async () => {
    try {
      setLoading(true);
      const res = await api.get('/researcher/my-research?page=0&size=50');
      setMyResearch(res.data.content || []);
    } catch (err) {
      console.error('Error fetching researcher submissions:', err);
      showNotification('Failed to load submissions.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && !isResearcher) {
      navigate('/login');
      return;
    }
    if (isResearcher) {
      fetchMyResearch();
    }
  }, [isResearcher, authLoading]);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4500);
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const data = new FormData();
    data.append('file', file);

    try {
      setUploadingFile(true);
      const res = await api.post('/research/upload', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setFormData(prev => ({
        ...prev,
        fileUrl: res.data.fileUrl,
        fileName: res.data.fileName,
        fileSize: res.data.fileSize,
        mimeType: res.data.mimeType,
        extractedText: res.data.extractedText || prev.extractedText,
        title: prev.title || file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')
      }));

      showNotification('Document uploaded & text extracted successfully!');
    } catch (err) {
      console.error('Upload error:', err);
      showNotification('File upload failed.', 'error');
    } finally {
      setUploadingFile(false);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      showNotification('Title is required.', 'error');
      return;
    }

    try {
      setSubmitLoading(true);
      const payload = {
        ...formData,
        author: user?.fullName || user?.username,
        institution: user?.institution || 'National Centre for Polar and Ocean Research (NCPOR)'
      };

      await api.post('/research', payload);
      showNotification(
        formData.status === 'PENDING_APPROVAL'
          ? 'Research submitted for peer review & admin approval!'
          : 'Draft saved successfully!'
      );
      setModalOpen(false);
      setFormData({
        title: '',
        description: '',
        contentType: 'EXPEDITION_REPORT',
        region: 'ANTARCTICA',
        researchArea: 'GLACIOLOGY',
        year: new Date().getFullYear(),
        keywords: '',
        fileUrl: '',
        fileName: '',
        fileSize: null,
        mimeType: '',
        extractedText: '',
        status: 'PENDING_APPROVAL'
      });
      fetchMyResearch();
    } catch (err) {
      console.error('Submission error:', err);
      showNotification('Failed to submit research.', 'error');
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete submission #${id}?`)) return;
    try {
      await api.delete(`/research/${id}`);
      showNotification('Submission deleted successfully.');
      fetchMyResearch();
    } catch (err) {
      console.error('Delete error:', err);
      showNotification('Failed to delete submission.', 'error');
    }
  };

  // Metrics
  const approvedCount = myResearch.filter(r => r.status === 'APPROVED').length;
  const pendingCount = myResearch.filter(r => r.status === 'PENDING_APPROVAL').length;
  const draftCount = myResearch.filter(r => r.status === 'DRAFT').length;

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <RefreshCw className="w-10 h-10 text-polar-600 animate-spin mb-3" />
        <p className="text-slate-600 font-medium">Loading Scientist Repository Portal...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Notification Toast */}
        {notification && (
          <div className={`p-4 rounded-xl border flex items-center justify-between shadow-md transition-all ${
            notification.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}>
            <div className="flex items-center space-x-2">
              {notification.type === 'error' ? <AlertCircle className="w-5 h-5 text-rose-600" /> : <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
              <span className="font-medium text-sm">{notification.msg}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-slate-500 hover:text-slate-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Researcher Header Banner */}
        <div className="bg-gradient-to-r from-navy-950 via-polar-950 to-navy-900 rounded-2xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-polar-900/50">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Compass className="w-4 h-4" />
              <span>Scientist & Researcher Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {user?.fullName || 'Dr. Rajesh Sharma'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {user?.institution || 'National Centre for Polar and Ocean Research (NCPOR)'} • Polar Cryosphere Division
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-polar-600 hover:from-cyan-400 hover:to-polar-500 text-white rounded-xl text-xs sm:text-sm font-semibold shadow-md transition"
            >
              <Plus className="w-4 h-4" />
              <span>Submit New Research / Dataset</span>
            </button>
          </div>
        </div>

        {/* 3 Quick Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Live & Approved</span>
              <div className="text-2xl font-black text-emerald-600 mt-1">{approvedCount}</div>
              <p className="text-[11px] text-slate-400 mt-0.5">Published to National Repository</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Under Peer Review</span>
              <div className="text-2xl font-black text-amber-600 mt-1">{pendingCount}</div>
              <p className="text-[11px] text-slate-400 mt-0.5">Awaiting NCPOR admin approval</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Drafts</span>
              <div className="text-2xl font-black text-slate-700 mt-1">{draftCount}</div>
              <p className="text-[11px] text-slate-400 mt-0.5">Unsubmitted working manuscripts</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Submissions Table */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-navy-950">My Research & Dataset Archive</h2>
              <p className="text-xs text-slate-500">Track peer-review statuses, citations, and AI transformation status</p>
            </div>
            <button
              onClick={fetchMyResearch}
              className="text-xs font-medium text-polar-600 hover:text-polar-800 flex items-center space-x-1"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reload list</span>
            </button>
          </div>

          {myResearch.length === 0 ? (
            <div className="py-16 text-center text-slate-500">
              <FileText className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-base font-semibold text-slate-700">No research submitted yet</p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-6">
                Upload your polar expedition logs, glacier mass balance datasets, or scientific manuscripts.
              </p>
              <button
                onClick={() => setModalOpen(true)}
                className="px-4 py-2 bg-polar-600 text-white text-xs font-semibold rounded-xl hover:bg-polar-700 transition"
              >
                Submit First Paper / Dataset
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">Title & Details</th>
                    <th className="py-3 px-4">Region / Area</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {myResearch.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-3.5 px-4 max-w-md">
                        <Link to={`/research/${item.id}`} className="font-semibold text-slate-900 hover:text-polar-700 line-clamp-1">
                          {item.title}
                        </Link>
                        <p className="text-slate-500 line-clamp-1 mt-0.5">{item.description}</p>
                        <div className="flex items-center space-x-3 mt-1 text-[11px] text-slate-400">
                          <span>Year: {item.year || '2025'}</span>
                          <span>•</span>
                          <span>Downloads: {item.downloadCount || 0}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="inline-block px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">
                          {item.region?.replace('_', ' ')}
                        </span>
                        <div className="text-slate-400 mt-0.5">{item.researchArea?.replace('_', ' ')}</div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-600">
                        {item.contentType?.replace('_', ' ')}
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          item.status === 'APPROVED'
                            ? 'bg-emerald-100 text-emerald-800'
                            : item.status === 'PENDING_APPROVAL'
                            ? 'bg-amber-100 text-amber-800'
                            : item.status === 'REJECTED'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        {/* AI Studio Transformation Shortcut */}
                        <Link
                          to={`/ai-studio?contentId=${item.id}`}
                          className="inline-flex items-center space-x-1 px-2.5 py-1 bg-polar-50 hover:bg-polar-100 text-polar-700 rounded-lg font-medium transition"
                          title="Generate AI Summary, Quiz & Social Posts"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-polar-500" />
                          <span>AI Studio</span>
                        </Link>

                        <Link
                          to={`/research/${item.id}`}
                          className="p-1 text-slate-400 hover:text-slate-700 inline-block align-middle"
                          title="View"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>

                        <button
                          onClick={() => handleDelete(item.id)}
                          className="p-1 text-slate-400 hover:text-rose-600 inline-block align-middle"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>

      {/* Submission Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <div>
                <h3 className="text-xl font-bold text-navy-950">Submit Research / Dataset</h3>
                <p className="text-xs text-slate-500">Ministry of Earth Sciences Scientific Repository Portal</p>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* File Upload Section with Apache PDFBox extraction */}
              <div className="p-4 bg-polar-50/60 rounded-2xl border border-dashed border-polar-300">
                <div className="flex flex-col items-center justify-center text-center">
                  <Upload className="w-8 h-8 text-polar-600 mb-2" />
                  <p className="text-xs font-semibold text-slate-800">
                    Upload Scientific Report, Paper, or Dataset (PDF / CSV / XLSX)
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 mb-3">
                    Apache PDFBox will extract document text automatically for AI analysis
                  </p>

                  <label className="cursor-pointer px-4 py-2 bg-white text-polar-700 hover:bg-polar-100 border border-polar-300 rounded-xl text-xs font-semibold shadow-xs transition">
                    {uploadingFile ? 'Uploading & Extracting Text...' : 'Select File from Computer'}
                    <input
                      type="file"
                      className="hidden"
                      onChange={handleFileUpload}
                      accept=".pdf,.doc,.docx,.csv,.xlsx,.txt"
                      disabled={uploadingFile}
                    />
                  </label>

                  {formData.fileName && (
                    <div className="mt-3 flex items-center space-x-2 text-xs text-emerald-700 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200">
                      <FileCheck className="w-4 h-4" />
                      <span className="font-semibold">{formData.fileName}</span>
                      {formData.extractedText && (
                        <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded">
                          Text Extracted ({formData.extractedText.length} chars)
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Title of Research / Dataset *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleFormChange}
                  placeholder="e.g. Glacier Dynamics in Schirmacher Oasis, Central Dronning Maud Land"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-polar-500 focus:outline-none"
                  required
                />
              </div>

              {/* Content Type, Region, Research Area */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Content Type
                  </label>
                  <select
                    name="contentType"
                    value={formData.contentType}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none"
                  >
                    <option value="EXPEDITION_REPORT">Expedition Report</option>
                    <option value="DATASET">Scientific Dataset</option>
                    <option value="PUBLICATION">Publication</option>
                    <option value="RESEARCH_PAPER">Research Paper</option>
                    <option value="INSTITUTIONAL_ACTIVITY">Institutional Activity</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Polar Region
                  </label>
                  <select
                    name="region"
                    value={formData.region}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none"
                  >
                    <option value="ANTARCTICA">Antarctica</option>
                    <option value="ARCTIC">Arctic</option>
                    <option value="SOUTHERN_OCEAN">Southern Ocean</option>
                    <option value="HIMALAYA_CRYOSPHERE">Himalaya Cryosphere</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Research Area
                  </label>
                  <select
                    name="researchArea"
                    value={formData.researchArea}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none"
                  >
                    <option value="GLACIOLOGY">Glaciology</option>
                    <option value="CLIMATE_CHANGE">Climate Change</option>
                    <option value="OCEANOGRAPHY">Oceanography</option>
                    <option value="BIOLOGY">Biology / Biodiversity</option>
                    <option value="ATMOSPHERIC_SCIENCES">Atmospheric Sciences</option>
                    <option value="GEOLOGY">Geology / Geophysics</option>
                    <option value="ASTRONOMY">Astronomy / Space</option>
                    <option value="POLAR_TECHNOLOGY">Polar Technology</option>
                  </select>
                </div>
              </div>

              {/* Year & Keywords */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Publication Year
                  </label>
                  <input
                    type="number"
                    name="year"
                    value={formData.year}
                    onChange={handleFormChange}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Keywords (comma separated)
                  </label>
                  <input
                    type="text"
                    name="keywords"
                    value={formData.keywords}
                    onChange={handleFormChange}
                    placeholder="glacier, mass balance, Maitri, radar"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Abstract / Description */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Abstract / Scientific Summary
                </label>
                <textarea
                  rows={4}
                  name="description"
                  value={formData.description}
                  onChange={handleFormChange}
                  placeholder="Provide an overview of methodology, findings, expeditions involved, and key conclusions..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none"
                />
              </div>

              {/* Status Option */}
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <span className="text-xs font-semibold text-slate-800">Submission Workflow</span>
                  <p className="text-[11px] text-slate-500">Send for MoES moderation or keep as private draft</p>
                </div>
                <div className="flex items-center space-x-2">
                  <label className="flex items-center space-x-1.5 text-xs text-slate-700 cursor-pointer">
                    <input
                      type="radio"
                      name="status"
                      value="PENDING_APPROVAL"
                      checked={formData.status === 'PENDING_APPROVAL'}
                      onChange={handleFormChange}
                    />
                    <span>Submit for Approval</span>
                  </label>
                  <label className="flex items-center space-x-1.5 text-xs text-slate-700 cursor-pointer ml-3">
                    <input
                      type="radio"
                      name="status"
                      value="DRAFT"
                      checked={formData.status === 'DRAFT'}
                      onChange={handleFormChange}
                    />
                    <span>Save as Draft</span>
                  </label>
                </div>
              </div>

              {/* Actions */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitLoading || uploadingFile}
                  className="px-6 py-2.5 bg-gradient-to-r from-polar-700 to-cyan-600 hover:from-polar-800 hover:to-cyan-700 text-white rounded-xl text-xs font-bold shadow-md transition disabled:opacity-50"
                >
                  {submitLoading ? 'Saving...' : formData.status === 'PENDING_APPROVAL' ? 'Submit to NCPOR' : 'Save Draft'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
