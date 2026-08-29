import React, { useState } from 'react';
import { Sparkles, X, Send, Compass, MapPin, Check, BookOpen } from 'lucide-react';

interface AIConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentDestination?: string;
}

interface Message {
  id: string;
  sender: 'user' | 'atelier';
  text: string;
  timestamp: string;
}

const PRESET_QUERIES = [
  'What are the secret sunset cliff spots in North Goa?',
  'Explain the etiquette when entering a Zen temple in Kyoto.',
  'What is the ideal 35mm film stock for Mediterranean light?',
  'Best boutique cafes in Fontainhas Latin Quarter?',
  'How to handle glacier hiking safety in Iceland?',
];

export const AIConciergeModal: React.FC<AIConciergeModalProps> = ({
  isOpen,
  onClose,
  currentDestination = 'Goa Coastline',
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'atelier',
      text: `Greetings from the WanderAI Atelier. I am your algorithmic travel concierge for ${currentDestination} and beyond. How may I refine your journey today?`,
      timestamp: 'Just now',
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);

  if (!isOpen) return null;

  const handleSend = (textToSend?: string) => {
    const q = textToSend || input;
    if (!q.trim()) return;

    const userMsg: Message = {
      id: 'u-' + Date.now(),
      sender: 'user',
      text: q,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const qLower = q.toLowerCase();

      if (qLower.includes('goa') || qLower.includes('sunset') || qLower.includes('cliff')) {
        reply = `For Goa's most sublime sunset away from mainstream crowds: Head to the laterite headland between Vagator and Ozran at 17:45. Pack an analog camera and single-origin cold brew. The crimson cliffs turn deep rust against the Arabian Sea. In South Goa, Cabo de Rama fort ramparts provide a 360° vantage.`;
      } else if (qLower.includes('kyoto') || qLower.includes('temple') || qLower.includes('zen')) {
        reply = `Kyoto Temple Protocol: Always remove leather footwear before stepping onto tatami mats (wear pristine socks). Maintain quiet contemplation in dry stone gardens like Ryoan-ji. Photography of sacred Buddhist statues is often restricted. Bow gently when offered matcha in a monastery tea room.`;
      } else if (qLower.includes('film') || qLower.includes('camera') || qLower.includes('light')) {
        reply = `For Mediterranean & Coastal luminosity (e.g. Amalfi or Goa), Kodak Portra 160 or Fuji Pro 400H provides gentle pastel highlights on white stucco and limestone. For brutalist Nordic landscapes in Iceland, Ilford HP5 Plus (B&W) highlights raw basalt texture with high contrast grain.`;
      } else if (qLower.includes('fontainhas') || qLower.includes('cafe')) {
        reply = `In Panaji's Fontainhas: Visit Confeitaria 31 de Janeiro for traditional bebinca cake and Portuguese bolo sans rival. Afterward, sip pour-overs at Bombay Coffee Roasters hidden in an ochre-tinted courtyard with azulejo tiles.`;
      } else {
        reply = `Refining your bespoke travel inquiry: For "${q}", our curation recommends prioritizing slow morning strolls before 09:00 to experience local light, booking boutique heritage stays at least 6 weeks in advance, and always carving out two unscheduled hours every afternoon for spontaneous discovery.`;
      }

      const botMsg: Message = {
        id: 'b-' + Date.now(),
        sender: 'atelier',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#141414]/75 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-lg bg-[#F5F5F0] border-l-2 border-[#141414] h-full flex flex-col justify-between shadow-2xl relative">
        
        {/* Header */}
        <div className="p-6 border-b border-[#141414] bg-[#141414] text-[#F5F5F0] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#D95D39] text-[#F5F5F0] flex items-center justify-center font-bold text-xs">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-serif-editorial font-bold italic">
                WanderAI Concierge
              </h3>
              <p className="text-[9px] uppercase tracking-[0.2em] text-[#F5F5F0]/60">
                Curator Intelligence // Real-Time
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 border border-[#F5F5F0]/30 hover:border-white text-[#F5F5F0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages Container */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col ${
                m.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[85%] p-4 text-xs leading-relaxed border ${
                  m.sender === 'user'
                    ? 'bg-[#141414] text-[#F5F5F0] border-[#141414]'
                    : 'bg-white text-[#141414] border-[#141414] font-serif-editorial'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[9px] text-[#141414]/40 font-mono mt-1 px-1">
                {m.timestamp}
              </span>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-[#141414]/60 font-serif-editorial italic p-2">
              <div className="w-2 h-2 bg-[#D95D39] rounded-full animate-bounce"></div>
              <span>Atelier is consulting the archives...</span>
            </div>
          )}
        </div>

        {/* Preset Chips */}
        <div className="px-6 py-2 border-t border-[#141414]/10 bg-[#F5F5F0] flex gap-2 overflow-x-auto no-scrollbar">
          {PRESET_QUERIES.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(preset)}
              className="px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold whitespace-nowrap border border-[#141414]/30 hover:border-[#141414] hover:bg-[#141414] hover:text-[#F5F5F0] transition-colors cursor-pointer bg-white"
            >
              {preset}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-[#141414] bg-[#F5F5F0]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for secret spots, architectural walks, culinary..."
              className="flex-1 bg-white border border-[#141414] px-3.5 py-2.5 text-xs text-[#141414] placeholder-[#141414]/40 focus:outline-none focus:ring-1 focus:ring-[#D95D39]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-[#141414] text-[#F5F5F0] hover:bg-[#D95D39] transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};
