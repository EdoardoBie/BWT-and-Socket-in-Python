
import React, { useState, useEffect } from 'react';
import { RotateCw, SortAsc, LayoutList, Terminal, ChevronRight, ChevronLeft, PlayCircle } from 'lucide-react';

export const BWTVisualizer: React.FC = () => {
  const [input, setInput] = useState('BANANA');
  const [currentStep, setCurrentStep] = useState(0);
  const [rotations, setRotations] = useState<string[]>([]);
  const [sorted, setSorted] = useState<string[]>([]);

  const steps = [
    { title: 'Input String', desc: 'Aggiungiamo un terminatore speciale ($)' },
    { title: 'Generazione Rotazioni', desc: 'Creiamo tutte le possibili rotazioni cicliche' },
    { title: 'Ordinamento', desc: 'Ordiniamo le stringhe alfabeticamente' },
    { title: 'Estrazione BWT', desc: 'Prendiamo l\'ultima colonna del risultato' }
  ];

  useEffect(() => {
    const s = input + '$';
    const n = s.length;
    const rots = Array.from({ length: n }, (_, i) => s.slice(i) + s.slice(0, i));
    setRotations(rots);
    const sortedRots = [...rots].sort();
    setSorted(sortedRots);
  }, [input]);

  const output = sorted.map(r => r[r.length - 1]).join('');

  return (
    <div className="glass border-slate-800 rounded-[3rem] p-6 md:p-12 transition-all duration-500 overflow-hidden">
      {/* Visualizer Header */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <PlayCircle className="text-emerald-400" size={24} />
            Tutorial Interattivo
          </h3>
          <p className="text-slate-400 font-light">Segui i passaggi per capire la magia della BWT</p>
        </div>

        <div className="relative group min-w-[300px]">
          <input
            type="text"
            value={input}
            onChange={(e) => {
              setInput(e.target.value.toUpperCase().slice(0, 8));
              setCurrentStep(0);
            }}
            className="w-full bg-slate-900/50 border-2 border-slate-800 rounded-2xl px-6 py-4 focus:border-blue-500/50 outline-none font-mono text-xl text-white tracking-widest text-center"
            placeholder="INSERISCI TESTO..."
          />
          <div className="absolute -top-3 left-6 px-2 bg-slate-900 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
            Stringa Sorgente
          </div>
        </div>
      </div>

      {/* Step Progress Bar */}
      <div className="flex items-center justify-between gap-4 mb-16 px-4">
        {steps.map((step, idx) => (
          <React.Fragment key={idx}>
            <div 
              className={`flex flex-col items-center group cursor-pointer transition-all duration-300 ${currentStep === idx ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-60'}`}
              onClick={() => setCurrentStep(idx)}
            >
              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold mb-2 transition-colors ${currentStep === idx ? 'bg-blue-600 border-blue-400 text-white' : 'border-slate-700 text-slate-500'}`}>
                {idx + 1}
              </div>
              <span className="hidden lg:block text-[10px] font-bold uppercase tracking-widest text-slate-400">{step.title}</span>
            </div>
            {idx < steps.length - 1 && <div className="flex-1 h-px bg-slate-800"></div>}
          </React.Fragment>
        ))}
      </div>

      {/* Main Interactive Stage */}
      <div className="min-h-[400px] relative">
        <div className="mb-8 text-center animate-fadeIn">
          <h4 className="text-xl font-bold text-white mb-1">{steps[currentStep].title}</h4>
          <p className="text-slate-500 text-sm italic">{steps[currentStep].desc}</p>
        </div>

        <div className="flex flex-col items-center justify-center">
          {currentStep === 0 && (
            <div className="text-6xl font-mono font-black tracking-tighter text-white animate-scaleIn py-20">
              {input}<span className="text-emerald-400 opacity-80">$</span>
            </div>
          )}

          {currentStep === 1 && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full animate-fadeIn">
              {rotations.map((r, i) => (
                <div key={i} className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl font-mono text-sm text-center text-slate-400 hover:border-blue-500/30 transition-all">
                  {r}
                </div>
              ))}
            </div>
          )}

          {currentStep === 2 && (
            <div className="w-full max-w-lg space-y-2 animate-fadeIn">
              {sorted.map((r, i) => (
                <div key={i} className="flex justify-between items-center bg-slate-900/50 border border-slate-800 px-6 py-3 rounded-xl font-mono text-sm group hover:bg-slate-800 transition-all">
                  <span className="text-slate-500 tabular-nums">{(i+1).toString().padStart(2, '0')}</span>
                  <span className="text-white tracking-wider">{r.slice(0, -1)}</span>
                  <span className="text-emerald-400 font-bold">{r[r.length - 1]}</span>
                </div>
              ))}
            </div>
          )}

          {currentStep === 3 && (
            <div className="flex flex-col items-center gap-12 py-12 animate-fadeIn">
               <div className="relative group">
                  <div className="absolute -inset-4 bg-emerald-500/20 rounded-[2rem] blur-xl animate-pulse"></div>
                  <div className="relative glass p-10 rounded-[2.5rem] border-emerald-500/30">
                    <div className="text-xs text-emerald-500 font-bold uppercase tracking-[0.3em] mb-4">Risultato Trasformata</div>
                    <div className="text-7xl font-mono font-black text-white tracking-widest">{output}</div>
                  </div>
               </div>
               <div className="max-w-md text-center text-slate-500 text-sm leading-relaxed">
                  Nota come i caratteri uguali (es. "NN", "AA") tendano a raggrupparsi. 
                  Questo rende la stringa estremamente facile da comprimere con algoritmi Lossless.
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex justify-between items-center mt-12 pt-8 border-t border-slate-800/50">
        <button 
          onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
          disabled={currentStep === 0}
          className="p-3 rounded-full border border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-white disabled:opacity-20 transition-all"
        >
          <ChevronLeft size={24} />
        </button>

        <div className="text-xs font-mono text-slate-600 uppercase tracking-widest">
          Step {currentStep + 1} of 4
        </div>

        <button 
          onClick={() => setCurrentStep(prev => Math.min(3, prev + 1))}
          disabled={currentStep === 3}
          className="p-3 rounded-full bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-900/20 disabled:opacity-20 transition-all"
        >
          <ChevronRight size={24} />
        </button>
      </div>
    </div>
  );
};
