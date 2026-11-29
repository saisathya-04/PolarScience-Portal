import React, { useState, useRef } from 'react';
import { Copy, Check, Download, Share2, Compass, Sparkles } from 'lucide-react';

export default function SocialCardPreview({ socialData }) {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef(null);

  if (!socialData) return null;

  const fullTextToCopy = `${socialData.caption || ''}\n\n${(socialData.hashtags || []).join(' ')}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullTextToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadCard = () => {
    // Canvas-based image capture of card
    const svgData = `
      <svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#07192f"/>
            <stop offset="50%" stop-color="#0c2b4e"/>
            <stop offset="100%" stop-color="#0284c7"/>
          </linearGradient>
        </defs>
        <rect width="600" height="600" fill="url(#grad)"/>
        <circle cx="550" cy="50" r="180" fill="rgba(56, 189, 248, 0.08)"/>
        <circle cx="50" cy="550" r="150" fill="rgba(255, 255, 255, 0.04)"/>
        
        <text x="40" y="60" fill="#38bdf8" font-size="14" font-family="system-ui, sans-serif" font-weight="bold" letter-spacing="1">POLARSCIENCE • NCPOR / MoES</text>
        <text x="40" y="80" fill="#94a3b8" font-size="12" font-family="system-ui, sans-serif">EXPLORE. LEARN. PROTECT.</text>
        
        <rect x="40" y="110" width="160" height="28" rx="14" fill="rgba(56, 189, 248, 0.2)"/>
        <text x="55" y="129" fill="#e0f2fe" font-size="12" font-family="system-ui, sans-serif" font-weight="bold">${socialData.cardBadge || 'POLAR DISCOVERY'}</text>
        
        <text x="40" y="190" fill="#ffffff" font-size="28" font-family="system-ui, sans-serif" font-weight="bold">${socialData.cardTitle || 'Antarctica & Climate'}</text>
        <text x="40" y="225" fill="#bae6fd" font-size="16" font-family="system-ui, sans-serif">${socialData.cardSubtitle || 'National Centre for Polar and Ocean Research'}</text>
        
        <rect x="40" y="270" width="520" height="190" rx="16" fill="rgba(255, 255, 255, 0.08)" stroke="rgba(56, 189, 248, 0.25)" stroke-width="1"/>
        <text x="70" y="320" fill="#38bdf8" font-size="22" font-family="Georgia, serif">“</text>
        <foreignObject x="70" y="310" width="460" height="130">
          <div xmlns="http://www.w3.org/1999/xhtml" style="color: #f8fafc; font-size: 18px; line-height: 1.5; font-family: system-ui, sans-serif; font-weight: 500;">
            ${socialData.cardFact || 'Did you know Antarctic sea ice plays an important role in regulating Earth climate?'}
          </div>
        </foreignObject>
        
        <text x="40" y="520" fill="#7dd3fc" font-size="14" font-family="system-ui, sans-serif">${(socialData.hashtags || ['#PolarScience', '#Antarctica', '#NCPOR']).slice(0, 4).join('  ')}</text>
        <text x="40" y="560" fill="#64748b" font-size="12" font-family="system-ui, sans-serif">Discover open datasets & research on PolarScience Portal</text>
      </svg>
    `;

    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const URL = window.URL || window.webkitURL || window;
    const blobURL = URL.createObjectURL(blob);
    
    const image = new window.Image();
    image.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 600;
      const context = canvas.getContext('2d');
      context.drawImage(image, 0, 0);
      
      const pngUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.download = `polarscience-${socialData.platform?.toLowerCase() || 'post'}-card.png`;
      downloadLink.href = pngUrl;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };
    image.src = blobURL;
  };

  return (
    <div className="space-y-6">
      {/* Post Content Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="bg-sky-100 text-sky-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
            {socialData.platform || 'Instagram'} Ready
          </span>
          <span className="text-xs text-slate-500">Optimized copy & hashtags</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleCopy}
            className="flex items-center space-x-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xs transition"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
            <span>{copied ? 'Copied!' : 'Copy Text'}</span>
          </button>
          <button
            onClick={handleDownloadCard}
            className="flex items-center space-x-1.5 bg-polar-600 hover:bg-polar-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-xs transition"
          >
            <Download className="w-4 h-4 text-cyan-200" />
            <span>Download Visual Card</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Visual Instagram / Social Card Preview */}
        <div className="flex flex-col items-center">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 self-start">
            Visual Card Preview (Ready to Share)
          </p>
          <div
            ref={cardRef}
            className="w-full max-w-sm aspect-square rounded-2xl bg-polar-gradient p-6 text-white shadow-2xl flex flex-col justify-between relative overflow-hidden border border-polar-400/20"
          >
            {/* Ambient glows */}
            <div className="absolute -top-12 -right-12 w-36 h-36 bg-sky-400/20 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-cyan-400/15 rounded-full blur-xl pointer-events-none"></div>

            {/* Header */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 rounded-lg bg-sky-500/30 border border-sky-400/40 flex items-center justify-center">
                    <Compass className="w-3.5 h-3.5 text-cyan-300" />
                  </div>
                  <span className="text-[11px] font-black tracking-wider text-sky-200 uppercase">
                    POLARSCIENCE
                  </span>
                </div>
                <span className="bg-white/10 text-cyan-200 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-cyan-300/30">
                  {socialData.cardBadge || 'NCPOR • MoES'}
                </span>
              </div>

              <h4 className="text-xl font-black text-white leading-tight">
                {socialData.cardTitle || 'Earth’s Giant Ice Shield'}
              </h4>
              <p className="text-xs text-sky-200/80 mt-0.5">
                {socialData.cardSubtitle || 'Antarctica Cryosphere Research'}
              </p>
            </div>

            {/* Highlighted Quote / Fact Box */}
            <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/15 my-2">
              <span className="text-sky-300 text-xl font-serif">“</span>
              <p className="text-sm font-medium text-white leading-relaxed -mt-2">
                {socialData.cardFact || 'Antarctic ice reflects up to 90% of solar radiation directly back into space, stabilizing planetary temperatures.'}
              </p>
            </div>

            {/* Footer / Hashtags */}
            <div>
              <div className="flex flex-wrap gap-1.5 text-[11px] text-cyan-300 font-medium">
                {(socialData.hashtags || ['#PolarScience', '#Antarctica', '#NCPOR']).slice(0, 4).map((h, i) => (
                  <span key={i}>{h}</span>
                ))}
              </div>
              <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-300">
                <span>National Centre for Polar and Ocean Research</span>
                <span className="font-semibold text-sky-300">Explore on Portal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copy text area */}
        <div className="space-y-4">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            Generated Caption & Hashtags
          </p>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <div className="whitespace-pre-line text-sm text-slate-800 leading-relaxed font-normal">
              {socialData.caption}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap gap-1.5">
              {(socialData.hashtags || []).map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-polar-100 text-polar-800 text-xs font-semibold px-2 py-0.5 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            {socialData.callToAction && (
              <div className="mt-3 p-2.5 bg-sky-50 rounded-lg border border-sky-100 text-xs text-sky-800 font-medium">
                💡 <span className="font-semibold">Call to Action:</span> {socialData.callToAction}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
