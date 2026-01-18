
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, MessageCircle, Loader2 } from 'lucide-react';
import { chatWithNoe } from '../services/geminiService';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatTab: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Olá! Eu sou o Noé. Queres conversar sobre as minhas aventuras na banheira?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      const response = await chatWithNoe(history, userMessage);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: 'Ups! Escorreguei no sabonete. Podes repetir?' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col h-[600px] animate-fadeIn">
      <div className="bg-white rounded-t-3xl shadow-lg flex-1 overflow-y-auto p-6 space-y-4 border-t-8 border-blue-500" ref={scrollRef}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-yellow-100 text-yellow-600'}`}>
                {msg.role === 'user' ? <User size={24} /> : <MessageCircle size={24} />}
              </div>
              <div className={`p-4 rounded-2xl text-lg ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-gray-100 text-gray-800 rounded-tl-none'}`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none flex items-center gap-2">
              <Loader2 size={20} className="animate-spin text-gray-400" />
              <span className="text-gray-400 italic text-sm">O Noé está a escrever...</span>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white border-t p-4 rounded-b-3xl shadow-lg flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Fala com o Noé..."
          className="flex-1 p-4 border rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none text-lg"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || isTyping}
          className="bg-blue-600 text-white p-4 rounded-2xl hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          <Send size={24} />
        </button>
      </div>
    </div>
  );
};

export default ChatTab;
