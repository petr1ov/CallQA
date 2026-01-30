
import React, { useMemo } from 'react';
import { FullCallData } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardViewProps {
  calls: FullCallData[];
  onViewCall: (id: string) => void;
}

const StatCard: React.FC<{ 
  title: string; 
  value: string; 
  trend: string; 
  color: 'indigo' | 'emerald' | 'rose' | 'amber'; 
  icon: React.ReactNode 
}> = ({ title, value, trend, color, icon }) => {
  const colorClasses = {
    indigo: 'bg-indigo-50 text-indigo-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    rose: 'bg-rose-50 text-rose-600',
    amber: 'bg-amber-50 text-amber-600'
  };

  return (
    <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col justify-between group hover:border-indigo-100 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl ${colorClasses[color]}`}>
          {icon}
        </div>
        <div className="text-right">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</p>
          <p className="text-2xl font-black text-slate-800">{value}</p>
        </div>
      </div>
      <div className="flex items-center space-x-1.5">
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${colorClasses[color]}`}>
          {trend}
        </span>
      </div>
    </div>
  );
};

const DashboardView: React.FC<DashboardViewProps> = ({ calls, onViewCall }) => {
  const avgScore = calls.length ? Math.round(calls.reduce((acc, c) => acc + (c.analysis?.quality_score || 0), 0) / calls.length) : 0;
  const highRisk = calls.filter(c => c.analysis?.risk_level === 'high').length;
  const totalCalls = calls.length;
  const totalRecs = calls.reduce((acc, c) => acc + (c.feedback?.recommendations.length || 0), 0);

  const chartData = useMemo(() => {
    return [...calls].slice(0, 7).reverse().map(c => ({
      name: new Date(c.created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' }),
      score: c.analysis?.quality_score || 0
    }));
  }, [calls]);

  const recentProblems = useMemo(() => {
    return calls.filter(c => c.analysis?.risk_level === 'high').slice(0, 5);
  }, [calls]);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Средний балл" 
          value={`${avgScore}%`} 
          trend="+5.2% vs Пр. нед." 
          color="indigo" 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M9 5l7 7-7 7" /></svg>}
        />
        <StatCard 
          title="Проанализировано" 
          value={totalCalls.toString()} 
          trend="Всего звонков" 
          color="emerald" 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>}
        />
        <StatCard 
          title="Высокий риск" 
          value={highRisk.toString()} 
          trend="Требует внимания" 
          color="rose" 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>}
        />
        <StatCard 
          title="Рекомендации" 
          value={totalRecs.toString()} 
          trend="Активные советы" 
          color="amber" 
          icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-800">Динамика качества</h3>
              <p className="text-sm text-slate-400 font-medium">Последние 7 звонков</p>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 700}} dy={10} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 800, color: '#1e293b' }}
                />
                <Area type="monotone" dataKey="score" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-white/10 rounded-lg">
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-lg font-bold">AI Инсайт дня</h3>
            </div>
            <p className="text-indigo-100 leading-relaxed text-sm">
              Менеджеры на 24% эффективнее закрывают сделки, когда задают более 3 уточняющих вопросов на этапе выявления потребностей.
            </p>
            <div className="space-y-3">
              <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Топ навык недели</p>
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <p className="font-bold text-sm">Работа с возражениями</p>
                <div className="h-1.5 w-full bg-white/10 rounded-full mt-2">
                  <div className="h-full bg-emerald-400 w-[72%] rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          <button className="mt-8 w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-2xl font-bold text-sm transition-all shadow-xl shadow-indigo-900/20 active:scale-95">
            Смотреть подробный отчет
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-800">Последние проблемные звонки</h3>
          <button className="text-indigo-600 text-sm font-bold hover:underline" onClick={() => onViewCall('')}>Все звонки</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Клиент</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Менеджер</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Балл</th>
                <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Риск</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentProblems.length > 0 ? recentProblems.map(call => (
                <tr key={call.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-8 py-4">
                    <p className="font-bold text-slate-800">{call.client_name}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{call.call_id}</p>
                  </td>
                  <td className="px-8 py-4 text-sm font-medium text-slate-600">{call.manager_name}</td>
                  <td className="px-8 py-4">
                    <span className="text-sm font-black text-rose-500">{call.analysis?.quality_score}%</span>
                  </td>
                  <td className="px-8 py-4">
                    <span className="bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-1 rounded-lg uppercase">Высокий</span>
                  </td>
                  <td className="px-8 py-4 text-right">
                    <button 
                      onClick={() => onViewCall(call.call_id)}
                      className="p-2 text-slate-300 hover:text-indigo-600 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="px-8 py-10 text-center text-slate-400 text-sm">
                    Проблемных звонков не обнаружено
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
