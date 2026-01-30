
import React from 'react';

interface LandingPageViewProps {
  onGetStarted: () => void;
  onLogin?: () => void;
}

const LandingPageView: React.FC<LandingPageViewProps> = ({ onGetStarted, onLogin }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-indigo-100 selection:text-indigo-700">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="bg-indigo-600 p-2 rounded-xl text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </div>
            <span className="text-xl font-bold tracking-tight">CallQA.ai</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-all border-b-2 border-transparent hover:border-indigo-100 pb-1"
            >
              Как это работает
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-all border-b-2 border-transparent hover:border-indigo-100 pb-1"
            >
              Возможности
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-all border-b-2 border-transparent hover:border-indigo-100 pb-1"
            >
              Тарифы
            </button>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={onLogin}
              className="text-sm font-bold text-slate-600 hover:text-indigo-600 transition-colors px-4 py-2"
            >
              Войти
            </button>
            <button 
              onClick={onGetStarted}
              className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200"
            >
              Начать бесплатно
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 px-4 py-2 rounded-full text-indigo-600 text-sm font-bold animate-in fade-in slide-in-from-top-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>Новое: Анализ звонков через нейросети</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl mx-auto leading-[1.1] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Слушайте клиентов, <br />
            <span className="text-indigo-600 text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">а не часы записей.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            AI-платформа CallQA.ai транскрибирует 100% звонков вашего отдела продаж и находит скрытые точки роста за 15 секунд.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
            <button 
              onClick={onGetStarted}
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-5 rounded-2xl font-bold text-lg transition-all shadow-xl shadow-indigo-100 hover:-translate-y-1 active:scale-95"
            >
              Попробовать бесплатно
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="w-full sm:w-auto bg-white border border-slate-200 text-slate-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all"
            >
              Посмотреть демо
            </button>
          </div>

          {/* REALISTIC DASHBOARD MOCKUP */}
          <div className="mt-20 relative animate-in fade-in zoom-in-95 duration-1000 delay-500">
            <div className="max-w-5xl mx-auto bg-slate-900 rounded-[2.5rem] shadow-2xl p-1 md:p-2 border border-slate-800 overflow-hidden group">
              {/* Fake Window Header */}
              <div className="px-6 py-4 flex items-center justify-between bg-slate-900">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/40"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/40"></div>
                </div>
                <div className="bg-slate-800 px-4 py-1 rounded-full text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                  Анализ звонка #CALL-8291
                </div>
                <div className="w-10"></div>
              </div>

              {/* Main App Mockup UI */}
              <div className="bg-white rounded-[2rem] overflow-hidden flex h-[540px]">
                {/* Left: Transcript View */}
                <div className="w-3/5 border-r border-slate-100 flex flex-col">
                  <div className="p-6 border-b border-slate-50 bg-slate-50/50">
                    <h4 className="font-bold text-slate-800 text-sm">Транскрибация диалога</h4>
                  </div>
                  <div className="flex-1 p-6 space-y-6 overflow-hidden">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold shrink-0">М</div>
                      <div className="space-y-2">
                        <div className="bg-slate-50 p-4 rounded-2xl rounded-tl-none text-sm text-slate-700 leading-relaxed shadow-sm">
                          Здравствуйте, Иван! Это Анна из CallQA.ai. Вы оставляли заявку на демо-доступ?
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">00:12 • Анна (Менеджер)</span>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 justify-end">
                      <div className="space-y-2 text-right">
                        <div className="bg-indigo-600 p-4 rounded-2xl rounded-tr-none text-sm text-white leading-relaxed shadow-lg shadow-indigo-100">
                          Да, привет. Слушайте, у меня отдел 15 человек, мы реально не успеваем всех слушать. Как ваш AI поможет?
                        </div>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">00:28 • Иван (Клиент)</span>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center text-[10px] font-bold shrink-0">К</div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold shrink-0">М</div>
                      <div className="space-y-2">
                        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl rounded-tl-none text-sm text-slate-700 leading-relaxed group-hover:bg-emerald-100 transition-colors">
                          <span className="bg-emerald-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold uppercase mr-2">Удачный момент</span>
                          Смотрите, мы анализируем 100% звонков. Вам больше не нужно выбирать "случайный" звонок, AI сам найдет те, где сделка под угрозой.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Analysis Panel */}
                <div className="w-2/5 p-6 space-y-6 bg-slate-50/30">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-slate-800 text-sm">Результат AI</h4>
                      <span className="text-xs font-bold text-indigo-600 px-2 py-1 bg-white rounded-lg shadow-sm">Gemini 3 Pro</span>
                    </div>
                    
                    {/* Score Card */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center space-y-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Балл качества</p>
                      <p className="text-5xl font-black text-slate-900">84%</p>
                      <div className="flex justify-center space-x-1">
                        {[1,2,3,4].map(i => <div key={i} className="w-4 h-1.5 bg-indigo-600 rounded-full"></div>)}
                        <div className="w-4 h-1.5 bg-slate-200 rounded-full"></div>
                      </div>
                    </div>

                    {/* Recommendations */}
                    <div className="space-y-3">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Рекомендации AI</p>
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start space-x-3 animate-in slide-in-from-right-4 duration-500 delay-700">
                        <div className="w-5 h-5 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                        </div>
                        <p className="text-xs font-semibold text-slate-700">Менеджер молодец: отрабовал возражение по объему отдела через ценность автоматизации.</p>
                      </div>
                      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start space-x-3 animate-in slide-in-from-right-4 duration-500 delay-1000">
                        <div className="w-5 h-5 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center shrink-0">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                        </div>
                        <p className="text-xs font-semibold text-slate-700 italic">Риск: Менеджер не спросил про текущую CRM систему клиента. Нужно уточнить для закрытия сделки.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background Orbs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/10 blur-[120px] rounded-full -z-10 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section id="how-it-works" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight">Вы не можете слушать всё. <br /> Мы — можем.</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">Сравните традиционный контроль качества и возможности AI-аналитики.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[2.5rem] border border-slate-200 space-y-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-5">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-400">Как сейчас (Вручную)</h3>
              <ul className="space-y-6">
                <ListItemNegative text="Слушается менее 2% звонков" />
                <ListItemNegative text="РОП тратит 30 часов в неделю" />
                <ListItemNegative text="Субъективная оценка и человеческий фактор" />
                <ListItemNegative text="Ошибки в сделках находятся слишком поздно" />
              </ul>
            </div>
            <div className="bg-indigo-600 p-10 rounded-[2.5rem] text-white shadow-2xl shadow-indigo-200 space-y-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-indigo-200">С CallQA.ai</h3>
              <ul className="space-y-6">
                <ListItemPositive text="Анализируется 100% входящих и исходящих" />
                <ListItemPositive text="Контроль отдела за 10 минут в день" />
                <ListItemPositive text="Объективные KPI на базе 40+ критериев" />
                <ListItemPositive text="Мгновенные советы по спасению сделок" />
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard 
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>}
              title="Speech-to-Text"
              desc="Превращаем аудио звонка в структурированный текст с точностью 98%. Поддержка русского языка с учетом сленга."
            />
            <FeatureCard 
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
              title="Автоматический QA"
              desc="Сервис сам проверяет звонок по чек-листу: приветствие, выявление боли, отработка возражений, закрытие."
            />
            <FeatureCard 
              icon={<svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>}
              title="Рост конверсии"
              desc="Менеджеры получают рекомендации сразу после звонка, исправляя ошибки до того, как они станут привычкой."
            />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 bg-slate-900 text-white rounded-[4rem] mx-4 my-8 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_50%_50%,#4f46e5,transparent)]"></div>
        <div className="max-w-7xl mx-auto px-6 text-center space-y-16 relative z-10">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Прозрачные тарифы</h2>
            <p className="text-slate-400">Начните с бесплатного теста для 5 менеджеров.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <PricingPlan 
              name="Старт" 
              price="5 000 ₽" 
              managers="до 5" 
              features={['Базовый AI-анализ', '1 мес истории', 'Bitrix24/amoCRM']}
              onAction={onGetStarted}
            />
            <PricingPlan 
              name="Про" 
              price="15 000 ₽" 
              managers="6-20" 
              featured 
              features={['Глубокий анализ (Pro)', '6 мес истории', 'Рекомендации по техникам', 'Приоритетный саппорт']}
              onAction={onGetStarted}
            />
            <PricingPlan 
              name="Бизнес" 
              price="30 000 ₽" 
              managers="21-50" 
              features={['Полный доступ API', '1 год истории', 'Экспорт в BI системы', 'Личный менеджер']}
              onAction={onGetStarted}
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-slate-100 bg-slate-50/30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </div>
            <span className="text-xl font-bold tracking-tight">CallQA.ai</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 CallQA Intelligence. Разработано FIRSTOV.AI для отделов продаж.</p>
          <div className="flex space-x-6 text-sm font-medium text-slate-500">
            <button onClick={() => {}} className="hover:text-indigo-600 transition-colors">Безопасность данных</button>
            <button onClick={() => {}} className="hover:text-indigo-600 transition-colors">API</button>
            <button onClick={() => {}} className="hover:text-indigo-600 transition-colors">Блог</button>
          </div>
        </div>
      </footer>
    </div>
  );
};

const ListItemNegative: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-center space-x-3 text-slate-600">
    <svg className="w-5 h-5 text-rose-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
    <span className="text-lg font-medium">{text}</span>
  </li>
);

const ListItemPositive: React.FC<{ text: string }> = ({ text }) => (
  <li className="flex items-center space-x-3 text-white">
    <svg className="w-6 h-6 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
    <span className="text-lg font-bold">{text}</span>
  </li>
);

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; desc: string }> = ({ icon, title, desc }) => (
  <div className="p-10 rounded-3xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/20 transition-all space-y-6 group">
    <div className="p-4 bg-slate-50 rounded-2xl text-indigo-600 w-fit group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{title}</h3>
    <p className="text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

const PricingPlan: React.FC<{ name: string; price: string; managers: string; features: string[]; featured?: boolean; onAction: () => void }> = ({ name, price, managers, features, featured, onAction }) => (
  <div className={`p-10 rounded-[2.5rem] flex flex-col justify-between ${featured ? 'bg-indigo-600 ring-8 ring-indigo-600/20 shadow-2xl scale-105 transition-transform hover:scale-[1.07]' : 'bg-white/5 border border-white/10 hover:bg-white/10 transition-colors'}`}>
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold">{name}</h3>
        {featured && <span className="bg-white/20 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full">Best Choice</span>}
      </div>
      <div className="text-left">
        <p className="text-5xl font-black">{price}<span className="text-lg font-medium opacity-50">/мес</span></p>
        <p className={`text-sm font-bold mt-2 ${featured ? 'text-indigo-200' : 'text-indigo-400'}`}>{managers} менеджеров</p>
      </div>
      <ul className="space-y-4 pt-6 border-t border-white/10 text-left">
        {features.map(f => (
          <li key={f} className="flex items-center space-x-3 text-sm opacity-80">
            <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
    <button 
      onClick={onAction}
      className={`mt-10 w-full py-4 rounded-2xl font-bold transition-all active:scale-95 ${featured ? 'bg-white text-indigo-600 hover:bg-slate-50 shadow-xl' : 'bg-white/10 text-white hover:bg-white/20'}`}
    >
      Начать с {name}
    </button>
  </div>
);

export default LandingPageView;
