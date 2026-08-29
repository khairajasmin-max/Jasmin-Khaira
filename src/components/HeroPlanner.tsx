import React, { useState } from 'react';
import { Sparkles, MapPin, Calendar, Compass, ArrowRight, DollarSign, Layers, CheckCircle2 } from 'lucide-react';
import { CurrencyCode, TripItinerary } from '../types';
import { CURRENCY_RATES } from '../data/travelData';

interface HeroPlannerProps {
  currency: CurrencyCode;
  onGenerateTrip: (params: {
    destination: string;
    days: number;
    vibe: string;
    budgetTier: string;
  }) => void;
  onViewItinerary: (itineraryId: string) => void;
  isGenerating: boolean;
}

const POPULAR_SUGGESTIONS = [
  'Goa Coastline, India',
  'Kyoto & Tokyo, Japan',
  'Amalfi Coast, Italy',
  'Reykjavik & South Coast, Iceland',
  'Historic Prague, Czechia',
];

const TRAVEL_VIBES = [
  'Brutalist & Modern Architecture',
  'Coastal Susegad & Solitude',
  'Zen Philosophy & Tea Shrines',
  'Nordic Glacial Wilderness',
  'Heirloom Gastronomy',
];

export const HeroPlanner: React.FC<HeroPlannerProps> = ({
  currency,
  onGenerateTrip,
  onViewItinerary,
  isGenerating,
}) => {
  const [destination, setDestination] = useState('Goa Coastline, India');
  const [days, setDays] = useState(5);
  const [vibe, setVibe] = useState('Coastal Susegad & Solitude');
  const [budgetTier, setBudgetTier] = useState('Boutique');

  const currRate = CURRENCY_RATES[currency].rate;
  const currSym = CURRENCY_RATES[currency].symbol;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;
    onGenerateTrip({ destination, days, vibe, budgetTier });
  };

  return (
    <section className="relative overflow-hidden border-b border-[#141414] bg-[#F5F5F0]">
      {/* Top Editorial Bar */}
      <div className="border-b border-[#141414] px-4 md:px-8 py-3 bg-[#F5F5F0] flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-[#D95D39] rounded-full animate-pulse"></span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#141414]/60">
            NOW CURATING // ISSUE № 042
          </span>
        </div>
        <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414]/70">
          <span>Winter MMXXIV</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">Bespoke Algorithmic Itineraries</span>
          <span>|</span>
          <span className="text-[#D95D39]">Artistic Edition</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Editorial Headline & Manifesto */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#141414] text-[10px] uppercase font-bold tracking-[0.25em] bg-[#F5F5F0]">
                <Layers className="w-3 h-3 text-[#D95D39]" />
                Algorithmic Travel Architecture
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif-editorial font-black tracking-tight leading-[0.95] text-[#141414]">
                Plan Less. <br />
                <span className="italic font-normal text-[#D95D39]">Travel More.</span>
              </h1>

              <p className="text-base sm:text-lg text-[#141414]/80 leading-relaxed max-w-xl font-light">
                Escape cookie-cutter tour guides. WanderAI synthesizes bespoke day-by-day itineraries, 
                architectural highlights, hidden culinary tables, and real-time budget estimates into a single 
                editorial work of art.
              </p>
            </div>

            {/* Interactive Journey Generator Box */}
            <div className="mt-8 relative group">
              {/* Artistic Offset Border Layer */}
              <div className="absolute inset-0 border border-[#141414] transform translate-x-2 translate-y-2 pointer-events-none bg-[#D95D39]/10"></div>
              
              <div className="relative bg-[#F5F5F0] border border-[#141414] p-6 sm:p-7 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#141414] pb-3 mb-5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#D95D39]" />
                    <span className="text-[11px] uppercase tracking-[0.2em] font-black text-[#141414]">
                      AI Journey Architect
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-[#141414]/50 font-bold">
                    Interactive Prompt
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Destination Field */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                      Destination / Region
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#141414]/50" />
                      <input
                        type="text"
                        value={destination}
                        onChange={(e) => setDestination(e.target.value)}
                        placeholder="e.g. Kyoto, Japan or Amalfi Coast, Italy..."
                        className="w-full bg-white border border-[#141414] pl-10 pr-4 py-3 text-sm font-semibold text-[#141414] placeholder-[#141414]/40 focus:outline-none focus:ring-1 focus:ring-[#D95D39]"
                        required
                      />
                    </div>

                    {/* Quick suggestions */}
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[#141414]/50 py-0.5">
                        Popular:
                      </span>
                      {POPULAR_SUGGESTIONS.slice(0, 3).map((item) => (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setDestination(item)}
                          className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 border border-[#141414]/30 hover:border-[#141414] hover:bg-[#141414] hover:text-[#F5F5F0] transition-colors cursor-pointer"
                        >
                          {item.split(',')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Grid for Duration, Vibe, and Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Duration */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                        Duration (Days)
                      </label>
                      <div className="flex items-center border border-[#141414] bg-white">
                        <button
                          type="button"
                          onClick={() => setDays(Math.max(1, days - 1))}
                          className="w-9 py-2.5 font-bold hover:bg-[#141414] hover:text-[#F5F5F0] transition-colors border-r border-[#141414]"
                        >
                          -
                        </button>
                        <div className="flex-1 text-center text-sm font-bold">
                          {days} {days === 1 ? 'Day' : 'Days'}
                        </div>
                        <button
                          type="button"
                          onClick={() => setDays(Math.min(21, days + 1))}
                          className="w-9 py-2.5 font-bold hover:bg-[#141414] hover:text-[#F5F5F0] transition-colors border-l border-[#141414]"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Vibe Selection */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                        Atmosphere & Vibe
                      </label>
                      <select
                        value={vibe}
                        onChange={(e) => setVibe(e.target.value)}
                        className="w-full bg-white border border-[#141414] px-3 py-2.5 text-xs font-semibold text-[#141414] focus:outline-none focus:ring-1 focus:ring-[#D95D39] cursor-pointer"
                      >
                        {TRAVEL_VIBES.map((v) => (
                          <option key={v} value={v}>
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Budget Tier */}
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414] mb-1.5">
                        Budget Tier
                      </label>
                      <select
                        value={budgetTier}
                        onChange={(e) => setBudgetTier(e.target.value)}
                        className="w-full bg-white border border-[#141414] px-3 py-2.5 text-xs font-semibold text-[#141414] focus:outline-none focus:ring-1 focus:ring-[#D95D39] cursor-pointer"
                      >
                        <option value="Bohemian">Bohemian ({currSym}{Math.round(80 * currRate)}/d)</option>
                        <option value="Boutique">Boutique ({currSym}{Math.round(190 * currRate)}/d)</option>
                        <option value="Collector">Luxury ({currSym}{Math.round(450 * currRate)}/d)</option>
                      </select>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="w-full py-3.5 bg-[#141414] text-[#F5F5F0] border border-[#141414] uppercase text-xs tracking-[0.25em] font-black hover:bg-[#D95D39] hover:border-[#D95D39] transition-all flex items-center justify-center gap-3 cursor-pointer shadow-sm disabled:opacity-50"
                  >
                    {isGenerating ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#F5F5F0] border-t-transparent rounded-full animate-spin"></div>
                        <span>Synthesizing Bespoke Itinerary...</span>
                      </>
                    ) : (
                      <>
                        <span>Architect Itinerary</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Hero Showcase with Offset Frame */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="relative group">
              {/* Outer structural offset frame */}
              <div className="absolute inset-0 border-2 border-[#141414] transform translate-x-4 translate-y-4 bg-[#D95D39]"></div>
              
              {/* Main Visual Display */}
              <div className="relative bg-[#D9D9D9] border-2 border-[#141414] overflow-hidden">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmy5ZIbb6RkszR7rlRex1ZBwDJ7Lq9y6Ku2FFP03B88wNv2Rb5G8u60KpbiGieJ3j2rWCorwPG5Li-jGHo-uN-RJzkjLCkgFKMPZwPyU31cs6oJ3qKIR_fdRcbQJbbfKmIvl_qgcJxQOtixIfWqPq83TBYDkEqFl4IHoKfwqOZH51uaB4PcKYuAIYUJU7x0XPTamkNUV63b0pMNwQV2LfwoVT6Z1-6vuDL7eC-DJres5VkJv-tAh_G"
                  alt="Coastal Cliff Sanctuary"
                  className="w-full h-[400px] object-cover filter contrast-105 group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />

                {/* Overlaid Editorial Text Block */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/30 to-transparent flex flex-col justify-between p-6 sm:p-8 text-[#F5F5F0]">
                  <div className="flex justify-between items-start">
                    <span className="px-2.5 py-1 bg-[#141414] border border-[#F5F5F0]/30 text-[9px] font-bold uppercase tracking-[0.25em]">
                      Featured Edition
                    </span>
                    <span className="text-xs font-serif-editorial italic">
                      Plate № 01
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="w-12 h-[1px] bg-[#D95D39]"></div>
                    <h3 className="text-2xl sm:text-3xl font-serif-editorial font-bold italic">
                      The Brutalist Coastline
                    </h3>
                    <p className="text-xs text-[#F5F5F0]/80 line-clamp-2 font-light">
                      Raw volcanic basalt meets azure Mediterranean currents. An inquiry into silence and sublime geography.
                    </p>
                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-widest text-[#F5F5F0]/70 font-bold">
                        5 Days • {currSym}{Math.round(1140 * currRate)} Total Est.
                      </span>
                      <button
                        onClick={() => onViewItinerary('trip-goa-escape')}
                        className="text-[10px] uppercase tracking-widest font-black text-[#D95D39] hover:text-[#F5F5F0] flex items-center gap-1 cursor-pointer underline"
                      >
                        Inspect Itinerary &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <div className="mt-8 grid grid-cols-3 border border-[#141414] bg-[#F5F5F0] divide-x divide-[#141414]">
              <div className="p-4 text-center">
                <p className="text-2xl font-black tracking-tight text-[#141414]">140+</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#141414]/60">Destinations</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-2xl font-black tracking-tight text-[#D95D39]">99.4%</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#141414]/60">Accuracy</p>
              </div>
              <div className="p-4 text-center">
                <p className="text-2xl font-black tracking-tight text-[#141414]">Instant</p>
                <p className="text-[9px] uppercase tracking-[0.2em] font-bold text-[#141414]/60">Synthesis</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
