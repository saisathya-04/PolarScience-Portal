import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck, ExternalLink, Globe, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="footer" className="bg-navy-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Col 1: Identity */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-polar-900 to-sky-400 flex items-center justify-center text-white shadow-polar">
                <Compass className="w-5 h-5 text-cyan-200" />
              </div>
              <span className="text-xl font-black text-white tracking-tight">POLAR<span className="text-polar-400">SCIENCE</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              India's Integrated Polar Science Outreach, Knowledge Repository and Media Dissemination Portal.
              Empowering researchers, educators, students, and citizens.
            </p>
            <div className="text-[11px] text-sky-400 font-semibold bg-polar-950/80 p-2.5 rounded-lg border border-polar-900">
              Smart India Hackathon 2026 • Problem Statement ID: 26063
            </div>
          </div>

          {/* Col 2: Research Stations */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">India's Polar Stations</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center justify-between">
                <span>Bharati Station</span>
                <span className="text-[10px] bg-slate-800 text-sky-300 px-1.5 py-0.5 rounded">Antarctica (69°S)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Maitri Station</span>
                <span className="text-[10px] bg-slate-800 text-sky-300 px-1.5 py-0.5 rounded">Antarctica (70°S)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Himadri Station</span>
                <span className="text-[10px] bg-slate-800 text-cyan-300 px-1.5 py-0.5 rounded">Arctic (79°N)</span>
              </li>
              <li className="flex items-center justify-between">
                <span>IndARC Observatory</span>
                <span className="text-[10px] bg-slate-800 text-cyan-300 px-1.5 py-0.5 rounded">Svalbard Fjord</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Himansh Station</span>
                <span className="text-[10px] bg-slate-800 text-teal-300 px-1.5 py-0.5 rounded">Himalayas (4,080m)</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Portal Modules */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Quick Navigation</h3>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/repository" className="hover:text-white transition">Knowledge Repository</Link></li>
              <li><Link to="/media" className="hover:text-white transition">Media Gallery (Photos & 4K Video)</Link></li>
              <li><Link to="/learn" className="hover:text-white transition">Learn & Explore for Students</Link></li>
              <li><Link to="/ai-studio" className="hover:text-white transition">AI Content Studio</Link></li>
              <li><Link to="/repository?contentType=DATASET" className="hover:text-white transition">Scientific Datasets</Link></li>
              <li><Link to="/repository?contentType=REPORT" className="hover:text-white transition">Expedition Reports</Link></li>
            </ul>
          </div>

          {/* Col 4: Institutional Attribution */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-3">Government Nodal Agency</h3>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-200">National Centre for Polar and Ocean Research (NCPOR)</strong><br />
              Ministry of Earth Sciences, Government of India<br />
              Headland Sada, Vasco-da-Gama, Goa - 403804, India
            </p>
            <div className="pt-2">
              <a 
                href="https://ncpor.res.in" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center text-xs text-sky-400 hover:text-sky-300 transition"
              >
                <span>Visit Official NCPOR Portal</span>
                <ExternalLink className="w-3 h-3 ml-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500">
          <p>© 2026 POLARSCIENCE Portal • Ministry of Earth Sciences (MoES), Govt. of India. All rights reserved.</p>
          <p className="mt-2 sm:mt-0 flex items-center">
            Designed with <Heart className="w-3.5 h-3.5 mx-1 text-rose-500 fill-rose-500" /> for Smart India Hackathon 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
