import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  FileText, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Database, 
  Image, 
  BarChart3, 
  AlertTriangle,
  RefreshCw,
  Search,
  ExternalLink,
  Trash2,
  Filter,
  Check,
  X,
  Compass
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminDashboardPage() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('approvals');
  const [stats, setStats] = useState(null);
  const [pendingItems, setPendingItems] = useState([]);
  const [allContent, setAllContent] = useState([]);
  const [usersList, setUsersList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [notification, setNotification] = useState(null);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedRejectId, setSelectedRejectId] = useState(null);
  const [rejectReason, setRejectReason] = useState('Does not meet scientific validation standards');

  // Search/filter states for tables
  const [userSearch, setUserSearch] = useState('');
  const [contentSearch, setContentSearch] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, approvalsRes, contentRes, usersRes] = await Promise.all([
        api.get('/admin/dashboard'),
        api.get('/admin/approvals?page=0&size=20'),
        api.get('/admin/content?page=0&size=50'),
        api.get('/admin/users')
      ]);

      setStats(statsRes.data);
      setPendingItems(approvalsRes.data.content || []);
      setAllContent(contentRes.data.content || []);
      setUsersList(usersRes.data || []);
    } catch (err) {
      console.error('Error fetching admin dashboard data:', err);
      showNotification('Failed to load admin dashboard data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && !isAdmin) {
      navigate('/login');
      return;
    }
    if (isAdmin) {
      fetchDashboardData();
    }
  }, [isAdmin, authLoading]);

  const showNotification = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 4500);
  };

  const handleApprove = async (id) => {
    try {
      setActionLoading(true);
      await api.post(`/admin/content/${id}/approve`);
      showNotification(`Content #${id} approved and published to public repository.`);
      fetchDashboardData();
    } catch (err) {
      console.error('Approval failed:', err);
      showNotification('Failed to approve content.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleOpenReject = (id) => {
    setSelectedRejectId(id);
    setRejectReason('Does not meet scientific publication standards.');
    setRejectModalOpen(true);
  };

  const handleConfirmReject = async () => {
    if (!selectedRejectId) return;
    try {
      setActionLoading(true);
      await api.post(`/admin/content/${selectedRejectId}/reject`, { reason: rejectReason });
      showNotification(`Content #${selectedRejectId} marked as Rejected.`);
      setRejectModalOpen(false);
      fetchDashboardData();
    } catch (err) {
      console.error('Rejection failed:', err);
      showNotification('Failed to reject content.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteContent = async (id) => {
    if (!window.confirm(`Are you sure you want to permanently delete content #${id}?`)) return;
    try {
      setActionLoading(true);
      await api.delete(`/research/${id}`);
      showNotification(`Content #${id} permanently deleted.`);
      fetchDashboardData();
    } catch (err) {
      console.error('Deletion failed:', err);
      showNotification('Failed to delete content.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const handleUserRoleChange = async (userId, newRole) => {
    try {
      setActionLoading(true);
      await api.put(`/admin/users/${userId}/role?role=${newRole}`);
      showNotification(`Updated role for user #${userId} to ${newRole}.`);
      fetchDashboardData();
    } catch (err) {
      console.error('Role update failed:', err);
      showNotification('Failed to update user role.', 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const filteredUsers = usersList.filter(u => 
    (u.username && u.username.toLowerCase().includes(userSearch.toLowerCase())) ||
    (u.fullName && u.fullName.toLowerCase().includes(userSearch.toLowerCase())) ||
    (u.email && u.email.toLowerCase().includes(userSearch.toLowerCase())) ||
    (u.institution && u.institution.toLowerCase().includes(userSearch.toLowerCase()))
  );

  const filteredContent = allContent.filter(c =>
    (c.title && c.title.toLowerCase().includes(contentSearch.toLowerCase())) ||
    (c.author && c.author.toLowerCase().includes(contentSearch.toLowerCase())) ||
    (c.region && c.region.toLowerCase().includes(contentSearch.toLowerCase())) ||
    (c.contentType && c.contentType.toLowerCase().includes(contentSearch.toLowerCase()))
  );

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center">
        <RefreshCw className="w-10 h-10 text-polar-600 animate-spin mb-3" />
        <p className="text-slate-600 font-medium">Loading MoES / NCPOR Administration Console...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Notification Toast */}
        {notification && (
          <div className={`p-4 rounded-xl border flex items-center justify-between shadow-md transition-all ${
            notification.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}>
            <div className="flex items-center space-x-2">
              {notification.type === 'error' ? <AlertTriangle className="w-5 h-5 text-rose-600" /> : <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
              <span className="font-medium text-sm">{notification.msg}</span>
            </div>
            <button onClick={() => setNotification(null)} className="text-slate-500 hover:text-slate-800">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Admin Header */}
        <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-polar-950 rounded-2xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border border-polar-900/50">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
              <ShieldAlert className="w-4 h-4" />
              <span>NCPOR Administrative Oversight</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Portal Governance & Moderation Console
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Logged in as <span className="font-semibold text-white">{user?.fullName || user?.username}</span> • Ministry of Earth Sciences (MoES)
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={fetchDashboardData}
              disabled={actionLoading}
              className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold transition border border-white/10"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${actionLoading ? 'animate-spin' : ''}`} />
              <span>Refresh Stats</span>
            </button>
            <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-xl text-xs font-medium flex items-center space-x-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>System Live</span>
            </div>
          </div>
        </div>

        {/* 4 Key Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Research Items</span>
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                  <FileText className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-black text-navy-950">
                  {(stats.totalReports || 0) + (stats.totalDatasets || 0) + (stats.totalPublications || 0)}
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  {stats.totalReports} reports, {stats.totalDatasets} datasets, {stats.totalPublications} publications
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Media Assets</span>
                <div className="w-9 h-9 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center">
                  <Image className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-black text-navy-950">
                  {(stats.totalPhotos || 0) + (stats.totalVideos || 0)}
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  {stats.totalPhotos} photographs & {stats.totalVideos} expedition video logs
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Approvals</span>
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-black text-amber-600">
                  {stats.pendingApprovals || 0}
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  Scientific peer submissions awaiting validation
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Users & AI Logs</span>
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-3">
                <span className="text-2xl font-black text-navy-950">
                  {stats.totalAiGenerated || 0}
                </span>
                <p className="text-xs text-slate-500 mt-0.5">
                  AI generations across {stats.totalUsers || 0} registered portal users
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Visual Analytics Meters */}
        {stats && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* By Region */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center space-x-2 mb-4">
                <Compass className="w-4 h-4 text-polar-600" />
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Content by Polar Region
                </h3>
              </div>
              <div className="space-y-3">
                {stats.researchByRegion && Object.entries(stats.researchByRegion).map(([region, count]) => {
                  const total = (stats.totalReports || 1) + (stats.totalDatasets || 1) + (stats.totalPublications || 1);
                  const pct = Math.min(100, Math.round((count / Math.max(total, 1)) * 100));
                  return (
                    <div key={region}>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span>{region.replace('_', ' ')}</span>
                        <span>{count} items ({pct}%)</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-polar-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(pct, 8)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* By Research Discipline */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center space-x-2 mb-4">
                <BarChart3 className="w-4 h-4 text-cyan-600" />
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Discipline Distribution
                </h3>
              </div>
              <div className="space-y-3">
                {stats.researchByArea && Object.entries(stats.researchByArea).slice(0, 4).map(([area, count]) => {
                  return (
                    <div key={area}>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span>{area.replace('_', ' ')}</span>
                        <span>{count} items</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-cyan-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, count * 15 + 10)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Users by Role */}
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <div className="flex items-center space-x-2 mb-4">
                <Users className="w-4 h-4 text-indigo-600" />
                <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Community Breakdown
                </h3>
              </div>
              <div className="space-y-3">
                {stats.usersByRole && Object.entries(stats.usersByRole).map(([role, count]) => {
                  return (
                    <div key={role}>
                      <div className="flex justify-between text-xs font-semibold text-slate-700 mb-1">
                        <span>{role.replace('ROLE_', '')}</span>
                        <span>{count} registered</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div 
                          className="bg-indigo-600 h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, count * 20 + 10)}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* Tab Navigation */}
        <div className="border-b border-slate-200">
          <nav className="flex space-x-6">
            <button
              onClick={() => setActiveTab('approvals')}
              className={`pb-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition ${
                activeTab === 'approvals'
                  ? 'border-polar-600 text-polar-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Pending Approvals ({pendingItems.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('content')}
              className={`pb-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition ${
                activeTab === 'content'
                  ? 'border-polar-600 text-polar-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Repository Inventory ({allContent.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`pb-3 text-sm font-semibold flex items-center space-x-2 border-b-2 transition ${
                activeTab === 'users'
                  ? 'border-polar-600 text-polar-700'
                  : 'border-transparent text-slate-500 hover:text-slate-800'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>User Governance ({usersList.length})</span>
            </button>
          </nav>
        </div>

        {/* TAB 1: PENDING APPROVALS QUEUE */}
        {activeTab === 'approvals' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-navy-950">Peer Review & Approval Queue</h2>
                <p className="text-xs text-slate-500">Research and dataset submissions awaiting MoES / NCPOR administrator sign-off</p>
              </div>
            </div>

            {pendingItems.length === 0 ? (
              <div className="py-12 text-center text-slate-500">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-700">Approval queue is completely clear!</p>
                <p className="text-xs text-slate-400 mt-1">No scientific submissions are currently waiting for review.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">Title & Details</th>
                      <th className="py-3 px-4">Author / Institution</th>
                      <th className="py-3 px-4">Region / Area</th>
                      <th className="py-3 px-4">Type</th>
                      <th className="py-3 px-4 text-right">Moderation Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pendingItems.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-3 px-4 max-w-sm">
                          <Link to={`/research/${item.id}`} className="font-semibold text-navy-950 hover:text-polar-700 line-clamp-1">
                            {item.title}
                          </Link>
                          <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{item.description}</p>
                        </td>
                        <td className="py-3 px-4 text-xs">
                          <div className="font-medium text-slate-800">{item.author || 'NCPOR Scientist'}</div>
                          <div className="text-slate-400">{item.institution || 'MoES'}</div>
                        </td>
                        <td className="py-3 px-4 text-xs">
                          <span className="inline-block px-2 py-0.5 rounded bg-blue-50 text-blue-700 font-medium">
                            {item.region?.replace('_', ' ')}
                          </span>
                          <div className="text-slate-400 mt-0.5">{item.researchArea?.replace('_', ' ')}</div>
                        </td>
                        <td className="py-3 px-4 text-xs font-semibold text-slate-600">
                          {item.contentType?.replace('_', ' ')}
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => handleApprove(item.id)}
                            disabled={actionLoading}
                            className="inline-flex items-center space-x-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold transition shadow-xs"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button
                            onClick={() => handleOpenReject(item.id)}
                            disabled={actionLoading}
                            className="inline-flex items-center space-x-1 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-lg text-xs font-semibold transition"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: COMPLETE REPOSITORY INVENTORY */}
        {activeTab === 'content' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-navy-950">Master Repository Inventory</h2>
                <p className="text-xs text-slate-500">View and manage all reports, datasets, and publications in database</p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={contentSearch}
                  onChange={(e) => setContentSearch(e.target.value)}
                  placeholder="Filter repository..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-polar-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">ID & Title</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Region</th>
                    <th className="py-3 px-4">Author</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredContent.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-3 px-4 max-w-sm">
                        <span className="font-mono text-[10px] text-slate-400 mr-2">#{item.id}</span>
                        <Link to={`/research/${item.id}`} className="font-semibold text-slate-900 hover:text-polar-700">
                          {item.title}
                        </Link>
                      </td>
                      <td className="py-3 px-4 font-medium text-slate-600">
                        {item.contentType?.replace('_', ' ')}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {item.region?.replace('_', ' ')}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {item.author || 'NCPOR'}
                      </td>
                      <td className="py-3 px-4">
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
                      <td className="py-3 px-4 text-right space-x-2">
                        <Link
                          to={`/research/${item.id}`}
                          className="p-1.5 text-slate-500 hover:text-polar-700 rounded transition inline-block"
                          title="View"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDeleteContent(item.id)}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded transition inline-block"
                          title="Delete Content"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: USER GOVERNANCE & ROLES */}
        {activeTab === 'users' && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-navy-950">User Governance & Role Assignment</h2>
                <p className="text-xs text-slate-500">Manage user access rights, promote researchers, and assign administrators</p>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                <input
                  type="text"
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  placeholder="Search users..."
                  className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-polar-500"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Email</th>
                    <th className="py-3 px-4">Affiliation</th>
                    <th className="py-3 px-4">Current Role</th>
                    <th className="py-3 px-4 text-right">Assign New Role</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-900">{u.fullName || u.username}</div>
                        <div className="text-[11px] text-slate-400 font-mono">@{u.username}</div>
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        {u.email}
                      </td>
                      <td className="py-3 px-4 text-slate-600">
                        <div>{u.institution || 'Individual'}</div>
                        <div className="text-[10px] text-slate-400">{u.designation}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          u.role === 'ROLE_ADMIN'
                            ? 'bg-emerald-100 text-emerald-800'
                            : u.role === 'ROLE_RESEARCHER'
                            ? 'bg-blue-100 text-blue-800'
                            : u.role === 'ROLE_TEACHER'
                            ? 'bg-purple-100 text-purple-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}>
                          {u.role?.replace('ROLE_', '')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <select
                          value={u.role}
                          onChange={(e) => handleUserRoleChange(u.id, e.target.value)}
                          disabled={actionLoading || u.username === 'admin'}
                          className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-medium text-slate-700 focus:outline-none focus:ring-1 focus:ring-polar-500 disabled:opacity-50"
                        >
                          <option value="ROLE_ADMIN">ROLE_ADMIN</option>
                          <option value="ROLE_RESEARCHER">ROLE_RESEARCHER</option>
                          <option value="ROLE_TEACHER">ROLE_TEACHER</option>
                          <option value="ROLE_STUDENT">ROLE_STUDENT</option>
                          <option value="ROLE_PUBLIC_USER">ROLE_PUBLIC_USER</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Rejection Feedback Modal */}
      {rejectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Reject Scientific Submission</h3>
            <p className="text-xs text-slate-500 mb-4">
              Please specify the peer-review feedback reason. This explanation will be logged and visible to the submitting researcher.
            </p>

            <textarea
              rows={3}
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:ring-2 focus:ring-rose-400 focus:outline-none mb-4"
              placeholder="e.g. Methodological details require revision; supplementary ice-core data missing..."
            />

            <div className="flex justify-end space-x-2">
              <button
                type="button"
                onClick={() => setRejectModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReject}
                disabled={actionLoading}
                className="px-4 py-2 text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white rounded-xl shadow-xs transition"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
