
import React, { useState, useMemo, useEffect } from 'react';
import { Pencil, CheckCircle, RefreshCcw, Loader2, PartyPopper, HelpCircle, Puzzle, Lightbulb, Star, Type } from 'lucide-react';
import { EXERCISES } from '../constants';
import { analyzeWriting } from '../services/geminiService';

const LOCAL_STORAGE_KEY = 'noe_nadador_writing_progress';

const WriteTab: React.FC = () => {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [feedbacks, setFeedbacks] = useState<Record<number, { correct: boolean; feedback: string }>>({});
  const [loading, setLoading] = useState<Record<number, boolean>>({});

  useEffect(() => {
    const savedProgress = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress);
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.feedbacks) setFeedbacks(parsed.feedbacks);
      } catch (error) {
        console.error("Erro ao carregar o progresso:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (Object.keys(answers).length > 0 || Object.keys(feedbacks).length > 0) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify({ answers, feedbacks }));
    }
  }, [answers, feedbacks]);

  const completedCount = useMemo(() => {
    const feedbackValues = Object.values(feedbacks) as Array<{ correct: boolean }>;
    return feedbackValues.filter(f => f.correct).length;
  }, [feedbacks]);

  const progressPercentage = (completedCount / EXERCISES.length) * 100;

  const handleCheck = async (id: number) => {
    const exercise = EXERCISES.find(e => e.id === id);
    if (!exercise) return;
    
    const answer = answers[id] || "";
    if (!answer.trim()) return;

    setLoading(prev => ({ ...prev, [id]: true }));
    const result = await analyzeWriting(exercise.question, answer);
    setFeedbacks(prev => ({ ...prev, [id]: result }));
    setLoading(prev => ({ ...prev, [id]: false }));
  };

  const handleReset = (id: number) => {
    setAnswers(prev => {
      const newAnswers = { ...prev };
      delete newAnswers[id];
      return newAnswers;
    });
    setFeedbacks(prev => {
      const newFeedbacks = { ...prev };
      delete newFeedbacks[id];
      return newFeedbacks;
    });
  };

  const handleResetAll = () => {
    if (window.confirm("Queres apagar todo o teu progresso?")) {
      setAnswers({});
      setFeedbacks({});
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  const wordExercises = EXERCISES.filter(ex => ex.category === 'words');
  const sentenceExercises = EXERCISES.filter(ex => ex.category === 'sentences');

  const renderExercise = (ex: any) => {
    const isCorrect = feedbacks[ex.id]?.correct;
    const typeStyles = {
      gap: { icon: <Pencil size={24} />, color: 'border-blue-400 bg-blue-50', text: 'Completa' },
      scramble: { icon: <Puzzle size={24} />, color: 'border-purple-400 bg-purple-50', text: 'Baralha' },
      free: { icon: <Type size={24} />, color: 'border-green-400 bg-green-50', text: 'Cria Frase' }
    };
    const currentStyle = (typeStyles as any)[ex.type] || typeStyles.gap;

    return (
      <div 
        key={ex.id} 
        className={`relative p-6 md:p-8 rounded-[2.5rem] shadow-xl border-t-[10px] ${currentStyle.color} transition-all ${isCorrect ? 'opacity-90 scale-[0.98]' : 'hover:translate-x-1'}`}
      >
        <div className="absolute -top-5 left-8 bg-white border-2 border-inherit px-4 py-1 rounded-full shadow-sm flex items-center gap-2">
           <span className="text-inherit">{currentStyle.icon}</span>
           <span className="font-black text-xs uppercase tracking-wider text-gray-500">{currentStyle.text}</span>
        </div>

        <div className="space-y-4">
          <p className="text-2xl md:text-3xl font-black text-gray-800 leading-tight">
            {ex.question}
          </p>
          
          {ex.type === 'scramble' && ex.scrambled && (
            <div className="flex gap-2 flex-wrap mb-2">
               {ex.scrambled.map((letter: string, i: number) => (
                 <div key={i} className="w-10 h-10 bg-white rounded-xl border-2 border-purple-200 flex items-center justify-center text-xl font-black text-purple-600 shadow-sm animate-bounce" style={{ animationDelay: `${i * 0.1}s` }}>
                    {letter}
                 </div>
               ))}
            </div>
          )}

          {ex.hint && !isCorrect && (
            <div className="flex items-center gap-2 text-sky-600 font-bold italic text-base">
               <HelpCircle size={18} />
               {ex.hint}
            </div>
          )}
          
          <div className="flex flex-col gap-4">
            {ex.category === 'sentences' ? (
              <textarea
                value={answers[ex.id] || ""}
                onChange={(e) => setAnswers(prev => ({ ...prev, [ex.id]: e.target.value }))}
                placeholder="Escreve a tua frase aqui..."
                disabled={isCorrect}
                rows={2}
                className={`w-full p-5 border-4 border-white shadow-inner rounded-3xl focus:ring-4 focus:ring-sky-200 outline-none text-xl font-bold transition-all resize-none ${isCorrect ? 'bg-green-50 text-green-700' : 'bg-white text-sky-900'}`}
              />
            ) : (
              <input
                type="text"
                value={answers[ex.id] || ""}
                onChange={(e) => setAnswers(prev => ({ ...prev, [ex.id]: e.target.value }))}
                placeholder="Escreve..."
                disabled={isCorrect}
                className={`w-full p-5 border-4 border-white shadow-inner rounded-[2rem] focus:ring-4 focus:ring-sky-200 outline-none text-2xl font-black transition-all ${isCorrect ? 'bg-green-50 text-green-700' : 'bg-white text-sky-900'}`}
              />
            )}
            
            <div className="flex justify-end gap-3">
              <button
                onClick={() => handleCheck(ex.id)}
                disabled={loading[ex.id] || isCorrect}
                className="bg-blue-600 text-white font-black py-3 px-8 rounded-full hover:bg-blue-700 active:scale-95 disabled:opacity-50 shadow-lg flex items-center gap-2"
              >
                {loading[ex.id] ? <Loader2 className="animate-spin" size={24} /> : <CheckCircle size={24} />}
                <span className="text-xl uppercase">VER</span>
              </button>
              
              {feedbacks[ex.id] && (
                <button
                  onClick={() => handleReset(ex.id)}
                  className="bg-white p-3 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all border-2 border-transparent hover:border-red-100 shadow-sm"
                  title="Limpar"
                >
                  <RefreshCcw size={24} />
                </button>
              )}
            </div>
          </div>

          {feedbacks[ex.id] && (
            <div className={`mt-2 p-5 rounded-[2rem] flex items-center gap-4 animate-fadeIn border-2 border-white shadow-md ${isCorrect ? 'bg-green-500 text-white' : 'bg-red-100 text-red-900'}`}>
              <div className="text-3xl">{isCorrect ? '🎉' : '🤔'}</div>
              <p className="text-lg font-bold leading-tight">{feedbacks[ex.id].feedback}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-16 animate-fadeIn pb-20">
      <div className="text-center space-y-6">
        <h3 className="text-5xl font-black text-orange-600 comic-font uppercase tracking-tighter drop-shadow-sm">
          Mão na Massa! ✍️
        </h3>
        
        <div className="w-full max-w-md mx-auto space-y-2">
           <div className="flex justify-between text-lg font-black text-sky-700 uppercase italic">
              <span>Progresso</span>
              <span>{completedCount} de {EXERCISES.length}</span>
           </div>
           <div className="h-6 w-full bg-white rounded-full border-4 border-sky-200 overflow-hidden p-1">
              <div className="h-full bg-orange-400 rounded-full transition-all duration-1000" style={{ width: `${progressPercentage}%` }}></div>
           </div>
        </div>

        {Object.keys(answers).length > 0 && (
          <button onClick={handleResetAll} className="text-sky-500 font-bold hover:underline text-xs uppercase tracking-widest flex items-center gap-1 mx-auto">
            <RefreshCcw size={12} /> Recomeçar tudo
          </button>
        )}
      </div>

      <section className="space-y-8">
        <div className="flex items-center gap-4">
           <div className="h-1 bg-sky-200 flex-1 rounded-full"></div>
           <h4 className="text-2xl font-black text-blue-700 uppercase tracking-tight bg-blue-50 px-6 py-2 rounded-full border-2 border-blue-200 flex items-center gap-2">
             <Star className="text-yellow-400 fill-current" size={24} />
             Palavras Mágicas
           </h4>
           <div className="h-1 bg-sky-200 flex-1 rounded-full"></div>
        </div>
        <div className="grid gap-8">
          {wordExercises.map(renderExercise)}
        </div>
      </section>

      <section className="space-y-8">
        <div className="flex items-center gap-4">
           <div className="h-1 bg-green-200 flex-1 rounded-full"></div>
           <h4 className="text-2xl font-black text-green-700 uppercase tracking-tight bg-green-50 px-6 py-2 rounded-full border-2 border-green-200 flex items-center gap-2">
             <Lightbulb className="text-orange-400 fill-current" size={24} />
             A Minha História
           </h4>
           <div className="h-1 bg-green-200 flex-1 rounded-full"></div>
        </div>
        <div className="grid gap-8">
          {sentenceExercises.map(renderExercise)}
        </div>
      </section>

      {progressPercentage === 100 && (
        <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-12 rounded-[4rem] text-center text-white space-y-4 shadow-2xl border-8 border-white">
          <Trophy className="mx-auto w-24 h-24" />
          <h2 className="text-5xl font-black uppercase">INCRAVEL!</h2>
          <p className="text-xl font-bold italic">És um mestre das palavras e das frases! 🏆✨</p>
        </div>
      )}
    </div>
  );
};

const Trophy: React.FC<{className?: string}> = ({className}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

export default WriteTab;
