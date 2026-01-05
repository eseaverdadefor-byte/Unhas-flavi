
import React, { useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { getDesignSuggestion } from '../services/geminiService';

const NailAssistant: React.FC = () => {
  const [occasion, setOccasion] = useState('');
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!occasion.trim()) return;
    setLoading(true);
    const result = await getDesignSuggestion(occasion);
    setSuggestion(result || null);
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-rose-100 p-6 mt-8">
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-5 h-5 text-rose-400" />
        <h3 className="text-xl font-serif text-gray-800">Inspire-se com a IA</h3>
      </div>
      <p className="text-sm text-gray-500 mb-4">
        Conte-nos para onde você vai e nossa assistente sugere o look perfeito!
      </p>
      
      <div className="flex gap-2">
        <input
          type="text"
          value={occasion}
          onChange={(e) => setOccasion(e.target.value)}
          placeholder="Ex: Casamento, formatura, dia a dia..."
          className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200"
          onKeyPress={(e) => e.key === 'Enter' && handleAsk()}
        />
        <button
          onClick={handleAsk}
          disabled={loading || !occasion.trim()}
          className="bg-rose-400 text-white p-2 rounded-lg hover:bg-rose-500 transition-colors disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
        </button>
      </div>

      {suggestion && (
        <div className="mt-4 p-4 bg-rose-50 rounded-xl border border-rose-100 italic text-gray-700 animate-fade-in">
          {suggestion}
        </div>
      )}
    </div>
  );
};

export default NailAssistant;
