
import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Star, Loader2, Sparkles, CloudRain, Droplets, Waves, Heart, Snowflake, Share2, Headphones } from 'lucide-react';
import { POEM_TITLE, POEM_LINES } from '../constants';
import { playPoemAudio } from '../services/geminiService';

// Componente para gotas de chuva a cair
const FallingRain: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[5rem]">
    {[...Array(12)].map((_, i) => (
      <div 
        key={i} 
        className="absolute text-blue-400 opacity-40 animate-fall-rain"
        style={{
          left: `${Math.random() * 100}%`,
          top: `-${Math.random() * 20}%`,
          animationDuration: `${0.5 + Math.random() * 0.5}s`,
          animationDelay: `${Math.random() * 2}s`
        }}
      >
        <Droplets size={16} fill="currentColor" />
      </div>
    ))}
  </div>
);

// Componente para flocos de neve a cair
const FallingSnow: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[5rem]">
    {[...Array(8)].map((_, i) => (
      <div 
        key={i} 
        className="absolute text-blue-200 opacity-60 animate-fall-snow"
        style={{
          left: `${Math.random() * 100}%`,
          top: `-${Math.random() * 20}%`,
          animationDuration: `${2 + Math.random() * 2}s`,
          animationDelay: `${Math.random() * 3}s`
        }}
      >
        <Snowflake size={18} />
      </div>
    ))}
  </div>
);

// Componente de Ilustração do Noé NA BANHEIRA em SVG com Interatividade
const NoeIllustration: React.FC<{ isSneezing: boolean }> = ({ isSneezing }) => {
  const [isHappy, setIsHappy] = useState(false);

  const handleInteraction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isHappy) return;
    setIsHappy(true);
    setTimeout(() => setIsHappy(false), 1200);
  };

  return (
    <div className={`relative w-full max-w-md h-auto transition-all duration-300 ${isSneezing ? 'scale-110' : ''}`}>
      <svg viewBox="0 0 400 350" className="w-full h-auto drop-shadow-2xl">
        {/* Parte de trás da banheira */}
        <path d="M60,200 Q60,150 200,150 Q340,150 340,200" fill="#e0f2fe" stroke="#bae6fd" strokeWidth="4" />
        
        {/* Água dentro da banheira */}
        <ellipse cx="200" cy="205" rx="130" ry="40" fill="#38bdf8" />
        
        {/* Ondulações sutis (Ripples) */}
        <ellipse cx="200" cy="205" rx="130" ry="40" fill="none" stroke="#bae6fd" strokeWidth="2" className="animate-ripple" style={{ transformOrigin: '200px 205px' }} />
        <ellipse cx="200" cy="205" rx="130" ry="40" fill="none" stroke="#bae6fd" strokeWidth="1" className="animate-ripple" style={{ animationDelay: '1.5s', transformOrigin: '200px 205px' }} />

        {/* NOÉ NADADOR (Animado) */}
        <g className={isSneezing ? 'animate-wiggle' : 'animate-swim'}>
          {/* Braços */}
          <circle cx="120" cy="180" r="20" fill="#FFDBAC" className="animate-pulse" />
          <circle cx="280" cy="180" r="20" fill="#FFDBAC" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
          
          {/* Cabeça */}
          <circle cx="200" cy="140" r="55" fill="#FFDBAC" />
          
          {/* Cabelo */}
          <path d="M145,140 Q145,85 200,85 Q255,85 255,140 L200,125 Z" fill="#634439" />
          
          {/* Óculos de Mergulhador - Área clicável */}
          <g onClick={handleInteraction} className="cursor-pointer group/goggles">
            <rect 
              x="158" y="125" width="84" height="30" rx="12" 
              fill={isHappy ? "#60a5fa" : "#3b82f6"} 
              fillOpacity="0.7" 
              stroke={isHappy ? "#2563eb" : "#1d4ed8"} 
              strokeWidth="3" 
              className="transition-colors duration-300"
            />
            
            {/* Olhos/Pupilas que piscam */}
            {!isHappy ? (
              <>
                <circle cx="180" cy="140" r="4" fill="#333" />
                <circle cx="220" cy="140" r="4" fill="#333" />
              </>
            ) : (
              <>
                <path d="M175,140 L185,140" stroke="#333" strokeWidth="3" strokeLinecap="round" />
                <path d="M215,140 L225,140" stroke="#333" strokeWidth="3" strokeLinecap="round" />
              </>
            )}
            
            {/* Reflexos nos óculos */}
            <circle cx="182" cy="134" r="3" fill="white" fillOpacity="0.4" />
            <circle cx="222" cy="134" r="3" fill="white" fillOpacity="0.4" />
          </g>

          {/* Snorkel */}
          <path d="M245,140 L260,140 L260,100 Q260,85 275,85" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
          
          {/* Rosto - Sorriso Dinâmico */}
          <path 
            d={isHappy ? "M185,165 Q200,185 215,165" : "M190,165 Q200,172 210,165"} 
            fill="none" 
            stroke="#634439" 
            strokeWidth={isHappy ? "4" : "2"} 
            strokeLinecap="round" 
            className="transition-all duration-300"
          />
        </g>

        {/* Parte da frente da banheira */}
        <path d="M40,200 Q40,300 200,300 Q360,300 360,200 L340,200 Q340,260 200,260 Q60,260 60,200 Z" fill="white" stroke="#3b82f6" strokeWidth="8" />
        
        {/* Torneira Divertida */}
        <g transform="translate(320, 140)">
          <path d="M0,0 L0,-30 Q0,-50 -20,-50 L-30,-50" fill="none" stroke="#fbbf24" strokeWidth="12" strokeLinecap="round" />
          <circle cx="0" cy="0" r="8" fill="#fbbf24" />
          {/* Gota de água da torneira */}
          <circle cx="-35" cy="-40" r="4" fill="#38bdf8" className="animate-bounce" />
        </g>

        {/* Pés da banheira */}
        <rect x="80" y="300" width="15" height="20" rx="5" fill="#bae6fd" />
        <rect x="305" y="300" width="15" height="20" rx="5" fill="#bae6fd" />
      </svg>
      
      {/* Efeito de brilho quando feliz */}
      {isHappy && (
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 pointer-events-none">
          <Sparkles className="text-yellow-400 animate-spin-slow" size={48} />
        </div>
      )}
      
      {/* Bolhas que saem da banheira */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
          {[...Array(5)].map((_, i) => (
              <div 
                  key={i} 
                  className="absolute bg-white/60 border border-blue-200 rounded-full animate-bubble"
                  style={{
                      width: `${15 + Math.random() * 20}px`,
                      height: `${15 + Math.random() * 20}px`,
                      left: `${20 + Math.random() * 60}%`,
                      top: '60%',
                      animationDelay: `${i * 0.8}s`
                  }}
              />
          ))}
      </div>
    </div>
  );
};

const ReadTab: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSneezing, setIsSneezing] = useState(false);
  const [showMeaning, setShowMeaning] = useState(false);
  const [isAmbientMuted, setIsAmbientMuted] = useState(true);
  const [isSharing, setIsSharing] = useState(false);
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const ambientIntervalRef = useRef<number | null>(null);

  const initAudioCtx = () => {
    if (!audioCtxRef.current) {
      audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume();
    }
    return audioCtxRef.current;
  };

  const playBubbleSound = () => {
    if (!audioCtxRef.current || isAmbientMuted) return;
    const ctx = audioCtxRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startFreq = 150 + Math.random() * 100;
    const endFreq = 400 + Math.random() * 200;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  };

  const playSneezeSound = () => {
    const ctx = initAudioCtx();
    const now = ctx.currentTime;

    // "At-" part (subida rápida de frequência)
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, now);
    osc.frequency.exponentialRampToValueAtTime(1200, now + 0.12);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.05);
    gain.gain.linearRampToValueAtTime(0, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);

    // "-chim!" part (explosão curta de ruído branco filtrado)
    const bufferSize = ctx.sampleRate * 0.25;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.3, now + 0.12);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
    
    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(2000, now + 0.12);
    
    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    
    noise.start(now + 0.12);
  };

  useEffect(() => {
    if (!isAmbientMuted) {
      initAudioCtx();
      const scheduleBubble = () => {
        playBubbleSound();
        const nextTime = 400 + Math.random() * 1200;
        ambientIntervalRef.current = window.setTimeout(scheduleBubble, nextTime);
      };
      scheduleBubble();
    } else {
      if (ambientIntervalRef.current) clearTimeout(ambientIntervalRef.current);
    }
    return () => { if (ambientIntervalRef.current) clearTimeout(ambientIntervalRef.current); };
  }, [isAmbientMuted]);

  const toggleAmbient = () => {
    setIsAmbientMuted(!isAmbientMuted);
    initAudioCtx();
  };

  const handleListen = async () => {
    if (isPlaying) return;
    setIsPlaying(true);
    const success = await playPoemAudio(POEM_LINES.join('\n'));
    if (!success) alert("Não conseguimos tocar o áudio agora.");
    setIsPlaying(false);
  };

  const handleShare = async () => {
    setIsSharing(true);
    const shareData = {
      title: 'Noé Nadador - Aprender a Ler e Escrever',
      text: 'Vem ler o poema do Noé comigo e aprender a escrever!',
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('O link foi copiado! Agora podes enviar aos teus amigos! 🚀');
      }
    } catch (err) {
      console.error('Erro ao partilhar:', err);
    } finally {
      setTimeout(() => setIsSharing(false), 1000);
    }
  };

  const handleSneeze = () => {
    if (isSneezing) return;
    setIsSneezing(true);
    playSneezeSound();
    setShowMeaning(true);
    setTimeout(() => { setIsSneezing(false); }, 1500);
  };

  const renderPoemLine = (line: string, idx: number, colorClass: string) => {
    if (line.toLowerCase().includes('constipar')) {
      const parts = line.split(/(constipar)/i);
      return (
        <p key={idx} className={`text-4xl md:text-5xl font-black text-center tracking-tight leading-tight uppercase italic ${colorClass}`}>
          {parts.map((part, i) => 
            part.toLowerCase() === 'constipar' ? (
              <button 
                key={i} 
                onClick={handleSneeze}
                className="bg-yellow-300 text-red-600 px-3 py-1 rounded-2xl hover:scale-110 active:scale-95 transition-transform cursor-pointer shadow-lg animate-pulse"
                title="Clica para ver o que acontece!"
              >
                {part}
              </button>
            ) : part
          )}
        </p>
      );
    }
    return (
      <p key={idx} className={`text-4xl md:text-5xl font-black text-center tracking-tight leading-tight uppercase italic ${colorClass}`}>
        {line}
      </p>
    );
  };

  return (
    <div className="flex flex-col items-center p-4 space-y-12 animate-fadeIn relative pb-32">
      
      {showMeaning && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-blue-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white p-10 rounded-[4rem] shadow-2xl border-[12px] border-yellow-400 max-w-lg text-center space-y-6 transform scale-110 animate-bounce-slow">
            <div className="relative inline-block">
               <span className="text-9xl">🤧</span>
               <div className="absolute -top-4 -right-4 bg-red-500 text-white font-black px-4 py-2 rounded-full text-2xl rotate-12">ATCHIM!</div>
            </div>
            <h4 className="text-4xl font-black text-blue-900 uppercase tracking-tighter">O Noé Constipou-se!</h4>
            <p className="text-2xl font-bold text-sky-800 leading-relaxed">
              <span className="text-red-600 font-black">CONSTIPAR</span> significa ficar com gripe por causa do frio! 🧣🧤
            </p>
            <button onClick={() => setShowMeaning(false)} className="bg-green-500 hover:bg-green-600 text-white font-black py-4 px-10 rounded-full text-2xl shadow-xl transition-all active:scale-90">ENTENDI! 👍</button>
          </div>
        </div>
      )}

      {/* CENA DO NOÉ NA BANHEIRA */}
      <div className="relative group w-full max-w-2xl">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[130%] h-80 -z-10 opacity-40">
           <div className="w-full h-full border-[40px] border-t-red-500 border-x-transparent border-b-transparent rounded-full filter blur-xl"></div>
           <div className="absolute top-4 left-0 w-full h-full border-[40px] border-t-orange-400 border-x-transparent border-b-transparent rounded-full filter blur-xl"></div>
           <div className="absolute top-8 left-0 w-full h-full border-[40px] border-t-yellow-300 border-x-transparent border-b-transparent rounded-full filter blur-xl"></div>
        </div>

        <button 
          onClick={toggleAmbient}
          className={`absolute -top-10 right-0 z-50 p-4 rounded-full shadow-lg transition-all border-4 border-white ${isAmbientMuted ? 'bg-gray-400' : 'bg-sky-500 animate-pulse'}`}
          title={isAmbientMuted ? "Ligar som da água" : "Desligar som da água"}
        >
          {isAmbientMuted ? <VolumeX size={32} className="text-white" /> : <Volume2 size={32} className="text-white" />}
          {!isAmbientMuted && <span className="absolute -top-2 -left-2 text-2xl animate-ping">🫧</span>}
        </button>
        
        <div className={`relative bg-white p-6 rounded-[5rem] shadow-[0_40px_100px_rgba(0,150,255,0.3)] border-[20px] border-white ring-8 ring-yellow-300 transform transition-all duration-500 overflow-hidden ${isSneezing ? 'rotate-0 scale-105' : '-rotate-2 hover:rotate-0'}`}>
          <div className="absolute inset-4 border-4 border-dashed border-sky-200 rounded-[4rem] pointer-events-none z-50"></div>
          
          <div className="bg-sky-50 rounded-[3.5rem] overflow-hidden flex flex-col items-center justify-center relative min-h-[550px]">
            <div className="absolute inset-0 bg-gradient-to-b from-sky-100 to-sky-300 opacity-30"></div>
            
            <div className="relative z-20 flex flex-col items-center w-full mt-8">
                {/* ILUSTRAÇÃO DO NOÉ NA BANHEIRA */}
                <NoeIllustration isSneezing={isSneezing} />

                {/* BOTÃO PROEMINENTE DE ÁUDIO NA ILUSTRAÇÃO */}
                <div className="mt-8 mb-12 transform hover:scale-105 transition-transform">
                   <button
                    onClick={handleListen}
                    disabled={isPlaying}
                    className="flex items-center gap-4 bg-yellow-400 hover:bg-yellow-500 text-blue-900 font-black py-6 px-10 rounded-[3rem] shadow-[0_12px_0_rgb(202,138,4)] active:shadow-none active:translate-y-3 transition-all border-4 border-white animate-pulse-slow"
                   >
                     {isPlaying ? <Loader2 className="animate-spin" size={40} /> : <Volume2 size={40} className="animate-bounce" />}
                     <span className="text-3xl uppercase tracking-tighter">Ouvir História!</span>
                   </button>
                </div>

                {isSneezing && (
                  <div className="absolute top-1/4 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center pointer-events-none">
                    <div className="text-9xl animate-ping opacity-75">🤧</div>
                    <div className="text-6xl font-black text-red-600 bg-white px-8 py-4 rounded-full shadow-2xl rotate-6 animate-bounce">ATCHIM!</div>
                  </div>
                )}
            </div>

            <div className="absolute top-12 left-12 text-blue-400 animate-bounce z-40"><CloudRain size={54} /></div>
            <div className="absolute top-24 right-12 text-yellow-500 animate-pulse z-40"><Star size={64} className="fill-current" /></div>
            
            {/* ONDAS EXTERNAS À BANHEIRA */}
            <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden z-10 pointer-events-none">
              <svg className="absolute bottom-0 w-[200%] h-24 text-blue-500/20 animate-wave" preserveAspectRatio="none" viewBox="0 0 1000 100">
                <path d="M0,50 C150,0 350,100 500,50 C650,0 850,100 1000,50 L1000,100 L0,100 Z" fill="currentColor"></path>
              </svg>
            </div>
          </div>

          <div className="absolute -bottom-8 -left-8 bg-gradient-to-r from-blue-600 to-sky-400 text-white p-6 rounded-[3rem] shadow-2xl -rotate-12 border-4 border-white font-black text-2xl uppercase italic z-50">
            Noé Nadador! 🤿
          </div>
        </div>
      </div>

      {/* POEMA */}
      <div className="w-full max-w-3xl">
        <div className="bg-white rounded-[6rem] shadow-2xl overflow-hidden border-[15px] border-white ring-[15px] ring-blue-50 paper-texture relative">
          <div className="bg-gradient-to-r from-red-500 via-orange-500 via-yellow-400 via-green-500 via-blue-500 to-purple-500 p-12 text-center relative">
            <h2 className="text-6xl md:text-8xl font-black text-white comic-font uppercase tracking-tighter drop-shadow-[0_10px_0_rgba(0,0,0,0.2)]">{POEM_TITLE}</h2>
          </div>
          
          <div className="p-16 pt-24 space-y-16">
            <div className="bg-sky-100/40 p-12 rounded-[5rem] border-8 border-white shadow-xl transform rotate-1">
              <div className="space-y-4">
                {POEM_LINES.slice(0, 8).map((line, idx) => renderPoemLine(line, idx, idx % 2 === 0 ? 'text-blue-800' : 'text-blue-600'))}
              </div>
            </div>
            <div className="relative bg-red-100/40 p-12 rounded-[5rem] border-8 border-white shadow-xl transform -rotate-1">
              {/* Efeitos de Clima para o frio e chuva */}
              <FallingRain />
              <FallingSnow />
              <div className="relative space-y-4 z-10">
                {POEM_LINES.slice(9).map((line, idx) => renderPoemLine(line, idx, idx % 2 === 0 ? 'text-red-600' : 'text-orange-600'))}
              </div>
            </div>
          </div>

          <div className="p-12 bg-gradient-to-b from-white to-blue-50 flex flex-col md:flex-row justify-center items-center gap-6">
            <button
              onClick={handleListen}
              disabled={isPlaying}
              className="group relative flex items-center gap-8 bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-400 hover:to-blue-600 text-white font-black py-8 px-12 rounded-[3.5rem] shadow-[0_15px_0_rgb(29,78,216)] active:shadow-none active:translate-y-4 transition-all disabled:opacity-50 border-8 border-white w-full md:w-auto"
            >
              <div className="bg-white/30 p-4 rounded-full group-hover:scale-110 transition-transform">{isPlaying ? <Loader2 className="animate-spin" size={48} /> : <Volume2 size={48} />}</div>
              <div className="text-left">
                <span className="text-4xl uppercase block tracking-tighter leading-none">Ouvir</span>
                <span className="text-xl opacity-90 font-bold uppercase tracking-widest block mt-1">Poema</span>
              </div>
            </button>

            <button
              onClick={handleShare}
              disabled={isSharing}
              className="group relative flex items-center gap-6 bg-gradient-to-br from-purple-500 to-purple-700 hover:from-purple-400 hover:to-purple-600 text-white font-black py-8 px-12 rounded-[3.5rem] shadow-[0_15px_0_rgb(107,33,168)] active:shadow-none active:translate-y-4 transition-all disabled:opacity-50 border-8 border-white w-full md:w-auto"
            >
              <div className="bg-white/30 p-4 rounded-full group-hover:rotate-12 transition-transform">
                <Share2 size={48} />
              </div>
              <div className="text-left">
                <span className="text-4xl uppercase block tracking-tighter leading-none">Partilhar</span>
                <span className="text-xl opacity-90 font-bold uppercase tracking-widest block mt-1">Com Amigos</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* BOTÃO FLUTUANTE (FAB) PARA OUVIR ÁUDIO SEMPRE ACESSÍVEL */}
      <div className="fixed bottom-8 right-8 z-[60] flex flex-col items-center gap-2">
         <button
          onClick={handleListen}
          disabled={isPlaying}
          className={`group flex items-center justify-center w-24 h-24 rounded-full shadow-2xl transition-all border-4 border-white ${isPlaying ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-500 hover:scale-110 active:scale-95 animate-bounce-slow'}`}
          title="Ouvir o Noé"
         >
           {isPlaying ? (
             <Loader2 className="text-white animate-spin" size={48} />
           ) : (
             <Headphones className="text-white group-hover:rotate-12 transition-transform" size={48} />
           )}
         </button>
         <div className="bg-blue-900/80 text-white text-xs font-black uppercase px-3 py-1 rounded-full backdrop-blur-sm">Ouvir</div>
      </div>

      <style>{`
        @keyframes swim {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        .animate-swim { animation: swim 3s ease-in-out infinite; }
        
        @keyframes ripple {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(1.2); opacity: 0; }
        }
        .animate-ripple {
          animation: ripple 3s ease-out infinite;
        }

        @keyframes bubble {
          0% { transform: translateY(0) scale(0.5); opacity: 0; }
          20% { opacity: 0.8; }
          100% { transform: translateY(-250px) scale(1.5); opacity: 0; }
        }
        .animate-bubble { animation: bubble 3s ease-out infinite; }

        @keyframes fall-rain {
          0% { transform: translateY(-100%) translateX(0); }
          100% { transform: translateY(500%) translateX(-20px); }
        }
        .animate-fall-rain { animation: fall-rain linear infinite; }

        @keyframes fall-snow {
          0% { transform: translateY(-100%) translateX(0) rotate(0deg); }
          50% { transform: translateY(250%) translateX(20px) rotate(180deg); }
          100% { transform: translateY(500%) translateX(0) rotate(360deg); }
        }
        .animate-fall-snow { animation: fall-snow ease-in-out infinite; }
        
        @keyframes wiggle {
          0%, 100% { transform: translateX(0) rotate(-5deg); }
          25% { transform: translateX(-5px) rotate(5deg); }
          75% { transform: translateX(5px) rotate(-5deg); }
        }
        .animate-wiggle { animation: wiggle 0.15s ease-in-out infinite; }
        
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-15px) scale(1.05); }
        }
        .animate-bounce-slow { animation: bounce-slow 2s ease-in-out infinite; }

        @keyframes pulse-slow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(250, 204, 21, 0.4); }
          70% { box-shadow: 0 0 0 20px rgba(250, 204, 21, 0); }
        }
        .animate-pulse-slow { animation: pulse-slow 2s infinite; }
      `}</style>
    </div>
  );
};

export default ReadTab;
