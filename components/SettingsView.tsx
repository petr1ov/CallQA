
import React, { useState } from 'react';
import { db } from '../db';
import { SubscriptionTier } from '../types';

const SettingsView: React.FC = () => {
  const org = db.getOrg();
  const [activeTier, setActiveTier] = useState<SubscriptionTier>(org?.plan || 'Старт');
  
  const [bitrixWebhook, setBitrixWebhook] = useState('https://b24-abc.bitrix24.ru/rest/1/webhook_key/');
  const [amoDomain, setAmoDomain] = useState('');
  const [amoClientId, setAmoClientId] = useState('');
  const [amoSecret, setAmoSecret] = useState('');

  const [activeIntegration, setActiveIntegration] = useState<'bitrix' | 'amo' | null>('bitrix');
  const [aiModel, setAiModel] = useState('Gemini 3 Flash');
  const [aiDepth, setAiDepth] = useState<'basic' | 'advanced'>('advanced');

  const handleUpdatePlan = (tier: SubscriptionTier) => {
    db.updatePlan(tier);
    setActiveTier(tier);
  };

  const tiers = [
    { name: 'Старт' as SubscriptionTier, price: 5000, managers: 'до 5', features: ['базовый AI-анализ', '1 мес история звонков'] },
    { name: 'Про' as SubscriptionTier, price: 15000, managers: '6–20', features: ['расширенный AI-анализ', '6 мес история звонков', 'рекомендации'] },
    { name: 'Бизнес' as SubscriptionTier, price: 30000, managers: '21–50', features: ['полный AI-анализ', '1 год история звонков', 'экспорт данных'] },
    { name: 'Корпоративный' as SubscriptionTier, price: 'Custom', managers: '50+', features: ['кастомные интеграции', 'полный доступ', 'API access'] }
  ];

  return (
    <div className="max-w-5xl space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Настройки и Тарифы</h2>
        <p className="text-slate-500">Управляйте вашим аккаунтом, планом подписки и интеграциями.</p>
      </div>

      <section className="space-y-6">
        <h3 className="text-lg font-bold text-slate-800 flex items-center space-x-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
          <span>Тарифный план</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tiers.map((tier) => (
            <div 
              key={tier.name}
              className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col justify-between ${
                activeTier === tier.name ? 'border-indigo-600 bg-indigo-50/50 shadow-lg shadow-indigo-100' : 'border-slate-100 bg-white hover:border-slate-200'
              }`}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-bold text-slate-800">{tier.name}</h4>
                  {activeTier === tier.name && <span className="text-[10px] bg-indigo-600 text-white px-2 py-0.5 rounded-full uppercase font-bold">Активен</span>}
                </div>
                <p className="text-2xl font-extrabold text-slate-900 mb-1">
                  {typeof tier.price === 'number' ? `${tier.price.toLocaleString()} ₽` : tier.price}
                  <span className="text-sm font-medium text-slate-400">/мес</span>
                </p>
                <p className="text-xs font-bold text-indigo-600 mb-6">{tier.managers} менеджеров</p>
                <ul className="space-y-2 mb-8">
                  {tier.features.map(f => (
                    <li key={f} className="text-xs text-slate-500 flex items-center space-x-2">
                      <svg className="w-3 h-3 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button 
                onClick={() => handleUpdatePlan(tier.name)}
                disabled={activeTier === tier.name}
                className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTier === tier.name ? 'bg-indigo-100 text-indigo-400 cursor-default' : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                {activeTier === tier.name ? 'Ваш текущий план' : 'Перейти на этот план'}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-[2rem] shadow-sm border border-slate-200 p-8">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center space-x-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span>Интеграция с CRM</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <button 
            onClick={() => setActiveIntegration('bitrix')}
            className={`p-4 rounded-xl border-2 transition-all flex items-center justify-between text-left ${
              activeIntegration === 'bitrix' ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-slate-200 bg-white'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm ${activeIntegration === 'bitrix' ? 'bg-white text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                <span className="font-bold">B</span>
              </div>
              <div>
                <p className="font-bold text-slate-800">Bitrix24</p>
                <p className={`text-xs font-medium ${activeIntegration === 'bitrix' ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {activeIntegration === 'bitrix' ? 'Активно' : 'Настроить'}
                </p>
              </div>
            </div>
            {activeIntegration === 'bitrix' && (
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
            )}
          </button>
          
          <button 
            onClick={() => setActiveIntegration('amo')}
            className={`p-4 rounded-xl border-2 transition-all flex items-center justify-between text-left ${
              activeIntegration === 'amo' ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-slate-200 bg-white'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center shadow-sm ${activeIntegration === 'amo' ? 'bg-white text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                <span className="font-bold">A</span>
              </div>
              <div>
                <p className="font-bold text-slate-800">amoCRM</p>
                <p className={`text-xs font-medium ${activeIntegration === 'amo' ? 'text-emerald-600' : 'text-slate-400'}`}>
                  {activeIntegration === 'amo' ? 'Активно' : 'Настроить'}
                </p>
              </div>
            </div>
            {activeIntegration === 'amo' && (
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
            )}
          </button>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
          {activeIntegration === 'bitrix' ? (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h4 className="font-bold text-slate-800">Настройка Bitrix24</h4>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Вебхук для входящих звонков (REST API)</label>
                <input 
                  type="text" 
                  value={bitrixWebhook}
                  onChange={(e) => setBitrixWebhook(e.target.value)}
                  placeholder="https://your-domain.bitrix24.ru/rest/..."
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                />
                <p className="text-[10px] text-slate-500">Укажите URL вебхука, созданного в разделе "Разработчикам" вашего Битрикс24.</p>
              </div>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors">
                Проверить соединение
              </button>
            </div>
          ) : activeIntegration === 'amo' ? (
            <div className="space-y-4 animate-in fade-in duration-300">
              <h4 className="font-bold text-slate-800">Настройка amoCRM</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Домен (subdomain)</label>
                  <input 
                    type="text" 
                    value={amoDomain}
                    onChange={(e) => setAmoDomain(e.target.value)}
                    placeholder="yourcompany"
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Secret Key</label>
                  <input 
                    type="password" 
                    value={amoSecret}
                    onChange={(e) => setAmoSecret(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Client ID (Integration ID)</label>
                <input 
                  type="text" 
                  value={amoClientId}
                  onChange={(e) => setAmoClientId(e.target.value)}
                  placeholder="UUID integration code"
                  className="w-full px-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                />
              </div>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors">
                Авторизовать через OAuth
              </button>
            </div>
          ) : (
            <p className="text-center text-slate-400 py-4">Выберите систему для настройки</p>
          )}
        </div>
      </section>

      <section className="bg-white rounded-[2rem] shadow-sm border border-slate-200 p-8">
        <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center space-x-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <span>Параметры AI анализа</span>
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div>
              <p className="font-semibold text-slate-800">Модель анализа</p>
              <p className="text-sm text-slate-500">Выберите подходящую мощность нейросети</p>
            </div>
            <select 
              className="bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
              value={aiModel}
              onChange={(e) => setAiModel(e.target.value)}
            >
              <option>Gemini 3 Flash</option>
              <option>Gemini 3 Pro</option>
            </select>
          </div>
          <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors">
            <div>
              <p className="font-semibold text-slate-800">Глубина анализа</p>
              <p className="text-sm text-slate-500">Уровень детализации рекомендаций</p>
            </div>
            <div className="flex bg-slate-100 p-1 rounded-lg">
              <button 
                onClick={() => setAiDepth('basic')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${aiDepth === 'basic' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Базовый
              </button>
              <button 
                onClick={() => setAiDepth('advanced')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${aiDepth === 'advanced' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Расширенный
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-[2rem] shadow-sm border border-slate-200 p-8">
        <h3 className="text-lg font-bold text-rose-800 mb-6 flex items-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>Опасная зона</span>
        </h3>
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-between">
          <div>
            <p className="font-bold text-rose-800">Очистить базу данных</p>
            <p className="text-sm text-rose-600">Все звонки, транскрипции и анализы будут удалены</p>
          </div>
          <button 
            onClick={() => {
              if(confirm('Вы уверены? Это действие необратимо.')) {
                db.clear();
                window.location.reload();
              }
            }}
            className="px-4 py-2 bg-rose-600 text-white text-sm font-bold rounded-lg hover:bg-rose-700 transition-colors shadow-sm"
          >
            Удалить данные
          </button>
        </div>
      </section>
    </div>
  );
};

export default SettingsView;
