import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  ArrowLeft, 
  Award, 
  ChevronRight,
  Sparkles
} from 'lucide-react';
import api from '../services/api';

export default function QuizDetailPage() {
  const { id } = useParams();
  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);

  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchQuiz = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/quiz/${id}`);
        setQuiz(res.data);
      } catch (err) {
        console.error('Error fetching quiz:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchQuiz();
  }, [id]);

  const handleSelectOption = (questionId, option) => {
    if (submitted) return;
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: option,
    });
  };

  const handleSubmitQuiz = async () => {
    try {
      setSubmitting(true);
      const res = await api.post(`/quiz/${id}/submit`, {
        answers: selectedAnswers,
      });
      setResult(res.data);
      setSubmitted(true);
    } catch (err) {
      console.error('Error submitting quiz:', err);
      alert('Error submitting answers.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetQuiz = () => {
    setSelectedAnswers({});
    setSubmitted(false);
    setResult(null);
    setCurrentQuestionIdx(0);
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-10 h-10 border-4 border-polar-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-slate-500 text-sm">Loading quiz challenge...</p>
      </div>
    );
  }

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-800">Quiz not found</h2>
        <Link to="/learn" className="mt-4 inline-block text-xs font-semibold text-polar-600">
          Back to Learn & Explore
        </Link>
      </div>
    );
  }

  const currentQ = quiz.questions[currentQuestionIdx];
  const totalQ = quiz.questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs text-slate-500">
        <Link to="/learn" className="hover:text-polar-600">Learn</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-slate-800 font-semibold truncate">{quiz.title}</span>
      </div>

      {/* Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="bg-sky-100 text-sky-800 font-bold px-2.5 py-0.5 rounded">
            {quiz.targetAudience?.replace('_', ' ')}
          </span>
          <span className="text-slate-400 font-medium">Difficulty: {quiz.difficulty}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-navy-900 leading-tight">
          {quiz.title}
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {quiz.description}
        </p>

        {/* Progress Bar */}
        {!submitted && (
          <div className="pt-3">
            <div className="flex justify-between text-xs text-slate-500 font-semibold mb-1">
              <span>Progress: Question {currentQuestionIdx + 1} of {totalQ}</span>
              <span>{answeredCount} of {totalQ} answered</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-polar-600 transition-all duration-300"
                style={{ width: `${((currentQuestionIdx + 1) / totalQ) * 100}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {/* RESULT VIEW (If Quiz Submitted) */}
      {submitted && result && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-md space-y-8 animate-in fade-in zoom-in-95 duration-200">
          <div className="text-center space-y-3 pb-6 border-b border-slate-100">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <Award className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-black text-navy-900">Quiz Completed!</h2>
            <div className="inline-block bg-slate-50 px-6 py-3 rounded-2xl border border-slate-200">
              <span className="text-3xl sm:text-4xl font-black text-polar-600">{result.score}</span>
              <span className="text-lg text-slate-400 font-bold"> / {result.totalQuestions}</span>
              <span className="block text-xs font-semibold text-slate-600 mt-1">
                Score: {result.percentage}% ({result.passed ? 'Passed 🎉' : 'Needs Practice 💪'})
              </span>
            </div>
          </div>

          {/* Feedback list */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-navy-900 uppercase tracking-wider">
              Detailed Question Analysis & Explanations:
            </h3>

            {result.feedback && result.feedback.map((f, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border ${
                  f.isCorrect ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/40 border-rose-200'
                } space-y-2`}
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">
                    {idx + 1}. {f.questionText}
                  </p>
                  {f.isCorrect ? (
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-0.5 rounded flex items-center shrink-0">
                      <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Correct
                    </span>
                  ) : (
                    <span className="bg-rose-100 text-rose-800 text-xs font-bold px-2 py-0.5 rounded flex items-center shrink-0">
                      <XCircle className="w-3.5 h-3.5 mr-1" /> Incorrect
                    </span>
                  )}
                </div>

                <div className="text-xs space-y-1">
                  <p className="text-slate-600">
                    <strong className="text-slate-700">Your Answer: </strong>
                    <span className={f.isCorrect ? 'text-emerald-700 font-semibold' : 'text-rose-700 line-through'}>
                      {f.selectedAnswer || 'Not answered'}
                    </span>
                  </p>
                  {!f.isCorrect && (
                    <p className="text-emerald-800 font-semibold">
                      Correct Answer: {f.correctAnswer}
                    </p>
                  )}
                </div>

                {f.explanation && (
                  <div className="pt-2 border-t border-slate-200/60 text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-800">Scientific Explanation: </strong>
                    {f.explanation}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
            <Link to="/learn" className="text-xs font-bold text-polar-600 hover:underline">
              ← Return to Learn Section
            </Link>
            <button
              onClick={resetQuiz}
              className="px-5 py-2.5 bg-polar-600 hover:bg-polar-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center space-x-1"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              <span>Retake This Quiz</span>
            </button>
          </div>
        </div>
      )}

      {/* QUIZ IN PROGRESS VIEW */}
      {!submitted && currentQ && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-6">
          <div>
            <span className="text-xs font-bold text-polar-600 uppercase tracking-wider">
              Question {currentQuestionIdx + 1} of {totalQ}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mt-2 leading-relaxed">
              {currentQ.questionText}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {[currentQ.optionA, currentQ.optionB, currentQ.optionC, currentQ.optionD]
              .filter(Boolean)
              .map((opt, optIdx) => {
                const isSelected = selectedAnswers[currentQ.id] === opt;
                return (
                  <button
                    key={optIdx}
                    onClick={() => handleSelectOption(currentQ.id, opt)}
                    className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between text-xs sm:text-sm ${
                      isSelected
                        ? 'bg-polar-50 border-polar-600 text-polar-900 font-bold shadow-xs'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <span>{opt}</span>
                    <div className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-polar-600 bg-polar-600 text-white' : 'border-slate-300'
                    }`}>
                      {isSelected && <span className="w-2 h-2 bg-white rounded-full"></span>}
                    </div>
                  </button>
                );
              })}
          </div>

          {/* Controls Footer */}
          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentQuestionIdx(Math.max(0, currentQuestionIdx - 1))}
              disabled={currentQuestionIdx === 0}
              className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Previous</span>
            </button>

            {currentQuestionIdx < totalQ - 1 ? (
              <button
                onClick={() => setCurrentQuestionIdx(currentQuestionIdx + 1)}
                className="px-5 py-2 bg-polar-600 hover:bg-polar-700 text-white rounded-xl text-xs font-bold transition flex items-center space-x-1"
              >
                <span>Next</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                disabled={submitting}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition shadow-xs disabled:opacity-50"
              >
                {submitting ? 'Evaluating...' : 'Submit Answers'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
