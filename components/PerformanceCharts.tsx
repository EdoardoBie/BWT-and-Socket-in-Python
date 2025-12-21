
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { LANGUAGE_PERFORMANCE, SUFFIX_ALGORITHMS } from '../constants';

export const PerformanceCharts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
      {/* Languages Benchmark */}
      <div className="glass p-10 rounded-[2.5rem]">
        <div className="flex items-center justify-between mb-10">
          <h4 className="text-2xl font-bold text-white tracking-tight">Benchmark Linguaggi</h4>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-800 px-3 py-1 rounded-full">Unit: Rel. Speed</span>
        </div>
        <div className="h-[340px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={LANGUAGE_PERFORMANCE} layout="vertical" margin={{ left: 10, right: 60 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="language" type="category" stroke="#64748b" fontSize={14} width={80} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="performance" radius={[0, 8, 8, 0]} barSize={40}>
                {LANGUAGE_PERFORMANCE.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.language === 'Python' ? '#3b82f6' : '#1e293b'} />
                ))}
                <LabelList dataKey="label" position="right" fontSize={10} fill="#64748b" className="font-mono" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-8 text-sm text-slate-500 font-light leading-relaxed border-t border-slate-800 pt-6">
          Nota: Python richiede l'uso di librerie in C (es. Numpy) per competere in contesti intensivi di Suffix Array.
        </p>
      </div>

      {/* Algorithms Comparison */}
      <div className="glass p-10 rounded-[2.5rem]">
        <div className="flex items-center justify-between mb-10">
          <h4 className="text-2xl font-bold text-white tracking-tight">Algoritmi Core</h4>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-800 px-3 py-1 rounded-full">Suffix Sorting</span>
        </div>
        <div className="space-y-4">
          {SUFFIX_ALGORITHMS.map((alg, i) => (
            <div key={i} className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800/50 hover:bg-slate-800/40 transition-all group">
              <div className="flex justify-between items-start mb-3">
                <div className="font-bold text-white group-hover:text-blue-400 transition-colors text-lg">{alg.name}</div>
                <div className="text-xs font-mono text-blue-500 bg-blue-500/10 px-3 py-1 rounded-lg">{alg.complexity}</div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed font-light">{alg.notes}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-700"></span>
                <span className="text-[10px] text-slate-600 uppercase font-bold tracking-widest">{alg.language} Implementation</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
