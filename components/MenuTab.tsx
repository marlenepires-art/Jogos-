
import React from 'react';
import { BookOpen, PenTool, Gamepad2, Star, Sparkles, Waves } from 'lucide-react';
import { AppTab } from '../types';

interface MenuTabProps {
  onSelectTab: (tab: AppTab) => void;
}

const MenuTab: React.FC<MenuTabProps> = ({ onSelectTab }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-12 animate-fadeIn">
      <div className="text-center space-y-4">
        <h2 className="text-5xl md:text-7xl font-black text-blue-900 comic-font uppercase tracking-tighter">
          Olá, Amiguinho! 👋
        </h2>
        <p className="text-2xl md:text-3xl font-bold text-sky-700 italic">
          O que vamos fazer hoje com o Noé?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
        {/* CARD LER */}
        <button 
          onClick={() => onSelectTab(AppTab.READ)}
          className="group relative bg-white rounded-[4rem] p-10 shadow-[0_30px_0_rgb(220,38,38)] hover:shadow-none hover:translate-y-4 transition-all duration-300 border-[12px] border-red-500 flex flex-col items-center gap-6 overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 bg-red-100 w-40 h-40 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <div className="relative z-10 bg-red-500 p-8 rounded-[3rem] text-white shadow-xl group-hover:rotate-12 transition-transform">
            <BookOpen size={80} strokeWidth={2.5} />
          </div>
          <div className="relative z-10 text-center">
            <h3 className="text-4xl font-black text-red-600 uppercase tracking-tighter">LER</h3>
            <p className="text-xl font-bold text-gray-500 mt-2">O Poema do Noé</p>
          </div>
          <div className="absolute bottom-4 right-8 opacity-20 group-hover:opacity-100 transition-opacity">
            <Sparkles className="text-red-500 animate-spin-slow" size={40} />
          </div>
        </button>

        {/* CARD ESCREVER */}
        <button 
          onClick={() => onSelectTab(AppTab.WRITE)}
          className="group relative bg-white rounded-[4rem] p-10 shadow-[0_30px_0_rgb(22,101,52)] hover:shadow-none hover:translate-y-4 transition-all duration-300 border-[12px] border-green-600 flex flex-col items-center gap-6 overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 bg-green-100 w-40 h-40 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <div className="relative z-10 bg-green-600 p-8 rounded-[3rem] text-white shadow-xl group-hover:-rotate-12 transition-transform">
            <PenTool size={80} strokeWidth={2.5} />
          </div>
          <div className="relative z-10 text-center">
            <h3 className="text-4xl font-black text-green-700 uppercase tracking-tighter">ESCREVER</h3>
            <p className="text-xl font-bold text-gray-500 mt-2">Palavras e Frases</p>
          </div>
          <div className="absolute bottom-4 right-8 opacity-20 group-hover:opacity-100 transition-opacity">
            <Star className="text-green-600 animate-bounce" size={40} />
          </div>
        </button>

        {/* CARD JOGAR */}
        <button 
          onClick={() => onSelectTab(AppTab.PLAY)}
          className="group relative bg-white rounded-[4rem] p-10 shadow-[0_30px_0_rgb(107,33,168)] hover:shadow-none hover:translate-y-4 transition-all duration-300 border-[12px] border-purple-700 flex flex-col items-center gap-6 overflow-hidden"
        >
          <div className="absolute -top-10 -right-10 bg-purple-100 w-40 h-40 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
          <div className="relative z-10 bg-purple-700 p-8 rounded-[3rem] text-white shadow-xl group-hover:scale-110 transition-transform">
            <Gamepad2 size={80} strokeWidth={2.5} />
          </div>
          <div className="relative z-10 text-center">
            <h3 className="text-4xl font-black text-purple-800 uppercase tracking-tighter">JOGAR</h3>
            <p className="text-xl font-bold text-gray-500 mt-2">Jogo da Memória</p>
          </div>
          <div className="absolute bottom-4 right-8 opacity-20 group-hover:opacity-100 transition-opacity">
            <Waves className="text-purple-600 animate-pulse" size={40} />
          </div>
        </button>
      </div>

      <div className="bg-white/60 backdrop-blur-md rounded-[3rem] p-8 border-4 border-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-3xl mx-auto">
        <div className="flex items-center gap-6">
          <div className="bg-orange-100 p-4 rounded-full">
            <span className="text-5xl">💬</span>
          </div>
          <div>
            <h4 className="text-2xl font-black text-orange-600 uppercase">Conversa com o Noé</h4>
            <p className="text-lg font-bold text-gray-600">Ele está à tua espera na banheira!</p>
          </div>
        </div>
        <button 
          onClick={() => onSelectTab(AppTab.CHAT)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-black py-4 px-10 rounded-full text-xl shadow-lg transition-all active:scale-95 whitespace-nowrap"
        >
          FALAR AGORA
        </button>
      </div>
    </div>
  );
};

export default MenuTab;
