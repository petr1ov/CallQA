
import React from 'react';
import { db } from '../db';

interface HeaderProps {
  onOpenUpload: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenUpload }) => {
  const org = db.getOrg();
  const userName = org?.contactName || 'Пользователь';

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center space-x-4">
        <h1 className="text-lg font-semibold text-slate-800">Контроль качества</h1>
        <div className="h-6 w-px bg-slate-200" />
        <span className="text-sm text-slate-500">Отдел: Продажи</span>
      </div>

      <div className="flex items-center space-x-4">
        <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
        </button>
        
        <button
          onClick={onOpenUpload}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all shadow-sm flex items-center space-x-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Анализировать новый звонок</span>
        </button>

        <div className="flex items-center space-x-2 pl-4 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs border border-indigo-200">
            {userName.charAt(0)}
          </div>
          <span className="text-sm font-medium text-slate-700 hidden sm:inline">{userName}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
