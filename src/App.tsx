import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, AlertCircle, ChevronRight, ChevronLeft, RotateCcw, Award } from 'lucide-react';
import { QUESTIONS, Question } from './constants';

type Answer = 'TRUE' | 'FALSE' | 'NOT GIVEN' | null;

export default function App() {
  const [userAnswers, setUserAnswers] = useState<Record<number, Answer>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleAnswer = (questionId: number, answer: Answer) => {
    if (isSubmitted) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateScore = () => {
    let correctCount = 0;
    QUESTIONS.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });
    return (10 * correctCount) / QUESTIONS.length;
  };

  const getCorrectCount = () => {
    return QUESTIONS.filter(q => userAnswers[q.id] === q.correctAnswer).length;
  };

  const resetQuiz = () => {
    setUserAnswers({});
    setIsSubmitted(false);
    setCurrentIndex(0);
  };

  const currentQuestion = QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;
  const isFirstQuestion = currentIndex === 0;
  const allAnswered = QUESTIONS.every(q => userAnswers[q.id] !== undefined && userAnswers[q.id] !== null);

  if (isSubmitted) {
    const score = calculateScore();
    const correctCount = getCorrectCount();

    return (
      <div className="min-h-screen bg-stone-50 text-stone-900 font-sans p-4 md:p-8 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl w-full bg-white rounded-3xl shadow-xl shadow-stone-200/50 p-8 md:p-12 border border-stone-100"
        >
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 12 }}
              className="inline-flex items-center justify-center w-24 h-24 bg-emerald-50 rounded-full mb-6"
            >
              <Award className="w-12 h-12 text-emerald-600" />
            </motion.div>
            <h1 className="text-4xl font-bold tracking-tight mb-2">Kết Quả Bài Làm</h1>
            <p className="text-stone-500">Bạn đã hoàn thành bài kiểm tra đọc hiểu.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
              <p className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-1">Điểm Số</p>
              <p className="text-5xl font-bold text-stone-900">{score.toFixed(1)} <span className="text-2xl text-stone-400 font-normal">/ 10</span></p>
            </div>
            <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100">
              <p className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-1">Số Câu Đúng</p>
              <p className="text-5xl font-bold text-stone-900">{correctCount} <span className="text-2xl text-stone-400 font-normal">/ {QUESTIONS.length}</span></p>
            </div>
          </div>

          <div className="space-y-6 mb-12">
            <h2 className="text-xl font-semibold mb-4 border-b border-stone-100 pb-2">Chi tiết từng câu</h2>
            {QUESTIONS.map((q, idx) => {
              const userAnswer = userAnswers[q.id];
              const isCorrect = userAnswer === q.correctAnswer;
              return (
                <div key={q.id} className="flex items-start gap-4 p-4 rounded-xl border border-stone-100 bg-white hover:bg-stone-50 transition-colors">
                  <div className="mt-1">
                    {isCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                    ) : (
                      <XCircle className="w-6 h-6 text-rose-500" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-stone-400 uppercase">Câu {q.id}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${isCorrect ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                        {isCorrect ? 'ĐÚNG' : 'SAI'}
                      </span>
                    </div>
                    <p className="text-sm text-stone-600 italic mb-2">"{q.statement}"</p>
                    <div className="flex gap-4 text-xs">
                      <p><span className="text-stone-400">Bạn chọn:</span> <span className="font-semibold">{userAnswer}</span></p>
                      {!isCorrect && (
                        <p><span className="text-stone-400">Đáp án:</span> <span className="font-semibold text-emerald-600">{q.correctAnswer}</span></p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={resetQuiz}
            className="w-full py-4 bg-stone-900 text-white rounded-2xl font-semibold hover:bg-stone-800 transition-all flex items-center justify-center gap-2 group"
          >
            <RotateCcw className="w-5 h-5 group-hover:rotate-[-45deg] transition-transform" />
            Làm lại bài tập
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans p-4 md:p-8 flex flex-col items-center">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Reading Comprehension</h1>
            <p className="text-stone-500">True, False, or Not Given</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-1">Tiến độ</p>
            <p className="text-2xl font-mono font-bold">{currentIndex + 1} <span className="text-stone-300">/</span> {QUESTIONS.length}</p>
          </div>
        </header>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-stone-200 rounded-full mb-12 overflow-hidden">
          <motion.div 
            className="h-full bg-stone-900"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / QUESTIONS.length) * 100}%` }}
          />
        </div>

        {/* Main Quiz Area */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* Passage Area */}
          <div className="lg:col-span-3">
            <motion.div
              key={`passage-${currentIndex}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-stone-100 min-h-[300px] flex flex-col"
            >
              <span className="inline-block px-3 py-1 bg-stone-100 text-stone-500 text-[10px] font-bold uppercase tracking-widest rounded-full mb-6 w-fit">
                Passage {currentQuestion.id}
              </span>
              <p className="text-lg md:text-xl leading-relaxed text-stone-800 font-serif italic">
                "{currentQuestion.passage}"
              </p>
            </motion.div>
          </div>

          {/* Question Area */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              key={`question-${currentIndex}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-stone-900 text-white p-8 rounded-3xl shadow-xl"
            >
              <span className="inline-block text-stone-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                Statement {currentQuestion.id}
              </span>
              <p className="text-lg font-medium leading-snug mb-8">
                {currentQuestion.statement}
              </p>

              <div className="space-y-3">
                {(['TRUE', 'FALSE', 'NOT GIVEN'] as const).map((option) => (
                  <button
                    key={option}
                    onClick={() => handleAnswer(currentQuestion.id, option)}
                    className={`w-full p-4 rounded-xl text-left font-semibold transition-all flex justify-between items-center ${
                      userAnswers[currentQuestion.id] === option
                        ? 'bg-white text-stone-900 ring-4 ring-stone-700'
                        : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                    }`}
                  >
                    {option}
                    {userAnswers[currentQuestion.id] === option && <CheckCircle2 className="w-5 h-5" />}
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Navigation */}
            <div className="flex gap-4">
              <button
                onClick={() => setCurrentIndex(prev => Math.max(0, prev - 1))}
                disabled={isFirstQuestion}
                className="flex-1 py-4 rounded-2xl border border-stone-200 bg-white font-semibold disabled:opacity-30 flex items-center justify-center gap-2 hover:bg-stone-50 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Trước
              </button>
              
              {isLastQuestion ? (
                <button
                  onClick={() => setIsSubmitted(true)}
                  disabled={!allAnswered}
                  className="flex-[2] py-4 rounded-2xl bg-emerald-600 text-white font-bold disabled:opacity-50 hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-200"
                >
                  Nộp bài
                </button>
              ) : (
                <button
                  onClick={() => setCurrentIndex(prev => Math.min(QUESTIONS.length - 1, prev + 1))}
                  className="flex-[2] py-4 rounded-2xl bg-stone-900 text-white font-semibold flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors"
                >
                  Tiếp theo
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            {!allAnswered && isLastQuestion && (
              <p className="text-xs text-rose-500 text-center flex items-center justify-center gap-1">
                <AlertCircle className="w-3 h-3" />
                Vui lòng hoàn thành tất cả các câu hỏi trước khi nộp bài.
              </p>
            )}
          </div>
        </div>

        {/* Question Grid Navigation */}
        <div className="mt-12 p-6 bg-white rounded-3xl border border-stone-100">
          <p className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-4">Danh sách câu hỏi</p>
          <div className="flex flex-wrap gap-2">
            {QUESTIONS.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentIndex(idx)}
                className={`w-10 h-10 rounded-lg text-xs font-bold transition-all ${
                  currentIndex === idx
                    ? 'bg-stone-900 text-white'
                    : userAnswers[q.id]
                    ? 'bg-stone-100 text-stone-600 border border-stone-200'
                    : 'bg-white text-stone-300 border border-stone-100 hover:border-stone-300'
                }`}
              >
                {q.id}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
