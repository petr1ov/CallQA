
import React, { useState, useMemo, useEffect } from 'react';
import { FullCallData } from '../types';

interface CallListViewProps {
  calls: FullCallData[];
  onViewCall: (id: string) => void;
}

type SortKey = 'date' | 'manager' | 'score' | 'sentiment' | 'risk';
type SortDirection = 'asc' | 'desc';

interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}

const CallListView: React.FC<CallListViewProps> = ({ calls, onViewCall }) => {
  const [sortConfig, setSortConfig] = useState<SortConfig | null>({ key: 'date', direction: 'desc' });
  const [searchTerm, setSearchTerm] = useState('');
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, sortConfig]);

  const handleSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSentimentValue = (s?: string) => {
    switch (s) {
      case 'positive': return 3;
      case 'neutral': return 2;
      case 'negative': return 1;
      default: return 0;
    }
  };

  const getRiskValue = (r?: string) => {
    switch (r) {
      case 'high': return 3;
      case 'medium': return 2;
      case 'low': return 1;
      default: return 0;
    }
  };

  const filteredAndSortedCalls = useMemo(() => {
    let filtered = [...calls];
    
    if (searchTerm) {
      const lowSearch = searchTerm.toLowerCase();
      filtered = filtered.filter(c => 
        c.client_name.toLowerCase().includes(lowSearch) || 
        c.manager_name.toLowerCase().includes(lowSearch) ||
        c.call_id.toLowerCase().includes(lowSearch)
      );
    }

    if (!sortConfig) return filtered;

    return filtered.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sortConfig.key) {
        case 'date':
          aValue = new Date(a.created_at).getTime();
          bValue = new Date(b.created_at).getTime();
          break;
        case 'manager':
          aValue = a.manager_name;
          bValue = b.manager_name;
          break;
        case 'score':
          aValue = a.analysis?.quality_score || 0;
          bValue = b.analysis?.quality_score || 0;
          break;
        case 'sentiment':
          aValue = getSentimentValue(a.analysis?.sentiment);
          bValue = getSentimentValue(b.analysis?.sentiment);
          break;
        case 'risk':
          aValue = getRiskValue(a.analysis?.risk_level);
          bValue = getRiskValue(b.analysis?.risk_level);
          break;
        default:
          return 0;
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
  }, [calls, sortConfig, searchTerm]);

  const totalItems = filteredAndSortedCalls.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const paginatedCalls = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredAndSortedCalls.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredAndSortedCalls, currentPage, itemsPerPage]);

  const SortIndicator = ({ column }: { column: SortKey }) => {
    if (!sortConfig || sortConfig.key !== column) {
      return (
        <svg className="w-3 h-3 ml-1 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    return (
      <svg className={`w-3 h-3 ml-1 text-indigo-600 transition-transform ${sortConfig.direction === 'desc' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 15l7-7 7 7" />
      </svg>
    );
  };

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">История звонков</h2>
          <p className="text-slate-500">Полный список проанализированных разговоров ({totalItems})</p>
        </div>
        <div className="flex items-center space-x-2">
           <div className="relative">
              <input 
                type="text" 
                placeholder="Поиск по менеджеру, клиенту или ID..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-full sm:w-80 shadow-sm"
              />
              <svg className="w-5 h-5 absolute left-3 top-2.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
           </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-sm border border-slate-200 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Инфо о звонке</th>
                <th 
                  className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors group"
                  onClick={() => handleSort('manager')}
                >
                  <div className="flex items-center">
                    Менеджер <SortIndicator column="manager" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors group"
                  onClick={() => handleSort('score')}
                >
                  <div className="flex items-center">
                    Балл <SortIndicator column="score" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors group"
                  onClick={() => handleSort('sentiment')}
                >
                  <div className="flex items-center">
                    Тон <SortIndicator column="sentiment" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors group"
                  onClick={() => handleSort('risk')}
                >
                  <div className="flex items-center">
                    Риск <SortIndicator column="risk" />
                  </div>
                </th>
                <th 
                  className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest cursor-pointer hover:bg-slate-100 transition-colors group"
                  onClick={() => handleSort('date')}
                >
                  <div className="flex items-center">
                    Дата <SortIndicator column="date" />
                  </div>
                </th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedCalls.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center justify-center text-slate-400">
                      <svg className="w-12 h-12 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <p className="font-medium">Звонки не найдены</p>
                      <p className="text-xs mt-1">Попробуйте изменить параметры поиска</p>
                    </div>
                  </td>
                </tr>
              ) : (
                paginatedCalls.map(call => (
                  <tr 
                    key={call.id}
                    role="button"
                    tabIndex={0}
                    className="hover:bg-indigo-50/50 transition-all cursor-pointer group active:scale-[0.995] focus:bg-indigo-50/70 focus:outline-none"
                    onClick={() => onViewCall(call.call_id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onViewCall(call.call_id);
                      }
                    }}
                  >
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{call.client_name}</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">{call.call_id} • {call.duration}с</p>
                    </td>
                    <td className="px-6 py-4 text-slate-600 text-sm font-semibold">
                      {call.manager_name}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-1000 ${
                              (call.analysis?.quality_score || 0) > 80 ? 'bg-emerald-500' :
                              (call.analysis?.quality_score || 0) > 50 ? 'bg-amber-500' : 'bg-rose-500'
                            }`}
                            style={{ width: `${call.analysis?.quality_score || 0}%` }}
                          />
                        </div>
                        <span className="text-sm font-black text-slate-700">{(call.analysis?.quality_score || 0).toFixed(0)}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg ${
                        call.analysis?.sentiment === 'positive' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                        call.analysis?.sentiment === 'negative' ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-slate-100 text-slate-700 border border-slate-200'
                      }`}>
                        {call.analysis?.sentiment === 'positive' ? 'Позитив' : call.analysis?.sentiment === 'negative' ? 'Негатив' : 'Нейтрально'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center space-x-1.5 text-[10px] font-black uppercase tracking-widest ${
                        call.analysis?.risk_level === 'high' ? 'text-rose-600' :
                        call.analysis?.risk_level === 'medium' ? 'text-amber-600' : 'text-emerald-600'
                      }`}>
                        <span className={`w-2 h-2 rounded-full ${
                          call.analysis?.risk_level === 'high' ? 'bg-rose-500 animate-pulse' :
                          call.analysis?.risk_level === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                        }`} />
                        <span>{call.analysis?.risk_level === 'high' ? 'Высокий' : call.analysis?.risk_level === 'medium' ? 'Средний' : 'Низкий'}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs font-bold text-slate-500">
                      {new Date(call.created_at).toLocaleDateString('ru-RU')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="bg-indigo-100 p-2 rounded-lg opacity-0 group-hover:opacity-100 group-focus:opacity-100 transition-all text-indigo-600">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalItems > 0 && (
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Показывать по:</span>
              <select 
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs font-bold outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>

            <div className="flex items-center space-x-2">
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className={`p-2 rounded-lg border border-slate-200 transition-colors ${currentPage === 1 ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" /></svg>
              </button>
              
              <div className="flex items-center space-x-1">
                {[...Array(totalPages)].map((_, i) => {
                  const page = i + 1;
                  if (
                    page === 1 || 
                    page === totalPages || 
                    (page >= currentPage - 1 && page <= currentPage + 1)
                  ) {
                    return (
                      <button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        className={`w-8 h-8 rounded-lg text-xs font-black transition-all ${currentPage === page ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-600 hover:text-indigo-600'}`}
                      >
                        {page}
                      </button>
                    );
                  } else if (
                    (page === 2 && currentPage > 3) || 
                    (page === totalPages - 1 && currentPage < totalPages - 2)
                  ) {
                    return <span key={page} className="px-1 text-slate-400">...</span>;
                  }
                  return null;
                })}
              </div>

              <button 
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className={`p-2 rounded-lg border border-slate-200 transition-colors ${currentPage === totalPages ? 'bg-slate-100 text-slate-300 cursor-not-allowed' : 'bg-white text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200'}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>

            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Показано {Math.min(totalItems, (currentPage - 1) * itemsPerPage + 1)}–{Math.min(totalItems, currentPage * itemsPerPage)} из {totalItems}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CallListView;
