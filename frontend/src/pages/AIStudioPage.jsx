import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Sparkles, 
  FileText, 
  GraduationCap, 
  Newspaper, 
  Share2, 
  HelpCircle, 
  UploadCloud, 
  Copy, 
  Download, 
  Check, 
  ArrowRight, 
  Lightbulb, 
  Layers, 
  Award, 
  RotateCcw,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import api from '../services/api';
import SocialCardPreview from '../components/SocialCardPreview';

export default function AIStudioPage() {
  const [searchParams] = useSearchParams();
  const initialResearchId = searchParams.get('researchId');
  const initialAction = searchParams.get('action');

  const [activeMode, setActiveMode] = useState(initialAction || 'summary'); // summary, simplify, article, quiz, social
  const [inputText, setInputText] = useState('');
  const [inputTitle, setInputTitle] = useState('');
  const [selectedResearchId, setSelectedResearchId] = useState(initialResearchId || '');
  const [researchList, setResearchList] = useState([]);
  
  // Controls
  const [audience, setAudience] = useState('SCHOOL_STUDENT');
  const [difficulty, setDifficulty] = useState('BEGINNER');
  const [questionCount, setQuestionCount] = useState(5);
  const [questionType, setQuestionType] = useState('MCQ');
  const [socialPlatform, setSocialPlatform] = useState('Instagram');
  const [socialTone, setSocialTone] = useState('Engaging');

  // Execution states
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState('');

  // Interactive Quiz Taking inside AI Studio
  const [userQuizAnswers, setUserQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  useEffect(() => {
    const loadResearchOptions = async () => {
      try {
        const res = await api.get('/research?size=20');
        setResearchList(res.data.content || []);

        if (initialResearchId) {
          const item = res.data.content.find((r) => r.id.toString() === initialResearchId);
          if (item) {
            setInputTitle(item.title);
            setInputText(item.extractedText || item.description);
          }
        }
      } catch (err) {
        console.error(err);
      }
    };
    loadResearchOptions();
  }, [initialResearchId]);

  const handleSelectResearch = (e) => {
    const id = e.target.value;
    setSelectedResearchId(id);
    if (!id) {
      setInputTitle('');
      setInputText('');
      return;
    }
    const item = researchList.find((r) => r.id.toString() === id);
    if (item) {
      setInputTitle(item.title);
      setInputText(item.extractedText || item.description);
    }
  };

  const handleFileUpload = async (file) => {
    if (!file) return;
    try {
      setLoading(true);
      setUploadStatus(`Extracting text from ${file.name}...`);
      const formData = new FormData();
      formData.append('file', file);

      const res = await api.post('/ai/upload-and-extract', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setInputTitle(res.data.fileName.replace(/\.[^/.]+$/, ''));
      setInputText(res.data.extractedText || 'Extracted document content loaded successfully.');
      setUploadStatus(`Successfully extracted text from ${file.name}!`);
      setTimeout(() => setUploadStatus(''), 4000);
    } catch (err) {
      setUploadStatus('File processing failed. Please try a TXT or PDF file.');
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const handleGenerate = async () => {
    if (!inputText.trim()) {
      alert('Please enter or upload scientific research text first!');
      return;
    }

    try {
      setLoading(true);
      setResult(null);
      setQuizSubmitted(false);
      setUserQuizAnswers({});

      if (activeMode === 'summary') {
        const res = await api.post('/ai/summarize', {
          text: inputText,
          title: inputTitle,
          researchId: selectedResearchId ? Number(selectedResearchId) : null,
        });
        setResult(res.data);
      } else if (activeMode === 'simplify') {
        const res = await api.post('/ai/simplify', {
          text: inputText,
          targetAudience: audience,
          difficulty: difficulty,
          researchId: selectedResearchId ? Number(selectedResearchId) : null,
        });
        setResult(res.data);
      } else if (activeMode === 'article') {
        const res = await api.post('/ai/article', {
          text: inputText,
          topic: inputTitle,
          researchId: selectedResearchId ? Number(selectedResearchId) : null,
        });
        setResult(res.data);
      } else if (activeMode === 'quiz') {
        const res = await api.post('/ai/quiz', {
          text: inputText,
          questionCount: Number(questionCount),
          questionType: questionType,
          difficulty: difficulty,
          targetAudience: audience,
          researchId: selectedResearchId ? Number(selectedResearchId) : null,
        });
        setResult(res.data);
      } else if (activeMode === 'social') {
        const res = await api.post('/ai/social', {
          text: inputText,
          platform: socialPlatform,
          tone: socialTone,
          researchId: selectedResearchId ? Number(selectedResearchId) : null,
        });
        setResult(res.data);
      }
    } catch (err) {
      console.error('AI Generation Error:', err);
      alert('Failed to generate AI content. Please verify backend connection.');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleQuizOptionSelect = (qIdx, opt) => {
    if (quizSubmitted) return;
    setUserQuizAnswers({ ...userQuizAnswers, [qIdx]: opt });
  };

  const evaluateQuiz = () => {
    if (!result || !result.questions) return;
    let score = 0;
    result.questions.forEach((q, idx) => {
      if (userQuizAnswers[idx] && userQuizAnswers[idx].trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const sidebarModes = [
    { id: 'summary', label: 'Generate Summary', icon: FileText, desc: 'Executive briefing & key findings' },
    { id: 'simplify', label: 'Simplify for Students', icon: GraduationCap, desc: 'Easy analogies & key takeaways' },
    { id: 'article', label: 'Generate Article', icon: Newspaper, desc: 'Publication-ready science stories' },
    { id: 'quiz', label: 'Generate Quiz', icon: HelpCircle, desc: 'Interactive MCQs & True/False' },
    { id: 'social', label: 'Social Media Post', icon: Share2, desc: 'Instagram, LinkedIn & X posts' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-navy-950 via-polar-900 to-navy-900 text-white rounded-3xl p-8 shadow-frost border border-polar-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 bg-sky-500/20 text-sky-300 text-xs font-bold px-3 py-1 rounded-full border border-sky-400/30 mb-2">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>AI-Driven Scientific Transformation Studio</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white">AI Content Studio</h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            Bridge the gap between complex polar research and public understanding. Transform expedition datasets and reports into summaries, student lessons, quizzes, and social media releases.
          </p>
        </div>
      </div>

      {/* Two-Column Studio Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT SIDEBAR MODES */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-3 pt-2 pb-1">
            Choose AI Transformation
          </p>
          {sidebarModes.map((mode) => {
            const Icon = mode.icon;
            const active = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                onClick={() => {
                  setActiveMode(mode.id);
                  setResult(null);
                }}
                className={`w-full text-left p-3.5 rounded-xl transition-all flex items-start space-x-3 ${
                  active
                    ? 'bg-polar-600 text-white shadow-md'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <div className={`p-2 rounded-lg shrink-0 ${active ? 'bg-white/20 text-white' : 'bg-white text-polar-600 shadow-xs'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-snug">{mode.label}</p>
                  <p className={`text-[11px] mt-0.5 ${active ? 'text-sky-100' : 'text-slate-500'}`}>{mode.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* MAIN INPUT & SETTINGS AREA */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <h2 className="text-base font-bold text-navy-900 flex items-center space-x-2">
                <span>Input Scientific Source</span>
              </h2>

              {/* Research Dropdown Quick Loader */}
              <div className="flex items-center space-x-2">
                <span className="text-xs text-slate-500 shrink-0">Or pick from repo:</span>
                <select
                  value={selectedResearchId}
                  onChange={handleSelectResearch}
                  className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2 outline-hidden focus:border-polar-500 max-w-[220px] truncate"
                >
                  <option value="">-- Choose Repository Item --</option>
                  {researchList.map((r) => (
                    <option key={r.id} value={r.id}>{r.title}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Document Drag & Drop Area */}
            <div
              onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-6 text-center transition ${
                dragActive ? 'border-polar-500 bg-polar-50' : 'border-slate-300 hover:border-polar-400 bg-slate-50/50'
              }`}
            >
              <UploadCloud className="w-8 h-8 text-polar-500 mx-auto mb-2" />
              <p className="text-xs font-bold text-slate-800">
                Drag & drop a file here, or{' '}
                <label className="text-polar-600 hover:underline cursor-pointer">
                  browse
                  <input
                    type="file"
                    accept=".pdf,.txt,.docx,.csv"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files[0])}
                  />
                </label>
              </p>
              <p className="text-[11px] text-slate-400 mt-1">Supported: PDF, TXT, DOCX (Max 50MB) with auto text extraction</p>
              {uploadStatus && (
                <p className="text-xs text-polar-700 font-semibold mt-2">{uploadStatus}</p>
              )}
            </div>

            {/* Paste Research Text Textarea */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-slate-700 uppercase tracking-wider">
                  Source Research Text
                </label>
                <span className="text-slate-400">{inputText.length} characters</span>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Paste research paper abstract, expedition report excerpt, or scientific dataset description here..."
                rows={5}
                className="w-full text-xs sm:text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl p-3.5 outline-hidden focus:border-polar-500 focus:bg-white transition"
              ></textarea>
            </div>

            {/* Dynamic Controls based on selected mode */}
            {activeMode === 'simplify' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-sky-50/50 rounded-xl border border-sky-100">
                <div>
                  <label className="block text-xs font-bold text-sky-900 uppercase mb-1.5">
                    Target Audience
                  </label>
                  <select
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-white border border-sky-200 rounded-lg p-2.5"
                  >
                    <option value="SCHOOL_STUDENT">School Student</option>
                    <option value="COLLEGE_STUDENT">College Student</option>
                    <option value="GENERAL_PUBLIC">General Public</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-sky-900 uppercase mb-1.5">
                    Difficulty Level
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-white border border-sky-200 rounded-lg p-2.5"
                  >
                    <option value="BEGINNER">Beginner (Analogies & Simple Words)</option>
                    <option value="INTERMEDIATE">Intermediate (Key Terms Explained)</option>
                    <option value="ADVANCED">Advanced (Scientific Context)</option>
                  </select>
                </div>
              </div>
            )}

            {activeMode === 'quiz' && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-emerald-50/50 rounded-xl border border-emerald-100">
                <div>
                  <label className="block text-xs font-bold text-emerald-900 uppercase mb-1.5">
                    Number of Questions
                  </label>
                  <select
                    value={questionCount}
                    onChange={(e) => setQuestionCount(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-white border border-emerald-200 rounded-lg p-2.5"
                  >
                    <option value="5">5 Questions</option>
                    <option value="10">10 Questions</option>
                    <option value="15">15 Questions</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-emerald-900 uppercase mb-1.5">
                    Question Type
                  </label>
                  <select
                    value={questionType}
                    onChange={(e) => setQuestionType(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-white border border-emerald-200 rounded-lg p-2.5"
                  >
                    <option value="MCQ">Multiple Choice (MCQ)</option>
                    <option value="TRUE_FALSE">True / False</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-emerald-900 uppercase mb-1.5">
                    Difficulty Level
                  </label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-white border border-emerald-200 rounded-lg p-2.5"
                  >
                    <option value="BEGINNER">Beginner</option>
                    <option value="INTERMEDIATE">Intermediate</option>
                    <option value="ADVANCED">Advanced</option>
                  </select>
                </div>
              </div>
            )}

            {activeMode === 'social' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
                <div>
                  <label className="block text-xs font-bold text-indigo-900 uppercase mb-1.5">
                    Platform
                  </label>
                  <select
                    value={socialPlatform}
                    onChange={(e) => setSocialPlatform(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-white border border-indigo-200 rounded-lg p-2.5"
                  >
                    <option value="Instagram">Instagram (With Visual Card)</option>
                    <option value="LinkedIn">LinkedIn (Executive & Scientific)</option>
                    <option value="Twitter">X / Twitter (Bite-sized & Hashtags)</option>
                    <option value="Facebook">Facebook (Community Outreach)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-indigo-900 uppercase mb-1.5">
                    Tone of Voice
                  </label>
                  <select
                    value={socialTone}
                    onChange={(e) => setSocialTone(e.target.value)}
                    className="w-full text-xs font-semibold text-slate-800 bg-white border border-indigo-200 rounded-lg p-2.5"
                  >
                    <option value="Engaging">Engaging & Inspiring</option>
                    <option value="Scientific">Rigorous & Scientific</option>
                    <option value="Educational">Educational & Simple</option>
                  </select>
                </div>
              </div>
            )}

            {/* Action Trigger Button */}
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-polar-600 to-sky-500 hover:from-polar-700 hover:to-sky-600 text-white font-bold py-3 px-6 rounded-xl shadow-md transition flex items-center justify-center space-x-2 text-sm disabled:opacity-50"
            >
              <Sparkles className="w-5 h-5 text-cyan-200" />
              <span>
                {loading ? 'Processing through PolarScience AI Engine...' : `Generate ${sidebarModes.find(m => m.id === activeMode)?.label}`}
              </span>
            </button>
          </div>

          {/* GENERATED OUTPUT AREA */}
          {result && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
              {/* Output Header */}
              <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-100 gap-3">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
                  <h3 className="text-base font-bold text-navy-900">
                    Generated Result: {sidebarModes.find(m => m.id === activeMode)?.label}
                  </h3>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => copyToClipboard(JSON.stringify(result, null, 2))}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg transition"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* MODE 1: SUMMARY */}
              {activeMode === 'summary' && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xl font-bold text-navy-900">{result.title}</h4>
                    <p className="mt-3 text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                      {result.executiveSummary}
                    </p>
                  </div>

                  {result.keyFindings && (
                    <div className="space-y-2">
                      <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Key Findings</h5>
                      <ul className="space-y-2">
                        {result.keyFindings.map((finding, idx) => (
                          <li key={idx} className="flex items-start text-xs sm:text-sm text-slate-800 bg-sky-50/50 p-2.5 rounded-lg border border-sky-100">
                            <span className="w-5 h-5 rounded-full bg-sky-200 text-sky-900 font-bold text-xs flex items-center justify-center mr-2.5 shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <span>{finding}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.importantFacts && (
                    <div className="space-y-2">
                      <h5 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Important Facts</h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {result.importantFacts.map((fact, idx) => (
                          <div key={idx} className="p-3 bg-amber-50/60 border border-amber-200/60 rounded-xl text-xs text-amber-900">
                            • {fact}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {result.researchSignificance && (
                    <div className="p-4 bg-polar-50 rounded-xl border border-polar-100 text-xs sm:text-sm text-polar-950">
                      <strong className="font-bold text-polar-900 block mb-1">Research Significance:</strong>
                      {result.researchSignificance}
                    </div>
                  )}
                </div>
              )}

              {/* MODE 2: SIMPLIFY FOR STUDENTS */}
              {activeMode === 'simplify' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-3">
                    <span className="text-xs font-bold text-polar-600 uppercase">Topic Concept</span>
                    <h4 className="text-xl font-bold text-navy-900 mt-0.5">{result.topic}</h4>
                  </div>

                  <div className="bg-sky-50/70 p-5 rounded-2xl border border-sky-100 space-y-2">
                    <span className="text-xs font-bold text-sky-900 uppercase tracking-wider">Simple Explanation</span>
                    <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-normal">
                      {result.simpleExplanation}
                    </p>
                  </div>

                  <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-100 space-y-1">
                    <span className="text-xs font-bold text-emerald-900 uppercase tracking-wider">Why It Matters</span>
                    <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
                      {result.whyItMatters}
                    </p>
                  </div>

                  {result.keyPoints && (
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Key Points to Remember</span>
                      <ul className="space-y-1.5">
                        {result.keyPoints.map((pt, i) => (
                          <li key={i} className="flex items-center text-xs sm:text-sm text-slate-700">
                            <span className="w-1.5 h-1.5 rounded-full bg-polar-500 mr-2 shrink-0"></span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.didYouKnow && (
                    <div className="p-4 bg-amber-50 rounded-xl border border-amber-200 flex items-start space-x-3">
                      <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-amber-950 font-medium leading-relaxed">
                        {result.didYouKnow}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* MODE 3: ARTICLE */}
              {activeMode === 'article' && (
                <div className="space-y-6">
                  <div className="border-b border-slate-100 pb-4">
                    <h4 className="text-2xl font-black text-navy-900 leading-tight">{result.title}</h4>
                    <p className="text-sm text-slate-500 mt-1 font-medium">{result.subtitle}</p>
                    <div className="flex items-center space-x-3 text-xs text-slate-400 mt-3">
                      <span>{result.authorByline}</span>
                      <span>•</span>
                      <span>{result.readTime}</span>
                    </div>
                  </div>

                  <div className="prose prose-slate max-w-none text-sm leading-relaxed space-y-4 text-slate-700">
                    <p className="text-base font-medium text-slate-900 leading-relaxed">
                      {result.introduction}
                    </p>

                    <h5 className="text-sm font-bold text-navy-900 pt-2">Breakthrough Findings</h5>
                    <ul className="space-y-2">
                      {result.mainFindings && result.mainFindings.map((f, i) => (
                        <li key={i} className="text-xs sm:text-sm">{f}</li>
                      ))}
                    </ul>

                    <h5 className="text-sm font-bold text-navy-900 pt-2">Scientific Context</h5>
                    <p>{result.scientificContext}</p>

                    <h5 className="text-sm font-bold text-navy-900 pt-2">Global Planetary Implications</h5>
                    <p>{result.whyItMatters}</p>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs italic">
                      {result.conclusion}
                    </div>
                  </div>
                </div>
              )}

              {/* MODE 4: QUIZ (Interactive runner) */}
              {activeMode === 'quiz' && result.questions && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <h4 className="text-lg font-bold text-navy-900">{result.quizTitle}</h4>
                      <p className="text-xs text-slate-500">{result.topic}</p>
                    </div>
                    {quizSubmitted && (
                      <div className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1.5 rounded-xl">
                        Score: {quizScore} / {result.questions.length} ({Math.round((quizScore / result.questions.length) * 100)}%)
                      </div>
                    )}
                  </div>

                  <div className="space-y-5">
                    {result.questions.map((q, qIdx) => {
                      const selected = userQuizAnswers[qIdx];
                      const isCorrect = selected && selected.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase();

                      return (
                        <div key={qIdx} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                          <p className="text-sm font-bold text-slate-900">
                            {qIdx + 1}. {q.question}
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {q.options.map((opt, optIdx) => {
                              const isSelected = selected === opt;
                              let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';

                              if (isSelected) {
                                btnStyle = 'bg-polar-600 border-polar-600 text-white font-bold';
                              }

                              if (quizSubmitted) {
                                if (opt.trim().toLowerCase() === q.correctAnswer.trim().toLowerCase()) {
                                  btnStyle = 'bg-emerald-600 text-white border-emerald-600 font-bold';
                                } else if (isSelected && !isCorrect) {
                                  btnStyle = 'bg-rose-500 text-white border-rose-500 font-bold';
                                }
                              }

                              return (
                                <button
                                  key={optIdx}
                                  onClick={() => handleQuizOptionSelect(qIdx, opt)}
                                  className={`p-2.5 rounded-lg border text-xs text-left transition ${btnStyle}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>

                          {quizSubmitted && (
                            <div className="mt-2 p-2.5 bg-white rounded-lg border border-slate-200 text-xs text-slate-600 flex items-start space-x-2">
                              {isCorrect ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                              ) : (
                                <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                              )}
                              <div>
                                <strong className="text-slate-800">Explanation: </strong>
                                {q.explanation}
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {!quizSubmitted ? (
                    <button
                      onClick={evaluateQuiz}
                      className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition"
                    >
                      Submit Quiz & View Score
                    </button>
                  ) : (
                    <button
                      onClick={() => { setQuizSubmitted(false); setUserQuizAnswers({}); }}
                      className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition flex items-center justify-center space-x-1"
                    >
                      <RotateCcw className="w-3.5 h-3.5 mr-1" />
                      <span>Retake Quiz</span>
                    </button>
                  )}
                </div>
              )}

              {/* MODE 5: SOCIAL MEDIA GENERATOR */}
              {activeMode === 'social' && (
                <SocialCardPreview socialData={result} />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
