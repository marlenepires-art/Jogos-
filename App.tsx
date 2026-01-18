
import React, { useState } from 'react';
import { BookOpen, PenTool, MessageSquare, Waves, Heart, Palette, Sparkles, Droplets, Gamepad2, Home } from 'lucide-react';
import { AppTab } from './types';
import ReadTab from './components/ReadTab';
import WriteTab from './components/WriteTab';
import ChatTab from './components/ChatTab';
import PlayTab from './components/PlayTab';
import MenuTab from './components/MenuTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.HOME);

  const renderContent = () => {
    switch (activeTab) {
      case AppTab.HOME: return <MenuTab onSelectTab={setActiveTab} />;
      case AppTab.READ: return <ReadTab />;
      case AppTab.WRITE: return <WriteTab />;
      case AppTab.PLAY: return <PlayTab />;
      case AppTab.CHAT: return <ChatTab />;
      default: return <MenuTab onSelectTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#e0f2fe] flex flex-col selection:bg-yellow-300 selection:text-black">
      {/* Cabeçalho NOÉ NADADOR Explosivamente Colorido */}
      <header className="bg-gradient-to-r from-red-500 via-orange-500 via-yellow-400 via-green-500 via-blue-500 to-purple-600 bg-[length:200%_auto] animate-gradient-x text-white pt-10 pb-28 px-6 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
        
        {/* Decoração Flutuante */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-10 left-10 rotate-45 animate-bounce"><Droplets size={120} /></div>
          <div className="absolute bottom-10 right-1/4 -rotate-12 animate-pulse"><Sparkles size={150} /></div>
          <div className="absolute top-1/2 left-10 opacity-30 animate-spin-slow"><Palette size={100} /></div>
        </div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 relative z-10">
          <div className="flex items-center gap-8 group cursor-pointer" onClick={() => setActiveTab(AppTab.HOME)}>
            <div className="bg-white p-6 rounded-[3.5rem] rotate-6 shadow-[0_15px_0_rgba(0,0,0,0.1)] group-hover:rotate-0 transition-all duration-700 border-8 border-yellow-200">
              <div className="bg-gradient-to-br from-blue-500 to-blue-800 p-6 rounded-[3rem]">
                <Waves size={80} className="text-white" />
              </div>
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-6xl md:text-9xl font-black comic-font uppercase tracking-tighter drop-shadow-[0_10px_0_rgba(0,0,0,0.3)]">
                NOÉ <span className="text-yellow-300">NADADOR</span>
              </h1>
              <div className="flex items-center gap-4 mt-4 bg-white/40 backdrop-blur-xl px-8 py-3 rounded-full w-fit mx-auto md:mx-0 border-4 border-white shadow-2xl">
                <span className="animate-ping text-3xl">💦</span>
                <p className="text-white font-black text-3xl tracking-tighter uppercase italic">O Noé na Banheira!</p>
              </div>
            </div>
          </div>

          <nav className="flex bg-white/40 p-3 rounded-[4rem] backdrop-blur-2xl gap-2 shadow-[0_30px_60px_rgba(0,0,0,0.2)] border-4 border-white overflow-x-auto no-scrollbar max-w-full">
            <NavButton 
              active={activeTab === AppTab.HOME} 
              onClick={() => setActiveTab(AppTab.HOME)}
              icon={<Home size={32} />} 
              label="Início" 
              color="bg-blue-600"
            />
            <NavButton 
              active={activeTab === AppTab.READ} 
              onClick={() => setActiveTab(AppTab.READ)}
              icon={<BookOpen size={32} />} 
              label="Ler" 
              color="bg-red-500"
            />
            <NavButton 
              active={activeTab === AppTab.WRITE} 
              onClick={() => setActiveTab(AppTab.WRITE)}
              icon={<PenTool size={32} />} 
              label="Escrever" 
              color="bg-green-600"
            />
            <NavButton 
              active={activeTab === AppTab.PLAY} 
              onClick={() => setActiveTab(AppTab.PLAY)}
              icon={<Gamepad2 size={32} />} 
              label="Jogar" 
              color="bg-purple-600"
            />
            <NavButton 
              active={activeTab === AppTab.CHAT} 
              onClick={() => setActiveTab(AppTab.CHAT)}
              icon={<MessageSquare size={32} />} 
              label="Noé" 
              color="bg-orange-500"
            />
          </nav>
        </div>

        {/* Waves SVG Decoration */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none transform translate-y-2">
          <svg className="relative block w-full h-24" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V46.35c33.59,9.24,71.18,17.29,110.61,23.15C171.21,79.13,249.7,70.13,321.39,56.44Z" fill="#e0f2fe"></path>
          </svg>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 paper-texture opacity-50 pointer-events-none -z-10"></div>
        {/* Adicionada animação de entrada ao trocar de aba através da propriedade 'key' */}
        <div key={activeTab} className="animate-tab-content">
          {renderContent()}
        </div>
      </main>

      <footer className="bg-white py-16 border-t-[12px] border-sky-300 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 flex items-center justify-around pointer-events-none">
            <Waves size={150} className="animate-pulse" />
            <Waves size={150} className="animate-pulse" style={{animationDelay: '1s'}} />
            <Waves size={150} className="animate-pulse" style={{animationDelay: '2s'}} />
        </div>
        <div className="relative z-10 flex flex-col items-center gap-6">
            <p className="font-black text-blue-600 comic-font text-4xl md:text-5xl uppercase tracking-tighter flex items-center justify-center gap-6 px-4">
              <Heart size={60} className="text-red-500 fill-current animate-bounce" />
              NOÉ NADADOR ADORA-TE!
              <Heart size={60} className="text-red-500 fill-current animate-bounce" />
            </p>
            <div className="flex gap-2">
                {[...Array(8)].map((_, i) => (
                    <div key={i} className="w-6 h-6 rounded-full bg-gradient-to-t from-blue-400 to-blue-200 animate-bounce" style={{animationDelay: `${i * 0.1}s`}}></div>
                ))}
            </div>
        </div>
      </footer>

      <style>{`
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          animation: gradient-x 10s ease infinite;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        
        @keyframes tab-content-enter {
          from { 
            opacity: 0; 
            transform: translateY(20px) scale(0.98); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }
        .animate-tab-content {
          animation: tab-content-enter 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  color: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label, color }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 px-6 py-3 rounded-[3rem] font-black transition-all duration-500 shadow-xl group overflow-hidden relative border-4 shrink-0 ${
      active 
        ? `${color} text-white -translate-y-4 scale-105 shadow-[0_15px_0_rgba(0,0,0,0.2)] border-white` 
        : 'text-white border-transparent hover:bg-white/20'
    }`}
  >
    <span className={`${active ? 'animate-bounce' : 'group-hover:scale-110 transition-transform'}`}>
        {icon}
    </span>
    <span className="text-xl uppercase tracking-tighter">{label}</span>
  </button>
);

export default App;
