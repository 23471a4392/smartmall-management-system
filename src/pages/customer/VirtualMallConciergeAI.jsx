import React, { useState } from 'react';
import {
  Sparkles,
  Bot,
  Send,
  RotateCcw,
  ShoppingBag,
  MapPin,
  Clock,
  Film,
  Utensils,
  Car,
  Download,
  CheckCircle2,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import MetricCard from '../../components/charts/MetricCard';
import { useNotification } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';

export default function VirtualMallConciergeAI() {
  const { showToast } = useNotification();
  const { currentUser } = useAuth();

  const [inputMessage, setInputMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'MSG-01',
      sender: 'concierge',
      time: 'Just now',
      text: `Good day ${currentUser?.name ? currentUser.name.split(' ')[0] : 'esteemed guest'}, welcome to SmartMall. I am your AI Virtual Concierge. How may I assist your luxury visit today?`
    }
  ]);

  const suggestionChips = [
    'Where is the nearest luxury watch boutique?',
    'What are today’s IMAX CineMax showtimes?',
    'Show me fine dining with outdoor terrace seating',
    'How do I request curbside valet car retrieval?',
    'Are there any promotions active in fashion today?'
  ];

  const handleSendMessage = (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim()) return;

    const userMsg = {
      id: `MSG-${Date.now()}`,
      sender: 'user',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: text.trim()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');

    // Generate intelligent contextual response
    setTimeout(() => {
      let reply = "I would be delighted to assist you with that! Let me guide you to our premier offerings.";

      const lower = text.toLowerCase();
      if (lower.includes('watch') || lower.includes('timepiece')) {
        reply = 'Classic Vintage Timepieces is located on Level 1 (Unit 103) right past the Grand Atrium Fountain. They feature certified Patek Philippe, Audemars Piguet, and Rolex collections with bespoke warranty service.';
      } else if (lower.includes('cinema') || lower.includes('imax') || lower.includes('movie')) {
        reply = 'CineMax IMAX Multiplex is located on Level 3 East Wing. Today they are showing "Avatar: Fire & Ash" in IMAX 3D with laser projection, and "Interstellar 10th Anniversary" in 70mm.';
      } else if (lower.includes('dining') || lower.includes('food') || lower.includes('terrace')) {
        reply = 'Gourmet Trattoria & Pizzeria on Level 3 Terrace offers panoramic skyline dining with artisanal Italian wood-fired pizza and fine Tuscan wines. Table reservations are available on demand.';
      } else if (lower.includes('valet') || lower.includes('car') || lower.includes('parking')) {
        reply = 'You can request your valet vehicle directly through our Valet Portal in Basement 1 or via the SmartMall Mobile Valet key tab. Average vehicle staging time is 3.2 minutes.';
      } else if (lower.includes('promotion') || lower.includes('deal') || lower.includes('offer')) {
        reply = 'Urban Fashion Co. is featuring an exclusive 50% seasonal gala collection discount on cashmere overcoats and silk evening dresses. Plus, earn 2x Loyalty Points with your SmartMall membership!';
      }

      const botMsg = {
        id: `MSG-${Date.now() + 1}`,
        sender: 'concierge',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: reply
      };

      setMessages((prev) => [...prev, botMsg]);
    }, 600);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'MSG-01',
        sender: 'concierge',
        time: 'Just now',
        text: 'Chat history cleared. How may I assist your shopping journey today?'
      }
    ]);
    showToast('Concierge chat history reset.', 'info', 'Chat Cleared');
  };

  const handleExportItinerary = () => {
    const itineraryText = messages
      .map((m) => `[${m.time}] ${m.sender.toUpperCase()}: ${m.text}`)
      .join('\n\n');

    const blob = new Blob([itineraryText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smartmall_itinerary_${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    showToast('Downloaded your customized SmartMall Shopping Itinerary!', 'success', 'Itinerary Saved');
  };

  return (
    <div className="space-y-7 bg-[#171717] text-[#F5F5F5]">
      {/* Top Banner */}
      <div className="rounded-2xl bg-[#242424] border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-[#1C1C1C] border border-[#C9A227]/40 text-[#D4AF37]">
              <Sparkles size={20} />
            </span>
            <span className="text-[10px] font-black uppercase tracking-wider text-[#D4AF37] bg-[#1C1C1C] px-2.5 py-0.5 rounded-full border border-[#C9A227]/30">
              Personal Shopping Intelligence
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-[#F5F5F5]">
            Virtual Mall AI Concierge & Trip Planner
          </h1>
          <p className="text-xs text-[#888888] max-w-xl">
            Real-time multi-lingual AI concierge assisting with boutique locations, movie showtimes, restaurant recommendations, and customized shopping itineraries.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleClearChat}
            className="px-4 py-2.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] border border-[#383838] text-xs font-bold transition flex items-center gap-1.5"
          >
            <RotateCcw size={14} />
            <span>Clear History</span>
          </button>

          <button
            onClick={handleExportItinerary}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5"
          >
            <Download size={14} />
            <span>Save Itinerary</span>
          </button>
        </div>
      </div>

      {/* Suggestion Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 bg-[#242424] p-2.5 rounded-2xl border border-[#383838]">
        <span className="text-[10px] font-black uppercase text-[#D4AF37] shrink-0 mr-1 flex items-center gap-1">
          <Sparkles size={12} />
          <span>Quick Ask:</span>
        </span>
        {suggestionChips.map((chip, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(chip)}
            className="px-3 py-1.5 rounded-xl bg-[#1C1C1C] hover:bg-[#2B2B2B] text-[#B8B8B8] hover:text-[#D4AF37] border border-[#333333] hover:border-[#C9A227]/40 text-xs transition whitespace-nowrap"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Interactive Chat Console */}
      <div className="bg-[#242424] rounded-3xl border border-[#383838] p-5 sm:p-6 shadow-xl flex flex-col justify-between h-[520px]">
        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-2">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${m.sender === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  m.sender === 'concierge'
                    ? 'bg-[#1C1C1C] text-[#D4AF37] border border-[#C9A227]/40'
                    : 'bg-gradient-to-r from-[#C9A227] to-[#D4AF37] text-black font-black'
                }`}
              >
                {m.sender === 'concierge' ? <Bot size={16} /> : <span>U</span>}
              </div>

              <div
                className={`max-w-xl p-4 rounded-2xl text-xs space-y-1 ${
                  m.sender === 'concierge'
                    ? 'bg-[#1C1C1C] text-[#F5F5F5] border border-[#333333]'
                    : 'bg-[#D4AF37] text-black font-semibold'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] opacity-70">
                  <span className="font-bold uppercase tracking-wider">{m.sender === 'concierge' ? 'AI Concierge' : 'You'}</span>
                  <span>{m.time}</span>
                </div>
                <p className="leading-relaxed">{m.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Input Message Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="pt-4 border-t border-[#333333] flex items-center gap-3"
        >
          <input
            type="text"
            placeholder="Ask anything about stores, menus, parking, VIP services..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            className="flex-1 bg-[#1C1C1C] border border-[#383838] text-[#F5F5F5] px-4 py-3 rounded-2xl text-xs outline-none focus:border-[#C9A227]"
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-2xl bg-gradient-to-r from-[#C9A227] to-[#D4AF37] hover:from-[#B38E1E] hover:to-[#C9A227] text-[#121212] font-black text-xs transition shadow-gold flex items-center gap-1.5 shrink-0"
          >
            <Send size={14} />
            <span>Send</span>
          </button>
        </form>
      </div>
    </div>
  );
}
