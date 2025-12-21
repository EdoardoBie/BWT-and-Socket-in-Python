
import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Cpu, 
  Network, 
  Layers, 
  Clock, 
  Code2, 
  ChevronRight, 
  FileText,
  MousePointer2,
  Box,
  BookOpen,
  Link as LinkIcon,
  Server,
  Activity,
  Zap,
  Menu,
  X
} from 'lucide-react';
import { BWTVisualizer } from './components/BWTVisualizer';
import { PerformanceCharts } from './components/PerformanceCharts';
import { PYTHON_CODE_BWT, PYTHON_CODE_SERVER, TKINTER_METHODS, BIBLIOGRAPHY } from './constants';

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const SectionHeader = ({ icon: Icon, title, subtitle, color = "blue" }: { icon: any, title: string, subtitle: string, color?: string }) => {
    const colorClasses = {
      blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
      purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
      emerald: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
    };
    return (
      <div className="mb-16 animate-fadeIn">
        <div className="flex items-center gap-4 mb-4">
          <div className={`p-4 rounded-2xl border ${colorClasses[color as keyof typeof colorClasses]} shadow-lg shadow-black/20`}>
            <Icon size={32} strokeWidth={1.5} />
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white uppercase">{title}</h2>
        </div>
        <p className="text-slate-400 max-w-3xl text-lg md:text-xl leading-relaxed font-light">{subtitle}</p>
      </div>
    );
  };

  const NavLink = ({ href, label, onClick }: { href: string, label: string, onClick?: () => void }) => (
    <a 
      href={href} 
      onClick={onClick}
      className="text-sm font-semibold text-slate-400 hover:text-white transition-all duration-300 relative group flex items-center gap-2"
    >
      <span className="w-1 h-1 bg-blue-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
      {label}
    </a>
  );

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      {/* Sfondo Gradiente Blu Moderno */}
      <div className="fixed inset-0 -z-10 bg-[#020617] overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-900/20 blur-[120px]" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] rounded-full bg-purple-600/5 blur-[100px]" />
      </div>

      {/* Navigazione Dinamica */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 px-6 ${isScrolled ? 'py-4' : 'py-8'}`}>
        <div className={`max-w-7xl mx-auto flex justify-between items-center transition-all duration-500 px-8 rounded-[2rem] ${isScrolled ? 'glass py-3 shadow-2xl border-white/5' : ''}`}>
          <div className="flex items-center">
            <div className="flex flex-col gap-2">
              <span className="text-white font-black tracking-tighter text-xl block leading-none">Biestro</span>
              <span className="text-blue-500 text-[11px] font-bold uppercase tracking-[0.3em] block leading-none">BWT - Socket</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            <NavLink href="#abstract" label="Sintesi" />
            <NavLink href="#bwt" label="Trasformata" />
            <NavLink href="#performance" label="Performance" />
            <NavLink href="#sockets" label="Infrastruttura" />
            <NavLink href="#bibliography" label="Fonti" />
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/50 border border-slate-800">
               <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
               <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Python V3.12</span>
            </div>
            <button 
              className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Menu Mobile Overlay */}
        <div className={`lg:hidden fixed inset-0 z-[-1] bg-slate-950/98 backdrop-blur-xl transition-all duration-500 pt-32 px-10 ${isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
          <div className="flex flex-col gap-8 text-3xl font-black tracking-tighter text-slate-500">
            <a href="#abstract" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Sintesi</a>
            <a href="#bwt" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Trasformata</a>
            <a href="#performance" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Benchmark</a>
            <a href="#sockets" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Infrastruttura</a>
            <a href="#bibliography" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-white transition-colors">Riferimenti</a>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <header className="relative pt-48 pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
          <div className="lg:col-span-7 z-10 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass border-white/5 text-blue-400 text-[11px] font-black uppercase tracking-[0.3em] mb-10 mx-auto lg:ml-0">
              <Zap size={14} className="fill-blue-400" /> Progetto Finale 2025
            </div>
            <h1 className="text-7xl md:text-9xl font-black mb-10 tracking-[ -0.05em] leading-[0.9]">
              <span className="gradient-text block">BURROWS</span>
              <span className="text-blue-500 block">WHEELER</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mb-14 leading-relaxed font-light">
              Un'indagine profonda sull'ottimizzazione del raggruppamento dati e architetture socket distribuite per l'elaborazione di messaggi ad alta efficienza.
            </p>
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start">
              <a href="#bwt" className="px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all shadow-2xl shadow-blue-900/40 flex items-center gap-3 text-lg group">
                Vedi Trasformata 
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="px-8 py-5 glass text-slate-300 font-semibold rounded-2xl flex items-center gap-4 border-white/10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center font-black text-xs border border-white/10 shadow-lg">EB</div>
                Edoardo Biestro
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-5 hidden lg:block perspective-1000">
            <div className="relative transform rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-y-0 transition-transform duration-1000">
              <div className="absolute -inset-10 bg-blue-500/10 rounded-[3rem] blur-3xl"></div>
              <div className="relative glass p-2 rounded-[2.5rem] overflow-hidden shadow-2xl border-white/5">
                <div className="bg-slate-950 rounded-[2.2rem] p-8 font-mono text-xs md:text-sm shadow-inner">
                  <div className="flex gap-2 mb-10 opacity-50">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="space-y-4">
                    <p className="text-blue-500 font-bold">// BWT Algorithm Core</p>
                    <p className="text-slate-300">def <span className="text-emerald-400 font-bold">transform</span>(text):</p>
                    <p className="text-slate-500 ml-5">s = text + <span className="text-amber-400">"$"</span></p>
                    <p className="text-slate-500 ml-5">table = sorted(s[i:] + s[:i]</p>
                    <p className="text-slate-500 ml-15">for i in range(len(s)))</p>
                    <p className="text-slate-500 ml-5">return <span className="text-amber-400">""</span>.join(r[-1] for r in table)</p>
                    <p className="text-blue-400 italic"># Running bench: 0.130s</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-40 space-y-56 relative z-10">
        
        {/* Sezione Abstract */}
        <section id="abstract" className="scroll-mt-32">
          <SectionHeader 
            icon={FileText} 
            title="Sintesi della Ricerca" 
            subtitle="Obiettivi e metriche chiave raggiunte durante la fase di ottimizzazione."
          />
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 glass p-10 md:p-14 rounded-[3rem] group hover:border-blue-500/20 transition-all card-hover bg-gradient-to-br from-slate-900/50 to-slate-950/50">
              <h3 className="text-3xl font-black mb-8 text-white group-hover:text-blue-400 transition-colors">Visione Tecnica</h3>
              <p className="text-slate-400 leading-relaxed text-lg md:text-xl font-light mb-12">
                Lo studio analizza l'implementazione in <span className="text-white font-medium">Python 3.12</span> della BWT. Attraverso l'uso di rotazioni efficienti e ordinamento nativo (Timsort), abbiamo abbattuto drasticamente la latenza, permettendo l'elaborazione di circa <span className="text-white font-medium">14.757 caratteri</span> in soli <span className="text-blue-400 font-bold">0.13 secondi</span>.
              </p>
              <div className="flex flex-wrap gap-12">
                <div className="flex flex-col gap-1">
                  <div className="text-5xl font-black text-white tracking-tighter">0.13<span className="text-blue-500 text-3xl">s</span></div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-black">Latenza Media</div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-5xl font-black text-white tracking-tighter">TCP<span className="text-emerald-500 text-3xl">✓</span></div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-black">Protocollo Rete</div>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="text-5xl font-black text-white tracking-tighter">14k+</div>
                  <div className="text-[10px] text-slate-500 uppercase tracking-[0.3em] font-black">Payload Size</div>
                </div>
              </div>
            </div>
            <div className="md:col-span-4 glass p-10 rounded-[3rem] flex flex-col justify-center bg-gradient-to-br from-blue-600/5 to-purple-600/5 border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                <Zap size={150} />
              </div>
              <div className="p-5 bg-blue-600 rounded-2xl w-fit mb-8 shadow-2xl shadow-blue-900/50 relative z-10">
                <Zap size={28} className="text-white fill-white" />
              </div>
              <h4 className="text-2xl font-black text-white mb-4 relative z-10">Performance</h4>
              <p className="text-slate-400 font-light leading-relaxed relative z-10 text-lg">
                Utilizzo strategico di string-slicing per massimizzare il throughput su interpretatore CPython senza l'uso di estensioni esterne.
              </p>
            </div>
          </div>
        </section>

        {/* Strumento Visualizzatore BWT */}
        <section id="bwt" className="scroll-mt-32">
          <SectionHeader 
            icon={Layers} 
            title="Algoritmo BWT" 
            subtitle="Esplora come i dati vengono riorganizzati per facilitare la compressione."
            color="emerald"
          />
          <BWTVisualizer />
        </section>

        {/* Grafici di Performance */}
        <section id="performance" className="scroll-mt-32">
          <SectionHeader 
            icon={Activity} 
            title="Benchmark Analitici" 
            subtitle="Confronto comparativo tra diverse implementazioni e linguaggi di sistema."
            color="purple"
          />
          <PerformanceCharts />
        </section>

        {/* Sviluppo e Codice */}
        <section id="methods" className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="flex flex-col justify-center">
            <SectionHeader 
              icon={Code2} 
              title="Sviluppo Core" 
              subtitle="Snippet di codice e metodologie di misurazione temporale utilizzate."
            />
            <div className="space-y-6">
              <div className="glass p-8 rounded-[2rem] flex gap-8 items-start hover:bg-slate-800/40 transition-all card-hover border-white/5">
                <div className="p-4 bg-blue-500/10 rounded-2xl text-blue-400 shadow-xl shadow-black/20"><Clock size={24} /></div>
                <div>
                  <h4 className="font-bold text-white mb-2 text-xl tracking-tight">Profiling di Precisione</h4>
                  <p className="text-slate-400 font-light leading-relaxed">Uso del modulo <code>time</code> per misurazioni nanometriche. Delta calcolato come <code>Δ = t2 - t1</code>.</p>
                </div>
              </div>
              <div className="glass p-8 rounded-[2rem] flex gap-8 items-start hover:bg-slate-800/40 transition-all card-hover border-white/5">
                <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-400 shadow-xl shadow-black/20"><Box size={24} /></div>
                <div>
                  <h4 className="font-bold text-white mb-2 text-xl tracking-tight">Footprint IDE</h4>
                  <p className="text-slate-400 font-light relaxed leading-relaxed">Analisi comparativa dell'uso RAM tra VS Code e PyCharm, preferendo il primo per l'agilità di test.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-slate-950 rounded-[3rem] overflow-hidden group shadow-2xl border border-white/5">
            <div className="bg-slate-900/80 px-8 py-5 flex items-center justify-between border-b border-white/5">
              <div className="flex items-center gap-3">
                <Terminal size={16} className="text-blue-500" />
                <span className="text-xs font-mono font-black text-slate-400 tracking-[0.2em] uppercase">bwt_optimizer.py</span>
              </div>
              <div className="flex gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-slate-800"></div>
              </div>
            </div>
            <div className="p-8 overflow-x-auto scrollbar-hide">
              <pre className="text-sm md:text-base font-mono text-slate-300 leading-relaxed">
                <code>{PYTHON_CODE_BWT}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Architettura Socket */}
        <section id="sockets" className="scroll-mt-32">
          <SectionHeader 
            icon={Server} 
            title="Architettura di Rete" 
            subtitle="Comunicazione Client-Server basata su protocollo TCP/IP per l'integrità dei pacchetti."
            color="blue"
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
             <div className="lg:col-span-1 space-y-8">
                <div className="glass p-10 rounded-[3rem] border-l-[6px] border-l-blue-600 bg-slate-900/40">
                  <h4 className="text-2xl font-black text-white mb-8 tracking-tighter uppercase">Rete Parametrizzata</h4>
                  <div className="space-y-6">
                    {[
                      { l: "Protocollo", v: "TCP/IP" },
                      { l: "Indirizzo", v: "127.0.0.1" },
                      { l: "Porta", v: "65432" },
                      { l: "MTU Buffer", v: "1024 Bytes" }
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center text-sm border-b border-white/5 pb-4 last:border-0">
                        <span className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">{item.l}</span>
                        <span className="text-blue-400 font-mono font-bold">{item.v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-10 bg-blue-600 rounded-[3rem] shadow-2xl shadow-blue-900/40 text-white group overflow-hidden relative">
                  <Network size={100} className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-125 transition-transform duration-1000" />
                  <p className="text-2xl font-black leading-tight italic tracking-tight relative z-10">
                    "TCP garantisce che nessun frammento della BWT vada perso durante il transito."
                  </p>
                </div>
             </div>
             <div className="lg:col-span-2 bg-slate-950 rounded-[3rem] overflow-hidden shadow-2xl border border-white/5">
                <div className="bg-slate-900/80 px-8 py-5 border-b border-white/5 flex items-center gap-3">
                  <Terminal size={16} className="text-emerald-500" />
                  <span className="text-xs font-mono font-black text-slate-400 tracking-[0.2em] uppercase">socket_server.py</span>
                </div>
                <div className="p-8 overflow-x-auto">
                  <pre className="text-sm md:text-base font-mono text-slate-300 leading-relaxed">
                    <code>{PYTHON_CODE_SERVER}</code>
                  </pre>
                </div>
             </div>
          </div>
        </section>

        {/* Bibliografia */}
        <section id="bibliography" className="scroll-mt-32">
          <SectionHeader 
            icon={BookOpen} 
            title="Riferimenti Accademici" 
            subtitle="Fonti scientifiche e documentazione tecnica consultata per lo sviluppo."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BIBLIOGRAPHY.map((item, i) => (
              <div key={i} className="glass p-10 rounded-[3rem] hover:bg-slate-800/40 transition-all border-white/5 flex flex-col justify-between group card-hover relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 text-blue-500/5 rotate-12 group-hover:rotate-0 transition-transform">
                  <LinkIcon size={120} />
                </div>
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500 group-hover:text-blue-400 transition-all mb-8 shadow-xl">
                    <LinkIcon size={24} />
                  </div>
                  <h4 className="text-white font-black text-xl mb-4 leading-tight group-hover:text-blue-400 transition-colors tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-slate-400 mb-2 font-light">{item.author}</p>
                  <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.2em]">{item.year} — {item.source}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Conclusione */}
        <section className="relative py-32 px-12 glass rounded-[4rem] overflow-hidden text-center border-white/5 bg-gradient-to-b from-blue-600/10 to-transparent">
          <h2 className="text-6xl md:text-8xl font-black mb-10 text-white tracking-tighter uppercase">Oltre i Dati</h2>
          <p className="text-xl md:text-2xl text-slate-400 max-w-4xl mx-auto leading-relaxed font-light mb-16 px-4">
            L'integrazione di algoritmi avanzati con architetture di rete distribuite dimostra come la sinergia tra software efficiente e infrastruttura solida sia la chiave per il futuro del cloud computing.
          </p>
          <div className="w-32 h-2 bg-blue-600 mx-auto rounded-full shadow-2xl shadow-blue-500/50"></div>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-slate-950/80 py-24 px-10 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="text-center md:text-left">
            <div className="flex items-center gap-3 mb-6 justify-center md:justify-start">
              <span className="text-2xl text-white font-black tracking-tighter uppercase">Edoardo Biestro</span>
            </div>
            <p className="text-slate-500 text-sm max-w-sm leading-relaxed font-medium">
              IS Archimede Treviglio (BG)
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-3">
            <div className="text-blue-500 text-[10px] uppercase tracking-[0.4em] font-black bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/20">Archimede Treviglio</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
