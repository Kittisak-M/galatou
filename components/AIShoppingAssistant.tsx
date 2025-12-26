
import React, { useState, useEffect } from 'react';
import { CartItem } from '../types';
import { getCartInsights, generateGiftNote } from '../services/geminiService';
import { SparklesIcon } from './Icons';

interface AIShoppingAssistantProps {
  items: CartItem[];
  onGiftNoteGenerated: (note: string) => void;
}

const AIShoppingAssistant: React.FC<AIShoppingAssistantProps> = ({ items, onGiftNoteGenerated }) => {
  const [insight, setInsight] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [occasion, setOccasion] = useState<string>('');
  const [showGiftInput, setShowGiftInput] = useState<boolean>(false);

  useEffect(() => {
    if (items.length > 0) {
      handleGetInsights();
    }
  }, [items.length]);

  const handleGetInsights = async () => {
    setLoading(true);
    const text = await getCartInsights(items);
    setInsight(text);
    setLoading(false);
  };

  const handleGenerateNote = async () => {
    if (!occasion) return;
    setLoading(true);
    const note = await generateGiftNote(items, occasion);
    onGiftNoteGenerated(note);
    setLoading(false);
    setShowGiftInput(false);
  };

  return (
    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
      <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
        <SparklesIcon />
      </div>

      <div className="flex items-center gap-4 mb-8">
        <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-md">
          <SparklesIcon />
        </div>
        <h3 className="font-black text-xl tracking-tighter uppercase">NovaAI Intelligence</h3>
      </div>

      <div className="space-y-8">
        <div className="bg-white/10 backdrop-blur-md p-8 rounded-[32px] border border-white/20 shadow-inner">
          {loading && !insight ? (
            <div className="animate-pulse flex space-x-3">
              <div className="h-2 w-2 bg-white/50 rounded-full"></div>
              <div className="h-2 w-2 bg-white/50 rounded-full"></div>
              <div className="h-2 w-2 bg-white/50 rounded-full"></div>
            </div>
          ) : (
            <p className="text-lg italic leading-relaxed font-medium">
              "{insight || "Your brief is ready for architectural refinement."}"
            </p>
          )}
        </div>

        {!showGiftInput ? (
          <button 
            onClick={() => setShowGiftInput(true)}
            className="w-full py-5 bg-white text-purple-700 rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-slate-100 transition-all shadow-lg active:scale-95"
          >
            Create Specific Gift Note
          </button>
        ) : (
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="What's the occasion? (e.g. Launch Day)" 
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
              className="w-full px-6 py-5 rounded-3xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-4 focus:ring-white/20 text-sm font-bold"
            />
            <div className="flex gap-4">
              <button 
                onClick={handleGenerateNote}
                disabled={!occasion || loading}
                className="flex-grow py-5 bg-white text-purple-700 rounded-3xl font-black text-sm uppercase tracking-widest disabled:opacity-50 active:scale-95 transition-all shadow-lg"
              >
                {loading ? 'Thinking...' : 'Generate'}
              </button>
              <button 
                onClick={() => setShowGiftInput(false)}
                className="px-8 py-5 bg-black/20 text-white rounded-3xl font-black text-sm uppercase tracking-widest hover:bg-black/40 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIShoppingAssistant;
