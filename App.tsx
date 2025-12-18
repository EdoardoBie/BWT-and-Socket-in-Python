
import React, { useState } from 'react';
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
  Link as LinkIcon
} from 'lucide-react';
import { BWTVisualizer } from './components/BWTVisualizer';
import { PerformanceCharts } from './components/PerformanceCharts';
import { PYTHON_CODE_BWT, PYTHON_CODE_SERVER, TKINTER_METHODS, BIBLIOGRAPHY } from './constants';

const App: React.FC = () => {
  const SectionHeader = ({ icon: Icon, title, subtitle }: { icon: any, title: string, subtitle: string }) => (
    <div className="mb-12">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
          <Icon size={24} />
        </div>
        <h2 className="text-3xl font-extrabold tracking-tight text-white">{title}</h2>
      </div>
      <p className="text-gray-400 max-w-2xl leading-relaxed">{subtitle}</p>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <header className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 px-6 border-b border-gray-800">
        <div className="absolute top-0 left-0 w-full h-full -z-10 opacity-30">
           <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]"></div>
           <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600 rounded-full blur-[120px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
            <Cpu size={14} /> Laboratorio di Informatica
          </div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-blue-400 to-purple-500 bg-clip-text text-transparent leading-tight">
            Trasformata di Burrows-Wheeler <br className="hidden md:block" /> & Socket in Python
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            Ottimizzazione algoritmi e comunicazione di rete. Implementazione avanzata della BWT per l'elaborazione di messaggi client-server.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 items-center">
            <div className="flex items-center gap-3 text-left">
              <div className="w-12 h-12 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center font-bold text-blue-400">EB</div>
              <div>
                <div className="text-white font-semibold">Edoardo Biestro</div>
                <div className="text-gray-500 text-sm">Autore della ricerca</div>
              </div>
            </div>
            <div className="h-10 w-px bg-gray-800 hidden sm:block"></div>
            <div className="text-left">
              <div className="text-white font-semibold">IIS "Archimede"</div>
              <div className="text-gray-500 text-sm">Treviglio (BG)</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-20 space-y-32">
        
        {/* Abstract Section */}
        <section id="abstract" className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeader 
              icon={FileText} 
              title="Abstract" 
              subtitle="Uno sguardo d'insieme alla ricerca e ai risultati ottenuti." 
            />
            <div className="prose prose-invert max-w-none text-gray-300">
              <p>
                Questo documento presenta l'implementazione ottimizzata della trasformata di Burrows-Wheeler in Python, 
                adottata per elaborare messaggi tramite socket. La soluzione adotta tecniche di ottimizzazione che consentono 
                di eseguire l'algoritmo su una stringa di <strong>14.757 caratteri</strong> in meno di <strong>0.15 secondi</strong>.
              </p>
              <div className="mt-8 flex gap-4">
                <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl flex-1 text-center">
                  <div className="text-2xl font-bold text-blue-400">3.12.7</div>
                  <div className="text-xs text-gray-500 uppercase">Python Version</div>
                </div>
                <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl flex-1 text-center">
                  <div className="text-2xl font-bold text-green-400">0.13s</div>
                  <div className="text-xs text-gray-500 uppercase">Avg Execution</div>
                </div>
                <div className="bg-gray-900 border border-gray-800 p-4 rounded-xl flex-1 text-center">
                  <div className="text-2xl font-bold text-purple-400">TCP</div>
                  <div className="text-xs text-gray-500 uppercase">Socket Protocol</div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
             <div className="relative bg-gray-900 border border-gray-800 rounded-2xl p-8 overflow-hidden">
                <div className="flex items-center gap-2 mb-4 text-gray-400 font-mono text-sm">
                  <Terminal size={14} /> output_log.txt
                </div>
                <div className="font-mono text-sm space-y-1">
                  <p className="text-green-400">[info] Initializing socket on 127.0.0.1:65432...</p>
                  <p className="text-blue-400">[info] Loading BWT optimization module...</p>
                  <p className="text-white">Processing input: "BWT_Optimized_Data"...</p>
                  <p className="text-yellow-400">[performance] t1: 1715678400.12</p>
                  <p className="text-yellow-400">[performance] t2: 1715678400.25</p>
                  <p className="text-green-400 font-bold">[success] Delta: 0.130000s</p>
                  <p className="text-purple-400">[info] Sending transformed packet via TCP stream.</p>
                </div>
             </div>
          </div>
        </section>

        {/* BWT Interactive Section */}
        <section id="bwt">
          <SectionHeader 
            icon={Layers} 
            title="Teoria della Trasformata" 
            subtitle="La BWT riordina il testo per raggruppare caratteri simili, massimizzando l'efficacia degli algoritmi di compressione come bzip2." 
          />
          <BWTVisualizer />
        </section>

        {/* Sockets and Performance */}
        <section id="performance">
          <SectionHeader 
            icon={Network} 
            title="Analisi Performance" 
            subtitle="Confronto tra algoritmi di costruzione Suffix Array e linguaggi di programmazione." 
          />
          <PerformanceCharts />
        </section>

        {/* Material & Methods */}
        <section id="methods" className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <SectionHeader 
              icon={Box} 
              title="Materiale e Metodi" 
              subtitle="Strumenti utilizzati e tecniche di misurazione." 
            />
            <div className="space-y-6">
              <div className="flex gap-4 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-blue-500/30 transition-all">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center text-blue-400 shrink-0">
                  <ChevronRight />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Visual Studio Code vs PyCharm</h4>
                  <p className="text-sm text-gray-400">VS Code risulta molto più leggero. PyCharm utilizza fino a 10 volte la memoria RAM rispetto a VS Code.</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-purple-500/30 transition-all">
                <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center text-purple-400 shrink-0">
                  <Clock />
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">Libreria 'time' di Python</h4>
                  <p className="text-sm text-gray-400">Utilizzato <code>time.time()</code> per calcolare il delta di esecuzione: <code>Δ = t2 - t1</code>.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-950 rounded-2xl p-6 border border-gray-800 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Code2 size={200} />
            </div>
            <h4 className="text-sm font-mono text-blue-400 mb-4 flex items-center gap-2">
              <Terminal size={14} /> bwt_module.py
            </h4>
            <pre className="text-[12px] font-mono overflow-x-auto text-gray-300 leading-relaxed custom-scrollbar">
              <code>{PYTHON_CODE_BWT}</code>
            </pre>
          </div>
        </section>

        {/* GUI Tkinter Section */}
        <section id="gui">
          <SectionHeader 
            icon={MousePointer2} 
            title="Integrazione GUI (Tkinter)" 
            subtitle="Sviluppo di un'interfaccia utente intuitiva per l'utente finale." 
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {TKINTER_METHODS.map((method, i) => (
              <div key={i} className="group p-4 bg-gray-900/50 border border-gray-800 rounded-xl hover:bg-blue-600/10 hover:border-blue-500/50 transition-all cursor-default">
                <div className="text-blue-400 font-mono text-sm mb-2 group-hover:text-white transition-colors">
                  {method.name}
                </div>
                <div className="text-xs text-gray-500 group-hover:text-gray-300">
                  {method.description}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sockets Detailed */}
        <section id="sockets">
          <SectionHeader 
            icon={Network} 
            title="Architettura Socket" 
            subtitle="I socket TCP forniscono un canale bidirezionale tra endpoint IP:Porta." 
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              <div className="p-6 bg-gray-900/80 border border-gray-800 rounded-2xl">
                <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  Server Configuration
                </h4>
                <ul className="space-y-3 text-sm text-gray-400">
                  <li className="flex justify-between border-b border-gray-800 pb-2">
                    <span>HOST</span>
                    <span className="font-mono text-blue-400">127.0.0.1 (localhost)</span>
                  </li>
                  <li className="flex justify-between border-b border-gray-800 pb-2">
                    <span>PORT</span>
                    <span className="font-mono text-blue-400">65432 (IANA Ephemeral)</span>
                  </li>
                  <li className="flex justify-between border-b border-gray-800 pb-2">
                    <span>Family</span>
                    <span className="font-mono text-blue-400">AF_INET (IPv4)</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Type</span>
                    <span className="font-mono text-blue-400">SOCK_STREAM (TCP)</span>
                  </li>
                </ul>
              </div>
              <div className="p-6 bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 rounded-2xl text-center">
                 <p className="text-sm text-gray-300 italic font-light">
                   "Il server crea un socket TCP, lo associa all'indirizzo HOST:PORT e si mette in ascolto in attesa di connessioni."
                 </p>
              </div>
            </div>
            <div className="lg:col-span-2 bg-gray-950 rounded-2xl p-6 border border-gray-800 shadow-2xl">
              <h4 className="text-sm font-mono text-green-400 mb-4 flex items-center gap-2">
                <Terminal size={14} /> server.py
              </h4>
              <pre className="text-[12px] font-mono overflow-x-auto text-gray-300 leading-relaxed custom-scrollbar">
                <code>{PYTHON_CODE_SERVER}</code>
              </pre>
            </div>
          </div>
        </section>

        {/* Bibliography Section */}
        <section id="bibliography">
          <SectionHeader 
            icon={BookOpen} 
            title="Bibliografia" 
            subtitle="Fonti accademiche e documentazione tecnica consultata per la ricerca." 
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BIBLIOGRAPHY.map((item, i) => (
              <div key={i} className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl hover:border-blue-500/30 transition-all flex flex-col justify-between">
                <div>
                  <h4 className="text-white font-bold mb-2 flex items-start gap-2">
                    <div className="mt-1"><LinkIcon size={14} className="text-blue-400" /></div>
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-400 mb-1">{item.author} ({item.year})</p>
                  <p className="text-xs text-gray-500 italic">{item.source}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Conclusion */}
        <section id="conclusion" className="text-center py-20 bg-gray-900/20 rounded-[3rem] border border-gray-800/50 px-10">
          <h2 className="text-4xl font-bold mb-6 text-white">Conclusione</h2>
          <p className="text-xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
            L'integrazione di un algoritmo complesso come la <strong>BWT</strong> in un'architettura <strong>socket</strong> in Python ha dimostrato come l'ottimizzazione del codice possa ridurre i tempi di esecuzione fino a renderli quasi istantanei (0.13s), fornendo al contempo un'interfaccia grafica Tkinter moderna e intuitiva.
          </p>
        </section>

      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <div>
            <div className="text-white font-bold text-lg mb-2">Edoardo Biestro</div>
            <div className="text-gray-500 text-sm">
              © 2025 - Progetto Laboratorio di Informatica. IIS "Archimede" Treviglio.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
