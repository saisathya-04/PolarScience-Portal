import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Compass, 
  Search, 
  Sparkles, 
  BookOpen, 
  Image, 
  GraduationCap, 
  FileText, 
  ShieldAlert, 
  User, 
  LogOut, 
  Bookmark, 
  Menu, 
  X,
  Bell,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, isResearcher, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { name: 'Home', path: '/', icon: Compass },
    { name: 'Repository', path: '/repository', icon: FileText },
    { name: 'Media', path: '/media', icon: Image },
    { name: 'Learn', path: '/learn', icon: GraduationCap },
    { name: 'AI Studio', path: '/ai-studio', icon: Sparkles, highlight: true },
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchModalOpen(false);
      setSearchQuery('');
    }
  };

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Top MoES & NCPOR Official Bar */}
      <header className="bg-navy-950 text-slate-300 text-xs py-1.5 px-4 sm:px-8 border-b border-polar-900/60 flex justify-between items-center z-50">
        <div className="flex items-center space-x-3">
          <span className="font-semibold text-sky-400 tracking-wide">भारत सरकार • GOVERNMENT OF INDIA</span>
          <span className="hidden md:inline text-slate-500">|</span>
          <span className="hidden md:inline text-slate-300">Ministry of Earth Sciences (MoES)</span>
          <span className="hidden lg:inline text-slate-500">|</span>
          <span className="hidden lg:inline text-slate-300">National Centre for Polar and Ocean Research (NCPOR)</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="bg-polar-900/80 text-sky-300 px-2 py-0.5 rounded text-[11px] font-medium border border-polar-700">
            SIH 2026 • PS 26063
          </span>
          <a href="#footer" className="text-slate-400 hover:text-white transition">About NCPOR</a>
        </div>
      </header>

      {/* Main Navigation Bar */}
      <nav className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-200 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-polar-900 via-polar-700 to-sky-400 flex items-center justify-center text-white shadow-polar group-hover:scale-105 transition-transform duration-200">
                <Compass className="w-6 h-6 animate-pulse text-cyan-200" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1.5">
                  <span className="text-xl font-black tracking-tight text-navy-900">POLAR<span className="text-polar-600">SCIENCE</span></span>
                  <span className="bg-sky-100 text-sky-800 text-[10px] font-bold px-1.5 py-0.5 rounded">PORTAL</span>
                </div>
                <span className="text-[10px] tracking-wider text-slate-500 font-medium -mt-1 uppercase">
                  Explore. Learn. Protect.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = isActive(link.path);
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      active
                        ? 'text-polar-700 bg-polar-50 font-semibold shadow-xs'
                        : 'text-slate-600 hover:text-polar-700 hover:bg-slate-50'
                    } ${link.highlight ? 'text-polar-600 hover:text-polar-700' : ''}`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-polar-600' : link.highlight ? 'text-polar-500' : 'text-slate-400'}`} />
                    <span>{link.name}</span>
                    {link.highlight && (
                      <span className="bg-gradient-to-r from-cyan-500 to-polar-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-xs">
                        AI
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {/* Search Modal Trigger */}
              <button
                onClick={() => setSearchModalOpen(true)}
                className="p-2 text-slate-500 hover:text-polar-700 hover:bg-polar-50 rounded-lg transition"
                title="Search research and media"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Authenticated User Menu */}
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                    className="flex items-center space-x-2 p-1.5 rounded-lg hover:bg-slate-100 transition border border-slate-200"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-polar-600 to-sky-400 text-white flex items-center justify-center font-bold text-xs shadow-xs">
                      {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                    </div>
                    <div className="hidden lg:flex flex-col text-left">
                      <span className="text-xs font-semibold text-slate-800 leading-tight truncate max-w-[120px]">
                        {user.fullName || user.username}
                      </span>
                      <span className="text-[10px] text-polar-600 font-medium">
                        {user.role?.replace('ROLE_', '')}
                      </span>
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {/* Dropdown Popover */}
                  {profileDropdownOpen && (
                    <div 
                      className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-100 py-1 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                      onClick={() => setProfileDropdownOpen(false)}
                    >
                      <div className="px-4 py-2 border-b border-slate-100">
                        <p className="text-xs text-slate-500">Signed in as</p>
                        <p className="text-sm font-semibold text-slate-900 truncate">{user.email}</p>
                        <span className="inline-block mt-1 bg-polar-100 text-polar-800 text-[10px] font-semibold px-2 py-0.5 rounded">
                          {user.role}
                        </span>
                      </div>

                      <Link
                        to="/user/dashboard"
                        className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-polar-50 hover:text-polar-700 transition"
                      >
                        <User className="w-4 h-4 mr-2 text-slate-400" />
                        My Dashboard & Bookmarks
                      </Link>

                      {isResearcher && (
                        <Link
                          to="/researcher/dashboard"
                          className="flex items-center px-4 py-2 text-sm text-slate-700 hover:bg-polar-50 hover:text-polar-700 transition"
                        >
                          <FileText className="w-4 h-4 mr-2 text-slate-400" />
                          Researcher Portal
                        </Link>
                      )}

                      {isAdmin && (
                        <Link
                          to="/admin/dashboard"
                          className="flex items-center px-4 py-2 text-sm text-emerald-700 font-medium hover:bg-emerald-50 transition"
                        >
                          <ShieldAlert className="w-4 h-4 mr-2 text-emerald-600" />
                          Admin Dashboard
                        </Link>
                      )}

                      <div className="border-t border-slate-100 my-1"></div>

                      <button
                        onClick={logout}
                        className="flex w-full items-center px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 transition"
                      >
                        <LogOut className="w-4 h-4 mr-2 text-rose-500" />
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link
                    to="/login"
                    className="text-xs sm:text-sm font-medium text-slate-700 hover:text-polar-600 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="text-xs sm:text-sm font-medium bg-polar-600 hover:bg-polar-700 text-white px-3.5 py-1.5 rounded-lg shadow-xs transition"
                  >
                    Register
                  </Link>
                </div>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-4 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center space-x-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-polar-50 hover:text-polar-700"
                >
                  <Icon className="w-4 h-4 text-slate-400" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
            {isAdmin && (
              <Link
                to="/admin/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center space-x-2 px-3 py-2.5 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50"
              >
                <ShieldAlert className="w-4 h-4 text-emerald-600" />
                <span>Admin Dashboard</span>
              </Link>
            )}
          </div>
        )}
      </nav>

      {/* Global Search Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm z-50 flex items-start justify-center pt-20 px-4">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <form onSubmit={handleSearchSubmit} className="relative p-4 border-b border-slate-100 flex items-center">
              <Search className="w-5 h-5 text-slate-400 mr-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search reports, datasets, publications, photos, videos..."
                className="w-full text-base outline-hidden text-slate-900 placeholder:text-slate-400"
                autoFocus
              />
              <button
                type="button"
                onClick={() => setSearchModalOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-700"
              >
                <X className="w-5 h-5" />
              </button>
            </form>
            <div className="p-4 bg-slate-50 text-xs text-slate-500">
              <p className="font-semibold text-slate-700 mb-2">Popular Searches:</p>
              <div className="flex flex-wrap gap-2">
                {['Antarctic temperature', 'Sea ice extent', 'Bharati Station', 'Kongsfjorden', 'IndARC', 'Ice core drilling'].map((term) => (
                  <button
                    key={term}
                    onClick={() => {
                      setSearchQuery(term);
                      navigate(`/search?q=${encodeURIComponent(term)}`);
                      setSearchModalOpen(false);
                    }}
                    className="bg-white border border-slate-200 hover:border-polar-400 hover:text-polar-700 px-2.5 py-1 rounded-md transition"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
