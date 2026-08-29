import React, { useState } from 'react';
import { ViewTab } from '../types';
import { Compass, ArrowRight, Check, Sparkles } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: ViewTab) => void;
  onOpenTripBuilder: () => void;
  onOpenAIConcierge: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  onOpenTripBuilder,
  onOpenAIConcierge,
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-[#141414] text-[#F5F5F0] border-t-2 border-[#141414] pt-16 pb-12 px-4 md:px-8 relative overflow-hidden">
      
      {/* Decorative vertical editorial stamp */}
      <div className="hidden lg:block absolute bottom-12 right-0 bg-[#D95D39] text-[#F5F5F0] px-6 py-2 transform rotate-[-90deg] origin-bottom-right text-[9px] tracking-[0.4em] uppercase font-black">
        LIMITED EDITION // 1 OF 12
      </div>

      <div className="max-w-7xl mx-auto space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Brand Column (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#D95D39] text-[#F5F5F0] flex items-center justify-center font-black text-lg">
                W.
              </div>
              <span className="text-2xl font-serif-editorial font-bold tracking-tight">
                WANDER<span className="italic font-normal">AI</span>
              </span>
            </div>

            <p className="text-xs text-[#F5F5F0]/70 leading-relaxed font-light max-w-sm">
              The bespoke editorial travel atelier synthesizing generative intelligence, architectural curation, and precise financial modeling for deliberate travelers worldwide.
            </p>

            <div className="pt-2">
              <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#D95D39]">
                ARTISTIC FLAIR EDITORIAL THEME • ISSUE № 042
              </span>
            </div>
          </div>

          {/* Navigation Links (3 Cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-black text-[#F5F5F0]/50 border-b border-[#F5F5F0]/20 pb-2">
              Atelier Directory
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onSelectTab('explore')}
                  className="hover:text-[#D95D39] transition-colors cursor-pointer"
                >
                  Plan & Discover
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('destinations')}
                  className="hover:text-[#D95D39] transition-colors cursor-pointer"
                >
                  Global Bento Catalog
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('itinerary')}
                  className="hover:text-[#D95D39] transition-colors cursor-pointer"
                >
                  Goa & Kyoto Itineraries
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('my-trips')}
                  className="hover:text-[#D95D39] transition-colors cursor-pointer"
                >
                  Personal Archive & Wishlist
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('stories')}
                  className="hover:text-[#D95D39] transition-colors cursor-pointer"
                >
                  Architectural Essays
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter / Dispatch Signup (4 Cols) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[10px] uppercase tracking-[0.25em] font-black text-[#F5F5F0]/50 border-b border-[#F5F5F0]/20 pb-2">
              The Sunday Dispatch
            </h4>
            <p className="text-xs text-[#F5F5F0]/70 font-light leading-relaxed">
              Receive one singular, unhurried essay on brutalist geography and boutique stays each fortnight.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="curator@journal.com"
                  className="flex-1 bg-[#F5F5F0] text-[#141414] px-3 py-2 text-xs placeholder-[#141414]/50 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#D95D39] text-[#F5F5F0] px-4 py-2 text-xs font-black uppercase tracking-wider hover:bg-[#D95D39]/80 cursor-pointer"
                >
                  Join
                </button>
              </div>
              {subscribed && (
                <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                  <Check className="w-3 h-3" /> Subscribed to The Sunday Dispatch.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#F5F5F0]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#F5F5F0]/50 font-mono">
          <p>© MMXXIV WANDER.AI ATELIER. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-4 uppercase">
            <span>TERMS OF CURATION</span>
            <span>•</span>
            <span>PRIVACY DISPATCH</span>
            <span>•</span>
            <span>CARTOGRAPHIC API</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
