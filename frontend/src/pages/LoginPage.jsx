import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Compass, 
  Lock, 
  User, 
  ArrowRight, 
  AlertCircle, 
  Sparkles, 
  ShieldCheck, 
  GraduationCap, 
  BookOpen, 
  Loader2 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, quickLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const res = await login(username, password);
      if (res && res.success) {
        navigate(from, { replace: true });
      } else {
        setError(res?.message || 'Invalid username or password.');
      }
    } catch (err) {
      setError('An unexpected error occurred during sign in.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = async (roleName) => {
    try {
      setLoading(true);
      setError(null);
      const res = await quickLogin(roleName);
      if (res && res.success) {
        if (roleName === 'ADMIN') {
          navigate('/admin/dashboard', { replace: true });
        } else if (roleName === 'RESEARCHER') {
          navigate('/researcher/dashboard', { replace: true });
        } else {
          navigate(from === '/login' ? '/' : from, { replace: true });
        }
      } else {
        setError(res?.message || 'Quick login failed.');
      }
    } catch (err) {
      setError('Quick login failed. Ensure the backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  const demoAccounts = [
    {
      role: 'ADMIN',
      label: 'Portal Administrator',
      user: 'admin',
      desc: 'Content moderation, user roles, analytics & system management',
      icon: ShieldCheck,
      badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200'
    },
    {
      role: 'RESEARCHER',
      label: 'Senior Cryosphere Scientist',
      user: 'drsharma',
      desc: 'Upload expeditions, raw datasets, papers, track peer approvals',
      icon: Compass,
      badgeColor: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    {
      role: 'TEACHER',
      label: 'Polar Science Educator',
      user: 'teacher',
      desc: 'Smart India Hackathon education modules & curriculum tools',
      icon: BookOpen,
      badgeColor: 'bg-purple-100 text-purple-800 border-purple-200'
    },
    {
      role: 'STUDENT',
      label: 'Polar Science Scholar',
      user: 'student',
      desc: 'Interactive quizzes, simplified AI science notes & bookmarks',
      icon: GraduationCap,
      badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
    }
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 relative overflow-hidden">
      
      {/* Background Decorative Polar Elements */}
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-polar-300/30 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
        
        {/* Left: Login Form Card */}
        <div className="lg:col-span-7 bg-white rounded-3xl shadow-xl border border-slate-200/80 p-8 sm:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-polar-900 to-sky-500 flex items-center justify-center text-white shadow-polar">
                <Compass className="w-6 h-6 text-cyan-200" />
              </div>
              <div>
                <span className="text-xl font-black text-navy-950 tracking-tight">POLAR<span className="text-polar-600">SCIENCE</span></span>
                <span className="block text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Auth Gateway</span>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Welcome back</h2>
            <p className="text-sm text-slate-500 mt-1 mb-6">
              Sign in to access MoES & NCPOR polar datasets, bookmarks, and AI studio.
            </p>

            {error && (
              <div className="mb-6 bg-rose-50 border border-rose-200 text-rose-800 p-3.5 rounded-xl flex items-center space-x-3 text-sm">
                <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Username or Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username (e.g., drsharma or admin)"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-polar-500 focus:border-transparent transition"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    Password
                  </label>
                  <span className="text-xs text-polar-600 font-medium cursor-pointer hover:underline">
                    Forgot password?
                  </span>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-4 h-4" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-polar-500 focus:border-transparent transition"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 bg-gradient-to-r from-polar-700 via-polar-600 to-sky-600 hover:from-polar-800 hover:to-sky-700 text-white font-semibold rounded-xl text-sm shadow-md hover:shadow-lg transition flex items-center justify-center space-x-2 disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In to Portal</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Don't have an account?</span>
            <Link to="/register" className="font-semibold text-polar-600 hover:text-polar-800 transition">
              Create an account &rarr;
            </Link>
          </div>
        </div>

        {/* Right: One-Click Demo Personas for SIH Judges */}
        <div className="lg:col-span-5 bg-gradient-to-br from-navy-950 via-navy-900 to-polar-950 text-white rounded-3xl p-8 shadow-xl border border-polar-900/60 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-4 h-4" />
              <span>SIH 2026 Evaluation Hub</span>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-white mb-1">
              One-Click Demo Personas
            </h3>
            <p className="text-xs text-slate-300 mb-6">
              Instant login without typing credentials. Select any role to test portal privileges:
            </p>

            <div className="space-y-3">
              {demoAccounts.map((account) => {
                const Icon = account.icon;
                return (
                  <button
                    key={account.role}
                    type="button"
                    disabled={loading}
                    onClick={() => handleQuickLogin(account.role)}
                    className="w-full text-left p-3.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-cyan-400/50 transition duration-150 group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-lg bg-polar-800/80 group-hover:bg-cyan-500 flex items-center justify-center text-cyan-300 group-hover:text-navy-950 transition">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="text-sm font-bold text-white group-hover:text-cyan-200">
                          {account.label}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-slate-300">
                        {account.user}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 pl-9 leading-relaxed">
                      {account.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/10 text-center text-[11px] text-slate-400">
            <span>Problem Statement ID: </span>
            <span className="font-semibold text-cyan-300">26063</span> • 
            <span className="ml-1 text-slate-300">MoES / NCPOR</span>
          </div>
        </div>

      </div>
    </div>
  );
}
