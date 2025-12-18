
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { LANGUAGE_PERFORMANCE, SUFFIX_ALGORITHMS } from '../constants';

export const PerformanceCharts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Languages Chart */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm">
        <h4 className="text-xl font-bold mb-6 text-blue-400">Performance per Linguaggio</h4>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={LANGUAGE_PERFORMANCE} layout="vertical" margin={{ left: 20, right: 40 }}>
              <XAxis type="number" hide />
              <YAxis dataKey="language" type="category" stroke="#9ca3af" fontSize={12} width={80} />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                contentStyle={{ backgroundColor: '#111827', border: '1px solid #374151', borderRadius: '8px' }}
              />
              <Bar dataKey="performance" radius={[0, 4, 4, 0]}>
                {LANGUAGE_PERFORMANCE.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.language === 'Python' ? '#ef4444' : '#3b82f6'} />
                ))}
                <LabelList dataKey="label" position="right" fontSize={10} fill="#6b7280" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 text-sm text-gray-500 italic">
          *Python risulta decine o centinaia di volte più lento di C/C++ in ambito BWT puro.
        </p>
      </div>

      {/* Algorithms Table */}
      <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 backdrop-blur-sm">
        <h4 className="text-xl font-bold mb-6 text-green-400">Algoritmi Suffix Array</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-gray-500 uppercase bg-gray-800/50">
              <tr>
                <th className="px-4 py-3">Algoritmo</th>
                <th className="px-4 py-3">Complessità</th>
                <th className="px-4 py-3">Note</th>
              </tr>
            </thead>
            <tbody>
              {SUFFIX_ALGORITHMS.map((alg, i) => (
                <tr key={i} className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                  <td className="px-4 py-4 font-semibold">{alg.name}</td>
                  <td className="px-4 py-4 text-blue-400 font-mono">{alg.complexity}</td>
                  <td className="px-4 py-4 text-gray-400">{alg.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
