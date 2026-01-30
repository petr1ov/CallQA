
import React, { useState, useEffect, Suspense, useTransition } from 'react';
import { db } from './db';
import { FullCallData } from './types';
import DashboardView from './components/DashboardView';
import CallListView from './components/CallListView';
import CallDetailView from './components/CallDetailView';
import TeamAnalysisView from './components/TeamAnalysisView';
import SettingsView from './components/SettingsView';
import OnboardingView from './components/OnboardingView';
import RegistrationView from './components/RegistrationView';
import LandingPageView from './components/LandingPageView';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import UploadModal from './components/UploadModal';
import Toast from './components/Toast';

export type ViewType = 'dashboard' | 'calls' | 'detail' | 'team' | 'settings' | 'onboarding' | 'landing' | 'registration';

interface Notification {
  message: string;
  type: 'success' | 'error' | 'info';
}

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(db.isAuthenticated());
  const [currentView, setCurrentView] = useState<ViewType>('landing');
  const [isPending, startTransition] = useTransition();
  const [regInitialMode, setRegInitialMode] = useState<'login' | 'register'>('register');
  const [selectedCallId, setSelectedCallId] = useState<string | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [calls, setCalls] = useState<FullCallData[]>([]);
  const [notification, setNotification] = useState<Notification | null>(null);

  const refreshCalls = () => {
    const callRecords = db.getCalls();
    const fullCalls = callRecords.map(c => db.getFullCall(c.call_id)!);
    setCalls(fullCalls);
  };

  useEffect(() => {
    if (isAuthenticated) {
      refreshCalls();
      startTransition(() => {
        if (db.getCalls().length === 0) {
          setCurrentView('onboarding');
        } else {
          setCurrentView('dashboard');
        }
      });
    } else {
      startTransition(() => {
        setCurrentView('landing');
      });
    }
  }, [isAuthenticated]);

  const handleViewCall = (id: string) => {
    setSelectedCallId(id);
    startTransition(() => {
      setCurrentView('detail');
    });
  };

  const handleUploadSuccess = () => {
    refreshCalls();
    setIsUploadModalOpen(false);
    startTransition(() => {
      setCurrentView('calls');
    });
    setNotification({
      message: 'Звонок успешно проанализирован! Результаты добавлены в историю.',
      type: 'success'
    });
  };

  const handleLogout = () => {
    db.logout();
    setIsAuthenticated(false);
    startTransition(() => {
      setCurrentView('landing');
    });
  };

  const openAuth = (mode: 'login' | 'register') => {
    setRegInitialMode(mode);
    startTransition(() => {
      setCurrentView('registration');
    });
  };

  const setView = (v: ViewType) => {
    startTransition(() => {
      if (v !== 'detail') setSelectedCallId(null);
      setCurrentView(v);
    });
  };

  // Logic for unauthenticated users
  if (!isAuthenticated) {
    if (currentView === 'registration') {
      return (
        <Suspense fallback={<div className="h-screen w-screen bg-slate-900 flex items-center justify-center text-white">Загрузка...</div>}>
          <RegistrationView initialMode={regInitialMode} onSuccess={() => setIsAuthenticated(true)} />
        </Suspense>
      );
    }
    return (
      <Suspense fallback={<div className="h-screen w-screen bg-white flex items-center justify-center">Загрузка...</div>}>
        <LandingPageView onGetStarted={() => openAuth('register')} onLogin={() => openAuth('login')} />
      </Suspense>
    );
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        setView={setView} 
        onLogout={handleLogout}
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header onOpenUpload={() => setIsUploadModalOpen(true)} />
        
        <main className={`flex-1 overflow-y-auto p-4 md:p-8 transition-opacity duration-300 ${isPending ? 'opacity-50' : 'opacity-100'}`}>
          <Suspense fallback={
            <div className="flex flex-col items-center justify-center h-full space-y-4">
              <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-500 font-medium">Загрузка аналитики...</p>
            </div>
          }>
            {currentView === 'onboarding' && (
              <OnboardingView onStart={() => setView('dashboard')} />
            )}
            {currentView === 'dashboard' && (
              <DashboardView calls={calls} onViewCall={handleViewCall} />
            )}
            {currentView === 'calls' && (
              <CallListView calls={calls} onViewCall={handleViewCall} />
            )}
            {currentView === 'detail' && selectedCallId && (
              <CallDetailView callId={selectedCallId} onBack={() => setView('calls')} />
            )}
            {currentView === 'team' && (
              <TeamAnalysisView calls={calls} />
            )}
            {currentView === 'settings' && (
              <SettingsView />
            )}
          </Suspense>
        </main>
      </div>

      {isUploadModalOpen && (
        <UploadModal 
          onClose={() => setIsUploadModalOpen(false)} 
          onSuccess={handleUploadSuccess} 
        />
      )}

      {notification && (
        <Toast 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}
    </div>
  );
};

export default App;
