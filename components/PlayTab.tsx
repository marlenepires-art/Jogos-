
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Sparkles, Trophy, RefreshCcw, Star, Heart } from 'lucide-react';
import { MEMORY_PAIRS } from '../constants';

interface Card {
  id: number;
  type: string;
  content: string;
  matchId: number;
  uniqueKey: number;
  isFlipped: boolean;
  isMatched: boolean;
}

const PlayTab: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<Card[]>([]);
  const [moves, setMoves] = useState(0);
  const [isWon, setIsWon] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  const pairsFound = useMemo(() => {
    return cards.filter(c => c.isMatched).length / 2;
  }, [cards]);

  const totalPairs = MEMORY_PAIRS.length / 2;

  // Inicializa o AudioContext apenas na primeira interação para cumprir as políticas do browser
  const initAudio = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
  };

  // Funções para sintetizar sons divertidos e expressivos
  const playSound = (type: 'flip' | 'match' | 'nomatch' | 'win') => {
    if (!audioCtxRef.current) return;
    const ctx = audioCtxRef.current;
    const now = ctx.currentTime;

    switch (type) {
      case 'flip': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.1);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);
        break;
      }
      case 'match': {
        [523.25, 659.25, 783.99].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.05);
          gain.gain.setValueAtTime(0, now + i * 0.05);
          gain.gain.linearRampToValueAtTime(0.08, now + i * 0.05 + 0.05);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.05);
          osc.stop(now + i * 0.05 + 0.4);
        });
        break;
      }
      case 'nomatch': {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(330, now);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.3);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
        break;
      }
      case 'win': {
        const notes = [523.25, 523.25, 523.25, 659.25, 783.99, 1046.50];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.12);
          gain.gain.setValueAtTime(0.1, now + i * 0.12);
          gain.gain.exponentialRampToValueAtTime(0.01, now + i * 0.12 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.12);
          osc.stop(now + i * 0.12 + 0.4);
        });
        break;
      }
    }
  };

  const initializeGame = () => {
    initAudio();
    const shuffledCards = [...MEMORY_PAIRS]
      .sort(() => Math.random() - 0.5)
      .map((card, index) => ({
        ...card,
        uniqueKey: index,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffledCards);
    setFlippedCards([]);
    setMoves(0);
    setIsWon(false);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  const handleCardClick = (clickedCard: Card) => {
    initAudio();
    if (clickedCard.isFlipped || clickedCard.isMatched || flippedCards.length === 2) return;

    playSound('flip');

    const newCards = cards.map(card => 
      card.uniqueKey === clickedCard.uniqueKey ? { ...card, isFlipped: true } : card
    );
    setCards(newCards);

    const newFlipped = [...flippedCards, clickedCard];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      if (newFlipped[0].matchId === newFlipped[1].matchId) {
        setTimeout(() => {
          playSound('match');
          setCards(prev => prev.map(card => 
            card.matchId === newFlipped[0].matchId ? { ...card, isMatched: true } : card
          ));
          setFlippedCards([]);
          
          const isGameWon = newCards.every(card => card.isMatched || card.matchId === newFlipped[0].matchId);
          if (isGameWon) {
            setTimeout(() => {
              playSound('win');
              setIsWon(true);
            }, 600);
          }
        }, 500);
      } else {
        setTimeout(() => {
          playSound('nomatch');
          setCards(prev => prev.map(card => 
            (card.uniqueKey === newFlipped[0].uniqueKey || card.uniqueKey === newFlipped[1].uniqueKey) 
              ? { ...card, isFlipped: false } 
              : card
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 flex flex-col items-center space-y-8 animate-fadeIn">
      <div className="text-center space-y-4">
        <h3 className="text-5xl md:text-6xl font-black text-purple-600 comic-font uppercase tracking-tighter drop-shadow-sm flex items-center justify-center gap-4">
          <Sparkles className="text-yellow-400 animate-pulse" size={48} />
          Jogo da Memória
          <Sparkles className="text-yellow-400 animate-pulse" size={48} />
        </h3>
        <p className="text-2xl text-blue-500 font-bold uppercase italic">Encontra os pares do Noé!</p>
      </div>

      {/* Estatísticas do Jogo */}
      <div className="flex flex-wrap justify-center gap-6 md:gap-12 w-full">
        <div className="bg-blue-600 px-8 py-4 rounded-[2rem] shadow-xl border-4 border-white flex items-center gap-4 text-white transform hover:scale-105 transition-transform">
          <div className="bg-white/20 p-2 rounded-full">
            <RefreshCcw size={32} className="animate-spin-slow" />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-sm font-black uppercase opacity-80">Jogadas</span>
            <span className="text-4xl font-black">{moves}</span>
          </div>
        </div>

        <div className="bg-orange-500 px-8 py-4 rounded-[2rem] shadow-xl border-4 border-white flex items-center gap-4 text-white transform hover:scale-105 transition-transform">
          <div className="bg-white/20 p-2 rounded-full">
            <Heart size={32} className="animate-pulse fill-white" />
          </div>
          <div className="flex flex-col items-start leading-none">
            <span className="text-sm font-black uppercase opacity-80">Pares</span>
            <span className="text-4xl font-black">{pairsFound} de {totalPairs}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-6 gap-4 md:gap-6 w-full max-w-5xl p-4">
        {cards.map((card) => (
          <div 
            key={card.uniqueKey}
            onClick={() => handleCardClick(card)}
            className={`
              relative aspect-square cursor-pointer transition-all duration-500 transform
              ${card.isFlipped || card.isMatched ? 'rotate-y-180' : 'hover:scale-105 active:scale-95'}
              ${card.isMatched ? 'opacity-60 scale-95 pointer-events-none' : ''}
            `}
            style={{ perspective: '1000px' }}
          >
            <div className={`
              absolute inset-0 w-full h-full rounded-[2.5rem] border-8 shadow-xl flex items-center justify-center transition-all duration-500
              ${card.isFlipped || card.isMatched 
                ? 'bg-white border-yellow-400 rotate-y-180 opacity-100' 
                : 'bg-gradient-to-br from-blue-400 to-blue-600 border-white opacity-100'}
            `}>
              {(card.isFlipped || card.isMatched) ? (
                <div className={`text-center font-black ${card.type === 'image' ? 'text-7xl animate-bounce' : 'text-xl md:text-2xl text-blue-900 px-2'}`}>
                  {card.content}
                </div>
              ) : (
                <div className="text-white text-6xl font-black opacity-40">?</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {isWon && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-purple-900/80 backdrop-blur-xl animate-fadeIn">
          <div className="bg-white p-12 md:p-16 rounded-[6rem] shadow-[0_50px_100px_rgba(0,0,0,0.4)] border-[15px] border-yellow-400 text-center space-y-10 transform scale-110 animate-bounce-slow max-w-2xl w-full relative overflow-hidden">
            {/* Estrelas decorativas animadas no fundo do modal */}
            <div className="absolute inset-0 pointer-events-none opacity-20">
               {[...Array(12)].map((_, i) => (
                 <Star 
                  key={i} 
                  className={`absolute text-yellow-500 fill-current animate-pulse`} 
                  size={40 + Math.random() * 40}
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}
                 />
               ))}
            </div>

            <div className="relative z-10 flex flex-col items-center gap-6">
              <div className="bg-yellow-100 p-8 rounded-full border-4 border-yellow-300 shadow-inner animate-spin-slow">
                <Trophy className="text-yellow-500 w-32 h-32" />
              </div>
              
              <div className="space-y-4">
                <h4 className="text-7xl md:text-8xl font-black text-purple-900 uppercase tracking-tighter leading-none">
                  BRILHANTE!
                </h4>
                <div className="flex justify-center gap-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="text-yellow-400 fill-current animate-bounce" size={48} style={{ animationDelay: `${i * 0.1}s` }} />
                  ))}
                </div>
              </div>

              <div className="bg-purple-50 p-6 rounded-[3rem] border-2 border-purple-100">
                <p className="text-3xl font-bold text-gray-700 leading-relaxed italic">
                  Completaste o desafio em <span className="text-purple-600 font-black">{moves} jogadas!</span> <br/>
                  És um verdadeiro nadador das palavras! 🏊✨
                </p>
              </div>

              <button 
                onClick={initializeGame}
                className="bg-gradient-to-br from-green-400 to-green-600 hover:from-green-500 hover:to-green-700 text-white font-black py-8 px-20 rounded-full text-4xl shadow-[0_15px_0_rgb(21,128,61)] transition-all active:shadow-none active:translate-y-4 flex items-center gap-6 group"
              >
                <RefreshCcw size={48} className="group-hover:rotate-180 transition-transform duration-700" />
                JOGAR OUTRA VEZ!
              </button>
            </div>
          </div>
        </div>
      )}

      <button 
        onClick={initializeGame}
        className="mt-8 bg-white hover:bg-gray-100 text-blue-600 font-black py-5 px-12 rounded-full text-2xl flex items-center gap-4 transition-all shadow-[0_8px_0_rgb(219,234,254)] border-4 border-blue-100 active:shadow-none active:translate-y-2 transform hover:scale-105"
      >
        <RefreshCcw size={32} />
        RECOMEÇAR JOGO
      </button>

      <style>{`
        .rotate-y-180 { transform: rotateY(180deg); }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) scale(1.05); }
          50% { transform: translateY(-20px) scale(1.1); }
        }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default PlayTab;
