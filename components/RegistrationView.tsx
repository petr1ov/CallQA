
import React, { useState, useEffect } from 'react';
import { db } from '../db';

interface RegistrationViewProps {
  onSuccess: () => void;
  initialMode?: 'register' | 'login';
}

const RegistrationView: React.FC<RegistrationViewProps> = ({ onSuccess, initialMode = 'register' }) => {
  const [authMode, setAuthMode] = useState<'register' | 'login'>(initialMode);
  const [formData, setFormData] = useState({
    companyName: '',
    industry: 'Розничная торговля',
    size: '1-5',
    contactName: '',
    email: '',
    password: ''
  });

  useEffect(() => {
    setAuthMode(initialMode);
  }, [initialMode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMode === 'register') {
      db.registerOrg({
        name: formData.companyName,
        industry: formData.industry,
        size: formData.size,
        contactName: formData.contactName,
        email: formData.email,
        plan: 'Старт',
        registeredAt: new Date().toISOString()
      });
    } else {
      // Имитация входа - просто помечаем как авторизованного
      localStorage.setItem('qa_auth_token', 'simulated-token');
    }
    onSuccess();
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-500">
        <div className="md:w-5/12 bg-indigo-600 p-12 text-white flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-12">
              <div className="bg-white/20 p-2 rounded-lg">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <span className="text-2xl font-bold tracking-tight">CallQA.ai</span>
            </div>
            <h2 className="text-3xl font-bold leading-tight mb-6">Ваш контроль качества начинается здесь</h2>
            <p className="text-indigo-100 text-lg leading-relaxed">
              Автоматизируйте анализ звонков, находите ошибки менеджеров и повышайте конверсию с помощью AI.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <span>14 дней бесплатного теста</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <div className="w-5 h-5 bg-indigo-500 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
              </div>
              <span>Интеграция с любой CRM</span>
            </div>
          </div>
        </div>

        <div className="md:w-7/12 p-12 overflow-y-auto max-h-[90vh]">
          {/* AUTH TABS */}
          <div className="flex bg-slate-100 p-1 rounded-xl mb-8">
            <button 
              onClick={() => setAuthMode('register')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all ${authMode === 'register' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Регистрация
            </button>
            <button 
              onClick={() => setAuthMode('login')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-bold transition-all ${authMode === 'login' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Вход
            </button>
          </div>

          <h3 className="text-2xl font-bold text-slate-800 mb-2">
            {authMode === 'register' ? 'Создать аккаунт' : 'С возвращением!'}
          </h3>
          <p className="text-slate-500 mb-8 text-sm">
            {authMode === 'register' ? 'Пожалуйста, заполните данные о вашей организации.' : 'Введите ваши данные для входа в панель управления.'}
          </p>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {authMode === 'register' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <InputGroup label="Название компании" type="text" value={formData.companyName} onChange={val => setFormData({...formData, companyName: val})} required />
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Отрасль</label>
                    <select 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                      value={formData.industry}
                      onChange={e => setFormData({...formData, industry: e.target.value})}
                    >
                      <option>Розничная торговля</option>
                      <option>Недвижимость</option>
                      <option>IT / Сервисы</option>
                      <option>Финтех</option>
                      <option>Услуги</option>
                      <option>Другое</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">Сотрудников</label>
                    <select 
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                      value={formData.size}
                      onChange={e => setFormData({...formData, size: e.target.value})}
                    >
                      <option>1-5</option>
                      <option>6-20</option>
                      <option>21-50</option>
                      <option>50+</option>
                    </select>
                  </div>
                  <InputGroup label="Контактное лицо" type="text" value={formData.contactName} onChange={val => setFormData({...formData, contactName: val})} required />
                </div>
              </>
            )}

            <InputGroup label="Рабочий Email" type="email" value={formData.email} onChange={val => setFormData({...formData, email: val})} required />
            <InputGroup label="Пароль" type="password" value={formData.password} onChange={val => setFormData({...formData, password: val})} required />

            <button 
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-2xl transition-all shadow-xl shadow-indigo-200 active:scale-95"
            >
              {authMode === 'register' ? 'Создать аккаунт' : 'Войти в систему'}
            </button>
          </form>

          <p className="text-center mt-8 text-xs text-slate-400">
            {authMode === 'register' ? 'Нажимая кнопку, вы соглашаетесь с условиями обслуживания.' : 'Забыли пароль? Обратитесь в поддержку.'}
          </p>
        </div>
      </div>
    </div>
  );
};

const InputGroup: React.FC<{ label: string; type: string; value: string; onChange: (v: string) => void; required?: boolean }> = ({ label, type, value, onChange, required }) => (
  <div className="space-y-2">
    <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</label>
    <input 
      type={type} 
      value={value}
      onChange={e => onChange(e.target.value)}
      required={required}
      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
    />
  </div>
);

export default RegistrationView;
