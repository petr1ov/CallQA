
import React from 'react';

interface OnboardingViewProps {
  onStart?: () => void;
}

const OnboardingView: React.FC<OnboardingViewProps> = ({ onStart }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-20">
      {/* 1. Приветствие */}
      <section className="text-center space-y-4">
        <div className="inline-block p-4 bg-indigo-100 rounded-3xl text-indigo-600 mb-4">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z" />
          </svg>
        </div>
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Добро пожаловать в сервис контроля качества звонков!</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Ваш интеллектуальный помощник для анализа разговоров, выявления ошибок и роста продаж.
        </p>
        <div className="flex justify-center space-x-8 mt-8">
           <StepIcon label="Быстрый анализ" />
           <StepIcon label="Разбор ошибок" />
           <StepIcon label="Рекомендации AI" />
           <StepIcon label="Рост конверсии" />
        </div>
      </section>

      {/* 2. Как это работает */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center space-x-3 text-indigo-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            <h2 className="text-2xl font-bold">Для Менеджеров</h2>
          </div>
          <ul className="space-y-4 text-slate-600">
            <ListItem index={1} text="Проводите звонок через CRM или телефонию." />
            <ListItem index={2} text="Сервис автоматически транскрибирует аудио в текст." />
            <ListItem index={3} text="AI анализирует выявление потребностей, работу с возражениями и фиксацию шагов." />
            <ListItem index={4} text="Получаете рекомендации, что улучшить в следующем звонке." />
          </ul>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-6">
          <div className="flex items-center space-x-3 text-emerald-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            <h2 className="text-2xl font-bold">Для Руководителей</h2>
          </div>
          <ul className="space-y-4 text-slate-600">
            <ListItem index={1} text="Автоматический анализ 100% звонков всего отдела." />
            <ListItem index={2} text="Рейтинг качества и повторяющиеся ошибки в одном окне." />
            <ListItem index={3} text="Выявление рисков потери сделок на ранних этапах." />
            <ListItem index={4} text="Обучение менеджеров на основе реальных кейсов." />
          </ul>
        </div>
      </section>

      {/* 3. Преимущества */}
      <section className="bg-indigo-900 rounded-[3rem] p-10 text-white overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-8">Преимущества сервиса</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <BenefitCard title="Менеджер" desc="Быстро понимает, что исправить. Получает конкретные шаги роста." />
            <BenefitCard title="Руководитель" desc="Видит слабые места и тренды. Экономит время на прослушивании." />
            <BenefitCard title="Бизнес" desc="Уменьшение ошибок, рост конверсии и общей прибыли." />
          </div>
        </div>
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        </div>
      </section>

      {/* 4. Интерфейс */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-slate-800 text-center">Ваш интерфейс роста</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-700">Оценка качества (0–100)</h3>
              <p className="text-slate-500">Мгновенный индикатор успеха звонка. Помогает фокусироваться на самых проблемных зонах.</p>
              <div className="h-4 w-full bg-slate-200 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[85%]"></div>
              </div>
           </div>
           <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-700">Конкретные рекомендации</h3>
              <p className="text-slate-500">Забудьте про общие фразы. AI скажет точно: "Задай 3 открытых вопроса в начале".</p>
              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-700 text-sm font-medium">
                 ✅ "В конце звонка четко зафиксируй дату следующего созвона"
              </div>
           </div>
        </div>
      </section>

      {/* 5. Пошаговое использование */}
      <section className="bg-white p-10 rounded-3xl border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">Как начать использовать сегодня?</h2>
        <div className="flex flex-col md:flex-row md:items-center space-y-6 md:space-y-0 md:space-x-12">
          <div className="flex-1 space-y-4">
            <h4 className="font-bold text-indigo-600">Менеджеру:</h4>
            <p className="text-sm text-slate-600">Провёл звонок → Зашёл в сервис → Прочитал рекомендации → Применил в следующем звонке.</p>
          </div>
          <div className="hidden md:block w-px h-16 bg-slate-200"></div>
          <div className="flex-1 space-y-4">
            <h4 className="font-bold text-emerald-600">Руководителю:</h4>
            <p className="text-sm text-slate-600">Открыл панель отдела → Выбрал менеджеров с низким баллом → Назначил разбор по ошибкам.</p>
          </div>
        </div>
      </section>

      {/* 6. Заключение */}
      <section className="text-center space-y-8 bg-slate-900 rounded-[3rem] p-12 text-white">
        <h2 className="text-3xl font-bold">Готовы повысить качество ваших продаж?</h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Чем чаще вы используете сервис, тем быстрее растет профессионализм вашей команды.
        </p>
        <button 
          onClick={onStart}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-10 py-4 rounded-2xl font-bold text-lg transition-all shadow-xl hover:scale-105 active:scale-95"
        >
          Приступить к работе
        </button>
      </section>
    </div>
  );
};

const StepIcon: React.FC<{ label: string }> = ({ label }) => (
  <div className="flex flex-col items-center space-y-2">
    <div className="w-10 h-10 bg-white shadow-sm border border-slate-100 rounded-full flex items-center justify-center">
      <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse"></div>
    </div>
    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
  </div>
);

const ListItem: React.FC<{ index: number; text: string }> = ({ index, text }) => (
  <li className="flex items-start space-x-3">
    <span className="bg-slate-100 text-slate-500 text-xs font-bold w-6 h-6 flex items-center justify-center rounded-lg shrink-0 mt-0.5">
      {index}
    </span>
    <span className="text-sm">{text}</span>
  </li>
);

const BenefitCard: React.FC<{ title: string; desc: string }> = ({ title, desc }) => (
  <div className="p-6 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
    <h4 className="text-lg font-bold mb-2">{title}</h4>
    <p className="text-sm text-indigo-200 leading-relaxed">{desc}</p>
  </div>
);

export default OnboardingView;
