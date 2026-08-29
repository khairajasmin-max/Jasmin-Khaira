import React from 'react';
import { ViewTab, CurrencyCode } from '../types';
import { Sparkles, Compass, MapPin, Calendar, BookOpen, Search, Plus, Bookmark } from 'lucide-react';
import { CURRENCY_RATES } from '../data/travelData';

interface HeaderProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  currency: CurrencyCode;
  onChangeCurrency: (curr: CurrencyCode) => void;
  onOpenTripBuilder: () => void;
  onOpenAIConcierge: () => void;
  savedTripsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  currency,
  onChangeCurrency,
  onOpenTripBuilder,
  onOpenAIConcierge,
  savedTripsCount,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#F5F5F0]/95 backdrop-blur-sm border-b border-[#141414] px-4 md:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand & Editorial Stamp */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => onSelectTab('explore')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-9 h-9 bg-[#141414] text-[#F5F5F0] flex items-center justify-center font-black text-xl tracking-tighter transition-transform group-hover:scale-95">
              W.
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-black tracking-tight uppercase font-sans">
                  Wander<span className="italic font-serif-editorial font-normal">AI</span>
                </span>
                <span className="hidden sm:inline-block px-1.5 py-0.5 border border-[#141414] text-[9px] font-bold uppercase tracking-[0.2em] bg-[#F5F5F0]">
                  Vol. 04
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-[0.25em] font-semibold text-[#141414]/60 hidden md:block">
                The Curated Travel Atelier
              </p>
            </div>
          </button>
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 border border-[#141414] p-1 bg-[#F5F5F0]">
          <button
            onClick={() => onSelectTab('explore')}
            className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer ${
              currentTab === 'explore'
                ? 'bg-[#141414] text-[#F5F5F0]'
                : 'text-[#141414]/80 hover:bg-[#141414]/10'
            }`}
          >
            Plan & Discover
          </button>
          <button
            onClick={() => onSelectTab('destinations')}
            className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer ${
              currentTab === 'destinations'
                ? 'bg-[#141414] text-[#F5F5F0]'
                : 'text-[#141414]/80 hover:bg-[#141414]/10'
            }`}
          >
            Destinations & Budget
          </button>
          <button
            onClick={() => onSelectTab('itinerary')}
            className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer ${
              currentTab === 'itinerary'
                ? 'bg-[#141414] text-[#F5F5F0]'
                : 'text-[#141414]/80 hover:bg-[#141414]/10'
            }`}
          >
            Active Itinerary
          </button>
          <button
            onClick={() => onSelectTab('my-trips')}
            className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer relative ${
              currentTab === 'my-trips'
                ? 'bg-[#141414] text-[#F5F5F0]'
                : 'text-[#141414]/80 hover:bg-[#141414]/10'
            }`}
          >
            My Trips
            {savedTripsCount > 0 && (
              <span className="ml-1.5 px-1.5 py-0.2 bg-[#D95D39] text-[#F5F5F0] text-[9px] font-bold">
                {savedTripsCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onSelectTab('stories')}
            className={`px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer ${
              currentTab === 'stories'
                ? 'bg-[#141414] text-[#F5F5F0]'
                : 'text-[#141414]/80 hover:bg-[#141414]/10'
            }`}
          >
            Journal
          </button>
        </nav>

        {/* Actions & Currency */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Selector */}
          <div className="flex items-center border border-[#141414] bg-[#F5F5F0] px-2 py-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#141414]/60 mr-1 hidden sm:inline">
              CUR:
            </span>
            <select
              value={currency}
              onChange={(e) => onChangeCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent text-xs font-bold uppercase tracking-wider focus:outline-none cursor-pointer"
            >
              {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((c) => (
                <option key={c} value={c}>
                  {c} ({CURRENCY_RATES[c].symbol})
                </option>
              ))}
            </select>
          </div>

          {/* AI Concierge Trigger */}
          <button
            onClick={onOpenAIConcierge}
            className="flex items-center gap-1.5 px-2.5 py-1.5 border border-[#141414] text-[11px] uppercase font-bold tracking-wider hover:bg-[#D95D39] hover:text-[#F5F5F0] hover:border-[#D95D39] transition-all cursor-pointer bg-[#F5F5F0]"
            title="Open AI Travel Curator"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Concierge</span>
          </button>

          {/* Create Journey Primary CTA */}
          <button
            onClick={onOpenTripBuilder}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#141414] text-[#F5F5F0] border border-[#141414] text-[11px] uppercase font-black tracking-widest hover:bg-[#D95D39] hover:border-[#D95D39] transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Plan Trip</span>
          </button>
        </div>
      </div>

      {/* Mobile Sub-Navigation */}
      <div className="flex lg:hidden overflow-x-auto py-2 gap-2 mt-2 border-t border-[#141414]/20 no-scrollbar">
        <button
          onClick={() => onSelectTab('explore')}
          className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold whitespace-nowrap border ${
            currentTab === 'explore'
              ? 'bg-[#141414] text-[#F5F5F0] border-[#141414]'
              : 'border-[#141414]/30'
          }`}
        >
          Plan & Discover
        </button>
        <button
          onClick={() => onSelectTab('destinations')}
          className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold whitespace-nowrap border ${
            currentTab === 'destinations'
              ? 'bg-[#141414] text-[#F5F5F0] border-[#141414]'
              : 'border-[#141414]/30'
          }`}
        >
          Destinations & Budget
        </button>
        <button
          onClick={() => onSelectTab('itinerary')}
          className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold whitespace-nowrap border ${
            currentTab === 'itinerary'
              ? 'bg-[#141414] text-[#F5F5F0] border-[#141414]'
              : 'border-[#141414]/30'
          }`}
        >
          Itinerary
        </button>
        <button
          onClick={() => onSelectTab('my-trips')}
          className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold whitespace-nowrap border ${
            currentTab === 'my-trips'
              ? 'bg-[#141414] text-[#F5F5F0] border-[#141414]'
              : 'border-[#141414]/30'
          }`}
        >
          My Trips ({savedTripsCount})
        </button>
        <button
          onClick={() => onSelectTab('stories')}
          className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-bold whitespace-nowrap border ${
            currentTab === 'stories'
              ? 'bg-[#141414] text-[#F5F5F0] border-[#141414]'
              : 'border-[#141414]/30'
          }`}
        >
          Journal
        </button>
      </div>
    </header>
  );
};
