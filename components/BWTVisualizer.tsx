
import React, { useState, useEffect } from 'react';
import { ArrowRight, RotateCw, SortAsc, LayoutList } from 'lucide-react';

export const BWTVisualizer: React.FC = () => {
  const [input, setInput] = useState('BANANA');
  const [rotations, setRotations] = useState<string[]>([]);
  const [sorted, setSorted] = useState<string[]>([]);
  const [step, setStep] = useState(0);

  const processBWT = () => {
    const s = input + '$';
    const n = s.length;
    const rots = Array.from({ length: n }, (_, i) => s.slice(i) + s.slice(0, i));
    setRotations(rots);
    const sortedRots = [...rots].sort();
    setSorted(sortedRots);
  };

  useEffect(() => {
    processBWT();
  }, [input]);

  const output = sorted.map(r => r[r.length - 1]).join('');

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm">
      <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
        <RotateCw className="text-blue-400" />
        Simulatore Interattivo BWT
      </h3>
      
      <div className="mb-8">
        <label className="block text-sm text-gray-400 mb-2">Inserisci una stringa</label>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value.toUpperCase())}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none font-mono text-xl"
          maxLength={12}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Rotations */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-blue-300 font-semibold mb-2">
            <RotateCw size={18} /> Rotazioni
          </div>
          <div className="bg-black/40 rounded-lg p-3 font-mono text-sm max-h-60 overflow-y-auto border border-gray-800">
            {rotations.map((r, i) => (
              <div key={i} className="py-1 border-b border-gray-800/50 last:border-0 hover:bg-blue-500/10 transition-colors">
                {r}
              </div>
            ))}
          </div>
        </div>

        {/* Sorted */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-green-300 font-semibold mb-2">
            <SortAsc size={18} /> Ordinate
          </div>
          <div className="bg-black/40 rounded-lg p-3 font-mono text-sm max-h-60 overflow-y-auto border border-gray-800">
            {sorted.map((r, i) => (
              <div key={i} className="py-1 border-b border-gray-800/50 last:border-0 flex justify-between hover:bg-green-500/10 transition-colors">
                <span>{r.slice(0, -1)}</span>
                <span className="text-green-400 font-bold">{r[r.length - 1]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Result */}
        <div className="flex flex-col justify-center items-center p-6 bg-blue-500/5 rounded-xl border border-blue-500/20">
          <div className="text-sm text-gray-400 mb-4 uppercase tracking-widest">Risultato Trasformata</div>
          <div className="text-3xl font-mono font-bold text-blue-400 break-all text-center">
            {output}
          </div>
          <div className="mt-6 flex flex-col gap-2 text-xs text-gray-500 italic text-center">
            <p>Il raggruppamento di caratteri simili</p>
            <p>migliora la compressione bzip2.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
