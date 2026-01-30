
import React from 'react';
import { ViewType } from '../App';
import { db } from '../db';

interface SidebarProps {
  currentView: ViewType;
  setView: (v: ViewType) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, onLogout }) => {
  const org = db.getOrg();

  return (
    <div className="w-64 bg-slate-900 text-slate-300 hidden md:flex flex-col">
      <div className="p-6 flex items-center justify-between text-white">
        <div className="flex items-center space-x-3">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
            </svg>
          </div>
          <span className="text-xl font-bold tracking-tight">CallQA.ai</span>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        <button
          onClick={() => setView('onboarding')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
            currentView === 'onboarding' ? 'bg-indigo-600/20 text-white font-medium' : 'hover:bg-slate-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span>Обучение</span>
        </button>

        <button
          onClick={() => setView('dashboard')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
            currentView === 'dashboard' ? 'bg-indigo-600/20 text-white font-medium' : 'hover:bg-slate-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
          </svg>
          <span>Панель управления</span>
        </button>

        <button
          onClick={() => setView('calls')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
            currentView === 'calls' || currentView === 'detail' ? 'bg-indigo-600/20 text-white font-medium' : 'hover:bg-slate-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>История звонков</span>
        </button>

        <button 
          onClick={() => setView('team')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
            currentView === 'team' ? 'bg-indigo-600/20 text-white font-medium' : 'hover:bg-slate-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span>Анализ команды</span>
        </button>

        <button 
          onClick={() => setView('settings')}
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
            currentView === 'settings' ? 'bg-indigo-600/20 text-white font-medium' : 'hover:bg-slate-800'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Настройки</span>
        </button>
      </nav>

      <div className="p-4 space-y-2 mt-auto">
        <div className="bg-slate-800 rounded-2xl p-4 mb-2">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Организация</p>
          <p className="text-sm font-bold text-white truncate">{org?.name || 'Моя Компания'}</p>
          <p className="text-xs text-slate-400 truncate">{org?.contactName || 'Пользователь'}</p>
        </div>

        <div className="bg-slate-800 rounded-2xl p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">План: {org?.plan || 'Start'}</p>
            <span className="bg-indigo-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Active</span>
          </div>
          <div className="h-1.5 w-full bg-slate-700 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500" style={{ width: '45%' }}></div>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">Использовано 45 / 100 мин.</p>
        </div>
        
        <button 
          onClick={onLogout}
          className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Выйти из аккаунта</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
