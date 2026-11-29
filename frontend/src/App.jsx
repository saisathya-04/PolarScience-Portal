import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import HomePage from './pages/HomePage';
import RepositoryPage from './pages/RepositoryPage';
import ResearchDetailPage from './pages/ResearchDetailPage';
import MediaGalleryPage from './pages/MediaGalleryPage';
import LearnPage from './pages/LearnPage';
import QuizDetailPage from './pages/QuizDetailPage';
import AIStudioPage from './pages/AIStudioPage';
import SearchResultsPage from './pages/SearchResultsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import UserDashboardPage from './pages/UserDashboardPage';
import ResearcherDashboardPage from './pages/ResearcherDashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import NotFoundPage from './pages/NotFoundPage';

// Helper to scroll to top on route navigation
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-polar-200 selection:text-polar-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              {/* Public Discovery Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/repository" element={<RepositoryPage />} />
              <Route path="/research/:id" element={<ResearchDetailPage />} />
              <Route path="/media" element={<MediaGalleryPage />} />
              <Route path="/learn" element={<LearnPage />} />
              <Route path="/quiz/:id" element={<QuizDetailPage />} />
              <Route path="/search" element={<SearchResultsPage />} />

              {/* AI Content Studio (MoES PS 26063 Core Feature) */}
              <Route path="/ai-studio" element={<AIStudioPage />} />

              {/* Authentication */}
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />

              {/* User, Scientist & Administrator Portals */}
              <Route path="/user/dashboard" element={<UserDashboardPage />} />
              <Route path="/researcher/dashboard" element={<ResearcherDashboardPage />} />
              <Route path="/admin/dashboard" element={<AdminDashboardPage />} />

              {/* Catch-all 404 */}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}
