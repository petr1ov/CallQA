
import React from 'react';
import { FullCallData } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface TeamAnalysisViewProps {
  calls: FullCallData[];
}

const TeamAnalysisView: React.FC<TeamAnalysisViewProps> = ({ calls }) => {
  // Агрегируем данные по менеджерам
  const managerStats = calls.reduce((acc, call) => {
    const name = call.manager_name;
    if (!acc[name]) {
      acc[name] = { name, totalScore: 0, count: 0, calls: [] };
    }
    acc[name].totalScore += call.analysis?.quality_score || 0;
    acc[name].count += 1;
    return acc;
  }, {} as Record<string, any>);

  const data = Object.values(managerStats).map((m: any) => ({
    name: m.name,
    avgScore: Math.round(m.totalScore / m.count),
    calls: m.count
  })).sort((a, b) => b.avgScore - a.avgScore);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Анализ команды</h2>
        <p className="text-slate-500">Эффективность менеджеров на основе AI-оценок</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Средний балл по менеджерам</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} width={120} />
                <Tooltip 
                  cursor={{fill: 'transparent'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="avgScore" radius={[0, 4, 4, 0]} barSize={24}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.avgScore > 80 ? '#10b981' : entry.avgScore > 60 ? '#f59e0b' : '#ef4444'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Рейтинг эффективности</h3>
          <div className="space-y-4">
            {data.map((manager, idx) => (
              <div key={manager.name} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 flex items-center justify-center rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{manager.name}</p>
                    <p className="text-xs text-slate-500">{manager.calls} проанализированных звонков</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-bold ${manager.avgScore > 80 ? 'text-emerald-600' : manager.avgScore > 60 ? 'text-amber-600' : 'text-rose-600'}`}>
                    {manager.avgScore}%
                  </p>
                  <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">средний балл</p>
                </div>
              </div>
            ))}
            {data.length === 0 && <p className="text-center text-slate-400 py-12">Нет данных для анализа</p>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamAnalysisView;
