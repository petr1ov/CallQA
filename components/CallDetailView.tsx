
import React, { useEffect, useState, useMemo } from 'react';
import { db } from '../db';
import { FullCallData } from '../types';

interface CallDetailViewProps {
  callId: string;
  onBack: () => void;
}

const CallDetailView: React.FC<CallDetailViewProps> = ({ callId, onBack }) => {
  const [call, setCall] = useState<FullCallData | null>(null);
  const [detailsSearch, setDetailsSearch] = useState('');

  useEffect(() => {
    setCall(db.getFullCall(callId));
  }, [callId]);

  const detailItems = useMemo(() => {
    if (!call) return [];
    return [
      { label: 'ID звонка', value: call.call_id },
      { label: 'CRM Система', value: call.crm_system },
      { label: 'Имя клиента', value: call.client_name },
      { label: 'Менеджер', value: call.manager_name },
      { label: 'Длительность', value: `${call.duration} секунд` },
      { label: 'Этап сделки', value: call.deal_stage },
      { label: 'Дата и время', value: new Date(call.created_at).toLocaleString('ru-RU') },
    ];
  }, [call]);

  const filteredDetails = useMemo(() => {
    if (!detailsSearch.trim()) return detailItems;
    const search = detailsSearch.toLowerCase();
    return detailItems.filter(
      item => 
        item.label.toLowerCase().includes(search) || 
        item.value.toLowerCase().includes(search)
    );
  }, [detailItems, detailsSearch]);

  if (!call) return <div className="p-8 text-center text-slate-500">Загрузка данных звонка...</div>;

  return (
    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-slate-500 hover:text-slate-800 transition-colors group"
        >
          <svg className="w-5 h-5 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          <span className="font-medium">Назад к истории</span>
        </button>
        
        <div className="flex items-center space-x-3">
          <button className="px-4 py-2 text-sm font-semibold border border-slate-200 rounded-lg hover:bg-white transition-colors flex items-center space-x-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
            <span>Скачать PDF отчет</span>
          </button>
          <button className="px-4 py-2 text-sm font-semibold bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow-sm">
            Отправить менеджеру
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Резюме звонка</h3>
                <p className="text-slate-500 mt-1">Сгенерированный AI обзор разговора</p>
              </div>
              <div className="text-center">
                <div className={`text-3xl font-bold ${
                  (call.analysis?.quality_score || 0) > 80 ? 'text-emerald-600' :
                  (call.analysis?.quality_score || 0) > 50 ? 'text-amber-600' : 'text-rose-600'
                }`}>
                  {call.analysis?.quality_score}%
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Итоговый балл</div>
              </div>
            </div>
            
            <p className="text-slate-700 leading-relaxed text-lg">
              {call.analysis?.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-100">
              <SummaryMetric 
                label="Тональность" 
                value={call.analysis?.sentiment === 'positive' ? 'Позитивно' : call.analysis?.sentiment === 'negative' ? 'Негативно' : 'Нейтрально'} 
                status={call.analysis?.sentiment === 'positive' ? 'success' : call.analysis?.sentiment === 'negative' ? 'danger' : 'neutral'} 
              />
              <SummaryMetric 
                label="Уровень риска" 
                value={call.analysis?.risk_level === 'high' ? 'Высокий' : call.analysis?.risk_level === 'medium' ? 'Средний' : 'Низкий'} 
                status={call.analysis?.risk_level === 'high' ? 'danger' : call.analysis?.risk_level === 'medium' ? 'warning' : 'success'} 
              />
              <SummaryMetric label="След. шаг" value="Запланирован" status="success" />
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Конкретные рекомендации</h3>
            <div className="space-y-4">
              {call.feedback?.recommendations.map((rec, i) => (
                <div key={i} className="flex items-start space-x-4 p-4 rounded-xl bg-indigo-50/50 border border-indigo-100">
                  <div className="mt-1 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shrink-0">
                    {i + 1}
                  </div>
                  <p className="text-indigo-900 font-medium">{rec}</p>
                </div>
              ))}
            </div>
            
            <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider mt-8 mb-4">Основные ошибки</h4>
            <ul className="space-y-3">
              {call.feedback?.issues.map((issue, i) => (
                <li key={i} className="flex items-center space-x-3 text-slate-700">
                  <svg className="w-5 h-5 text-rose-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                  <span className="font-medium">{issue}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800">Транскрибация</h3>
              <button className="text-indigo-600 text-sm font-semibold hover:underline" onClick={() => navigator.clipboard.writeText(call.transcript?.transcript_text || '')}>Копировать всё</button>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 h-[400px] overflow-y-auto font-mono text-sm text-slate-600 space-y-4 whitespace-pre-wrap">
              {call.transcript?.transcript_text}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
              <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Детали звонка</h4>
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Поиск..." 
                  value={detailsSearch}
                  onChange={(e) => setDetailsSearch(e.target.value)}
                  className="pl-7 pr-2 py-1 bg-slate-50 border border-slate-200 rounded-lg text-[10px] focus:outline-none focus:ring-1 focus:ring-indigo-500 w-full sm:w-28"
                />
                <svg className="w-3 h-3 absolute left-2 top-2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredDetails.length > 0 ? (
                filteredDetails.map((item, idx) => (
                  <DetailItem key={idx} label={item.label} value={item.value} />
                ))
              ) : (
                <p className="text-xs text-slate-400 text-center py-4">Ничего не найдено</p>
              )}
            </div>
          </div>

          <div className="bg-indigo-900 rounded-2xl shadow-lg p-6 text-white overflow-hidden relative">
            <div className="relative z-10">
              <h4 className="text-indigo-300 text-xs font-bold uppercase tracking-widest mb-2">Приоритетная задача</h4>
              <p className="text-lg font-bold mb-4">Запланировать коучинг</p>
              <p className="text-indigo-200 text-sm mb-6">Менеджер набрал менее 70% в выявлении потребностей. Рекомендуется 15-минутная сессия разбора.</p>
              <button className="w-full bg-white text-indigo-900 font-bold py-2.5 rounded-xl hover:bg-indigo-50 transition-colors">
                В календарь
              </button>
            </div>
            <svg className="absolute -right-12 -bottom-12 w-48 h-48 text-indigo-800 opacity-50" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

const SummaryMetric: React.FC<{ label: string; value: string; status: 'success' | 'warning' | 'danger' | 'neutral' }> = ({ label, value, status }) => {
  const styles = {
    success: 'text-emerald-600',
    warning: 'text-amber-600',
    danger: 'text-rose-600',
    neutral: 'text-slate-600'
  };
  return (
    <div className="text-center">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{label}</p>
      <p className={`font-bold capitalize ${styles[status]}`}>{value}</p>
    </div>
  );
};

const DetailItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex flex-col border-b border-slate-50 pb-2 last:border-none animate-in fade-in duration-300">
    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{label}</span>
    <span className="text-slate-800 font-semibold truncate text-sm">{value}</span>
  </div>
);

export default CallDetailView;
