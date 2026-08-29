import React, { useState } from 'react';
import { TripItinerary, CurrencyCode, ActivityItem } from '../types';
import { CURRENCY_RATES } from '../data/travelData';
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle,
  Circle,
  Share2,
  Bookmark,
  Sparkles,
  Sun,
  CloudSun,
  Plus,
  Trash2,
  Printer,
  ChevronDown,
  ChevronUp,
  Compass,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ItineraryViewProps {
  itinerary: TripItinerary;
  currency: CurrencyCode;
  onSaveToMyTrips: (trip: TripItinerary) => void;
  isSaved?: boolean;
  onUpdateItinerary: (updated: TripItinerary) => void;
}

export const ItineraryView: React.FC<ItineraryViewProps> = ({
  itinerary,
  currency,
  onSaveToMyTrips,
  isSaved = false,
  onUpdateItinerary,
}) => {
  const [selectedDayNum, setSelectedDayNum] = useState<number | 'all'>(1);
  const [expandedActivityId, setExpandedActivityId] = useState<string | null>(null);
  const [newPackingItem, setNewPackingItem] = useState('');
  const [copiedShare, setCopiedShare] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isTweaking, setIsTweaking] = useState(false);

  const currRate = CURRENCY_RATES[currency].rate;
  const currSym = CURRENCY_RATES[currency].symbol;

  const toggleActivityCompleted = (dayNumber: number, actId: string) => {
    const updatedDays = itinerary.days.map((d) => {
      if (d.dayNumber !== dayNumber) return d;
      return {
        ...d,
        activities: d.activities.map((a) => (a.id === actId ? { ...a, completed: !a.completed } : a)),
      };
    });
    onUpdateItinerary({ ...itinerary, days: updatedDays });
  };

  const togglePackingItem = (itemId: string) => {
    const updated = itinerary.packingList.map((p) =>
      p.id === itemId ? { ...p, packed: !p.packed } : p
    );
    onUpdateItinerary({ ...itinerary, packingList: updated });
  };

  const handleAddPackingItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPackingItem.trim()) return;
    const newItem = {
      id: 'p-' + Date.now(),
      item: newPackingItem.trim(),
      packed: false,
      category: 'Personal',
    };
    onUpdateItinerary({
      ...itinerary,
      packingList: [...itinerary.packingList, newItem],
    });
    setNewPackingItem('');
  };

  const handleSaveClick = () => {
    onSaveToMyTrips(itinerary);
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#D95D39', '#141414', '#F5F5F0'],
      });
    } catch (e) {}
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const handleAiTweak = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setIsTweaking(true);
    setTimeout(() => {
      // Simulate adding bespoke curated activity
      const promptLower = aiPrompt.toLowerCase();
      const targetDay = selectedDayNum === 'all' ? 1 : selectedDayNum;
      
      const newActivity: ActivityItem = {
        id: 'act-' + Date.now(),
        time: '16:00',
        title: `Curated: ${aiPrompt}`,
        description: `Bespoke itinerary addition refined by WanderAI atelier based on your preference: "${aiPrompt}".`,
        location: `${itinerary.destination} Atelier Selection`,
        category: promptLower.includes('food') || promptLower.includes('dinner') || promptLower.includes('brunch') ? 'dining' : 'sightseeing',
        cost: 35,
        completed: false,
        notes: 'Specially added via algorithmic atelier adjustment.'
      };

      const updatedDays = itinerary.days.map((d) => {
        if (d.dayNumber === targetDay) {
          return {
            ...d,
            activities: [...d.activities, newActivity],
          };
        }
        return d;
      });

      onUpdateItinerary({
        ...itinerary,
        days: updatedDays,
        totalEstimatedCost: itinerary.totalEstimatedCost + 35,
      });

      setIsTweaking(false);
      setAiPrompt('');
    }, 1000);
  };

  const displayedDays =
    selectedDayNum === 'all'
      ? itinerary.days
      : itinerary.days.filter((d) => d.dayNumber === selectedDayNum);

  const packedCount = itinerary.packingList.filter((p) => p.packed).length;
  const packingProgress = Math.round((packedCount / Math.max(1, itinerary.packingList.length)) * 100);

  return (
    <div className="py-8 md:py-16 px-4 md:px-8 bg-[#F5F5F0]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Editorial Header / Plate Presentation */}
        <div className="relative group">
          <div className="absolute inset-0 border border-[#141414] transform translate-x-3 translate-y-3 bg-[#D95D39] pointer-events-none"></div>

          <div className="relative border border-[#141414] bg-[#F5F5F0] overflow-hidden">
            
            {/* Upper Info Strip */}
            <div className="border-b border-[#141414] px-6 sm:px-10 py-3.5 flex flex-wrap items-center justify-between gap-4 bg-[#F5F5F0]">
              <div className="flex items-center gap-3">
                <span className="px-2 py-0.5 bg-[#141414] text-[#F5F5F0] text-[9px] font-black uppercase tracking-[0.25em]">
                  {itinerary.issueNumber || 'ISSUE № 042'}
                </span>
                <span className="text-xs font-serif-editorial italic text-[#141414]/70">
                  {itinerary.season}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="px-3 py-1.5 border border-[#141414] text-[10px] uppercase tracking-wider font-bold hover:bg-[#141414] hover:text-[#F5F5F0] transition-colors flex items-center gap-1.5 cursor-pointer bg-white"
                >
                  <Share2 className="w-3 h-3" />
                  <span>{copiedShare ? 'Link Copied' : 'Share'}</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="px-3 py-1.5 border border-[#141414] text-[10px] uppercase tracking-wider font-bold hover:bg-[#141414] hover:text-[#F5F5F0] transition-colors hidden sm:flex items-center gap-1.5 cursor-pointer bg-white"
                >
                  <Printer className="w-3 h-3" />
                  <span>Print</span>
                </button>

                <button
                  onClick={handleSaveClick}
                  className={`px-4 py-1.5 border border-[#141414] text-[10px] uppercase tracking-wider font-black flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[#D95D39] text-[#F5F5F0] border-[#D95D39]'
                      : 'bg-[#141414] text-[#F5F5F0] hover:bg-[#D95D39] hover:border-[#D95D39]'
                  }`}
                >
                  <Bookmark className="w-3 h-3" fill={isSaved ? 'currentColor' : 'none'} />
                  <span>{isSaved ? 'Saved in Atelier' : 'Save Expedition'}</span>
                </button>
              </div>
            </div>

            {/* Hero Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-2 text-[#D95D39] text-xs font-bold uppercase tracking-[0.2em] mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{itinerary.destination}, {itinerary.country}</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-serif-editorial font-bold tracking-tight text-[#141414] leading-[1.05]">
                    {itinerary.title}
                  </h1>

                  <p className="text-sm sm:text-base font-serif-editorial italic text-[#141414]/80 mt-2">
                    {itinerary.subtitle}
                  </p>
                </div>

                {/* Curator Statement Block */}
                <div className="border-l-2 border-[#141414] pl-4 py-1">
                  <span className="text-[9px] uppercase tracking-[0.25em] font-bold text-[#141414]/50 block mb-1">
                    Curator’s Abstract
                  </span>
                  <p className="text-xs sm:text-sm text-[#141414]/80 leading-relaxed font-light">
                    {itinerary.curatorStatement}
                  </p>
                </div>

                {/* Key Metrics Grid */}
                <div className="grid grid-cols-3 border border-[#141414] divide-x divide-[#141414] bg-white">
                  <div className="p-3 text-center">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-[#141414]/50 block">
                      Duration
                    </span>
                    <span className="text-sm font-black text-[#141414]">
                      {itinerary.durationDays}D / {itinerary.durationNights}N
                    </span>
                  </div>

                  <div className="p-3 text-center">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-[#141414]/50 block">
                      Estimated Cost
                    </span>
                    <span className="text-sm font-black text-[#D95D39]">
                      {currSym}{Math.round(itinerary.totalEstimatedCost * currRate).toLocaleString()}
                    </span>
                  </div>

                  <div className="p-3 text-center">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-[#141414]/50 block">
                      Weather Forecast
                    </span>
                    <span className="text-xs font-bold text-[#141414] truncate block">
                      {itinerary.weather.temp}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Hero Image */}
              <div className="lg:col-span-5 relative h-72 lg:h-auto border-t lg:border-t-0 lg:border-l border-[#141414]">
                <img
                  src={itinerary.heroImage}
                  alt={itinerary.title}
                  className="w-full h-full object-cover filter contrast-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 right-4 bg-[#141414]/80 text-[#F5F5F0] px-3 py-1 text-[9px] uppercase tracking-[0.2em] font-bold">
                  Curated Plate
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Day Selector Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#141414] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            {itinerary.days.map((d) => (
              <button
                key={d.dayNumber}
                onClick={() => setSelectedDayNum(d.dayNumber)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.2em] font-bold border border-[#141414] transition-all cursor-pointer ${
                  selectedDayNum === d.dayNumber
                    ? 'bg-[#141414] text-[#F5F5F0]'
                    : 'bg-[#F5F5F0] text-[#141414] hover:bg-[#141414]/10'
                }`}
              >
                Day 0{d.dayNumber}
              </button>
            ))}
            <button
              onClick={() => setSelectedDayNum('all')}
              className={`px-4 py-2 text-xs uppercase tracking-[0.2em] font-bold border border-[#141414] transition-all cursor-pointer ${
                selectedDayNum === 'all'
                  ? 'bg-[#141414] text-[#F5F5F0]'
                  : 'bg-[#F5F5F0] text-[#141414] hover:bg-[#141414]/10'
              }`}
            >
              Full Overview
            </button>
          </div>

          <span className="text-[10px] uppercase tracking-widest text-[#141414]/60 font-bold">
            Interactive Checklist Active
          </span>
        </div>

        {/* Two-Column Grid: Timeline Activities & Sidebar (Map + Packing Checklist) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Column: Day Activities Timeline (8 Cols) */}
          <div className="lg:col-span-8 space-y-10">
            {displayedDays.map((day) => (
              <div key={day.dayNumber} className="border border-[#141414] bg-[#F5F5F0]">
                {/* Day Header */}
                <div className="p-6 bg-[#141414] text-[#F5F5F0] flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.25em] text-[#D95D39] font-bold block">
                      {day.date}
                    </span>
                    <h2 className="text-2xl font-serif-editorial font-bold italic">
                      Day 0{day.dayNumber}: {day.title}
                    </h2>
                  </div>
                  <span className="px-2.5 py-1 border border-[#F5F5F0]/30 text-[9px] uppercase tracking-widest font-bold">
                    {day.theme}
                  </span>
                </div>

                {/* Day Summary */}
                <div className="px-6 py-4 border-b border-[#141414] bg-white text-xs sm:text-sm text-[#141414]/80 leading-relaxed font-light">
                  {day.summary}
                </div>

                {/* Activities List */}
                <div className="divide-y divide-[#141414]">
                  {day.activities.map((act) => {
                    const isExpanded = expandedActivityId === act.id;

                    return (
                      <div
                        key={act.id}
                        className={`p-6 transition-colors ${
                          act.completed ? 'bg-[#141414]/5' : 'hover:bg-white'
                        }`}
                      >
                        <div className="flex items-start gap-4">
                          {/* Checkbox */}
                          <button
                            type="button"
                            onClick={() => toggleActivityCompleted(day.dayNumber, act.id)}
                            className="mt-1 text-[#141414] hover:text-[#D95D39] transition-colors cursor-pointer"
                          >
                            {act.completed ? (
                              <CheckCircle className="w-5 h-5 text-[#D95D39]" />
                            ) : (
                              <Circle className="w-5 h-5 opacity-40 hover:opacity-100" />
                            )}
                          </button>

                          {/* Details */}
                          <div className="flex-1 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-3">
                                <span className="text-xs font-mono font-bold bg-[#141414] text-[#F5F5F0] px-2 py-0.5">
                                  {act.time}
                                </span>
                                <span className="text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 border border-[#141414]">
                                  {act.category}
                                </span>
                              </div>

                              {act.cost > 0 && (
                                <span className="text-xs font-black text-[#141414]">
                                  ~{currSym}{Math.round(act.cost * currRate)}
                                </span>
                              )}
                            </div>

                            <h3
                              className={`text-lg font-serif-editorial font-bold ${
                                act.completed ? 'line-through opacity-60' : 'text-[#141414]'
                              }`}
                            >
                              {act.title}
                            </h3>

                            <p className="text-xs text-[#141414]/80 leading-relaxed font-light">
                              {act.description}
                            </p>

                            <div className="flex items-center justify-between pt-1 text-[11px] text-[#141414]/70">
                              <div className="flex items-center gap-1.5">
                                <MapPin className="w-3 h-3 text-[#D95D39]" />
                                <span>{act.location}</span>
                              </div>

                              {act.notes && (
                                <button
                                  onClick={() =>
                                    setExpandedActivityId(isExpanded ? null : act.id)
                                  }
                                  className="text-[10px] uppercase tracking-wider font-bold underline cursor-pointer text-[#141414]/60 hover:text-[#141414]"
                                >
                                  {isExpanded ? 'Hide Curator Note' : 'Curator Note'}
                                </button>
                              )}
                            </div>

                            {/* Expandable Curator Note */}
                            {isExpanded && act.notes && (
                              <div className="mt-3 p-3 bg-white border border-[#141414] text-xs font-serif-editorial italic text-[#141414]">
                                💡 <strong>Tip:</strong> {act.notes}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* AI Itinerary Tuning Bar */}
            <div className="border border-[#141414] p-6 bg-white space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D95D39]" />
                <span className="text-xs font-black uppercase tracking-[0.2em] text-[#141414]">
                  Algorithmic Atelier Tuning
                </span>
              </div>
              <p className="text-xs text-[#141414]/70">
                Want to tweak this itinerary? Prompt our engine to add private dinners, architectural detours, or slow-paced mornings.
              </p>

              <form onSubmit={handleAiTweak} className="flex gap-2">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  placeholder="e.g. Add an artisanal seafood dinner on Day 3..."
                  className="flex-1 border border-[#141414] px-3.5 py-2.5 text-xs text-[#141414] placeholder-[#141414]/40 focus:outline-none focus:ring-1 focus:ring-[#D95D39]"
                />
                <button
                  type="submit"
                  disabled={isTweaking}
                  className="px-4 py-2.5 bg-[#141414] text-[#F5F5F0] text-[10px] uppercase tracking-[0.2em] font-black hover:bg-[#D95D39] transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isTweaking ? 'Adjusting...' : 'Tweak'}
                </button>
              </form>

              {/* Quick suggestions */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  '+ Sunset Feni tasting',
                  '+ Portuguese tile workshop',
                  '+ 35mm street photowalk',
                ].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setAiPrompt(s.replace('+', '').trim())}
                    className="text-[9px] uppercase tracking-wider font-bold px-2 py-0.5 border border-[#141414]/30 hover:border-[#141414] cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar: Map Preview & Packing Checklist (4 Cols) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Map Preview Box */}
            <div className="border border-[#141414] bg-[#F5F5F0]">
              <div className="p-4 border-b border-[#141414] flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#141414]">
                  Cartographic Route
                </span>
                <span className="text-[9px] uppercase tracking-widest text-[#141414]/50 font-bold">
                  {itinerary.destination}
                </span>
              </div>

              <div className="relative h-56 w-full bg-[#D9D9D9] overflow-hidden border-b border-[#141414]">
                <img
                  src={
                    itinerary.mapImage ||
                    'https://lh3.googleusercontent.com/aida-public/AB6AXuCLf5TErkb6ltYZhuRtw--EwP_Q6Ms9ssw7jXt6-q_ioocFGDu-ApC42pYqlwO5_qXah-bEv9rrBsVviXF36KAAxgSZi0iuXXfMJ0xDW5p-lXUcc5Iu7ifgawNRpBKkfuqwxLNnVV4FVThoXjgg1m_I4seWMbBbjVaM9Pup6ApmmVtN0CtWL74Gu1C6Gh9tA0YWdPZokElBV22iu2fj3Jjq9JLEsGiAIxx3_1hWoP2Wl3gBt8BF7zFR'
                  }
                  alt="Cartographic Route"
                  className="w-full h-full object-cover filter contrast-110"
                  referrerPolicy="no-referrer"
                />

                {/* Overlay pins */}
                <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#D95D39] border border-white rounded-full animate-bounce"></div>
                <div className="absolute top-1/2 right-1/3 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#141414] border border-white rounded-full"></div>
              </div>

              <div className="p-4 bg-white text-xs space-y-2">
                <div className="flex items-center justify-between text-[10px] uppercase font-bold text-[#141414]/70">
                  <span>Waypoints Mapped</span>
                  <span className="text-[#141414]">{itinerary.days.length * 3} Coordinates</span>
                </div>
                <p className="text-[11px] text-[#141414]/60 font-light">
                  Optimized for minimum transit friction and maximum golden-hour exposure.
                </p>
              </div>
            </div>

            {/* Interactive Packing Checklist */}
            <div className="border border-[#141414] bg-[#F5F5F0] p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#141414] pb-3">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.2em] font-black text-[#141414] block">
                    Packing Atelier
                  </span>
                  <span className="text-[10px] text-[#141414]/60 font-bold">
                    {packedCount} / {itinerary.packingList.length} Items Packed ({packingProgress}%)
                  </span>
                </div>
                <span className="w-8 h-8 rounded-full border border-[#141414] flex items-center justify-center text-xs font-bold">
                  ✓
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-[#141414]/10 h-1.5">
                <div
                  className="bg-[#D95D39] h-1.5 transition-all duration-300"
                  style={{ width: `${packingProgress}%` }}
                ></div>
              </div>

              {/* Items List */}
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {itinerary.packingList.map((p) => (
                  <label
                    key={p.id}
                    className="flex items-start gap-3 text-xs cursor-pointer select-none group"
                  >
                    <input
                      type="checkbox"
                      checked={p.packed}
                      onChange={() => togglePackingItem(p.id)}
                      className="mt-0.5 w-4 h-4 accent-[#D95D39] cursor-pointer"
                    />
                    <span
                      className={`leading-tight ${
                        p.packed ? 'line-through text-[#141414]/40' : 'text-[#141414]'
                      }`}
                    >
                      {p.item}
                    </span>
                  </label>
                ))}
              </div>

              {/* Add Custom Item */}
              <form onSubmit={handleAddPackingItem} className="pt-2 flex gap-2">
                <input
                  type="text"
                  value={newPackingItem}
                  onChange={(e) => setNewPackingItem(e.target.value)}
                  placeholder="Add item..."
                  className="flex-1 bg-white border border-[#141414] px-2.5 py-1.5 text-xs text-[#141414] placeholder-[#141414]/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-[#141414] text-[#F5F5F0] text-[10px] uppercase font-bold hover:bg-[#D95D39] cursor-pointer"
                >
                  Add
                </button>
              </form>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
