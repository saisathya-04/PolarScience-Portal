import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft, Home, Search } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center py-16 px-4 bg-slate-50">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-polar-900 via-polar-700 to-sky-400 text-white flex items-center justify-center mx-auto shadow-polar mb-6">
          <Compass className="w-10 h-10 text-cyan-200 animate-pulse" />
        </div>
        
        <span className="text-xs font-bold text-polar-600 tracking-wider uppercase bg-polar-50 border border-polar-200 px-3 py-1 rounded-full">
          404 Error • Lost in Polar Blizzard
        </span>

        <h1 className="text-3xl font-black text-navy-950 tracking-tight mt-4 mb-2">
          Page Not Found
        </h1>
        <p className="text-sm text-slate-500 mb-8 leading-relaxed">
          The polar coordinates or scientific archive you requested could not be located. It may have drifted or been archived.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-5 py-2.5 bg-polar-600 hover:bg-polar-700 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center justify-center space-x-2"
          >
            <Home className="w-4 h-4" />
            <span>Return to Portal Home</span>
          </Link>
          <Link
            to="/repository"
            className="w-full sm:w-auto px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-semibold rounded-xl transition flex items-center justify-center space-x-2"
          >
            <Search className="w-4 h-4 text-slate-400" />
            <span>Search Repository</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
