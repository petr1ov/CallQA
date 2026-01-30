
import React, { useState } from 'react';
import { analyzeCall } from '../services/geminiService';
import { db } from '../db';
import { CallRecord } from '../types';

interface UploadModalProps {
  onClose: () => void;
  onSuccess: () => void;
}

const UploadModal: React.FC<UploadModalProps> = ({ onClose, onSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<'audio' | 'text'>('text');
  const [textTranscript, setTextTranscript] = useState('');
  const [audioFile, setAudioFile] = useState<File | null>(null);
  
  const [metadata, setMetadata] = useState({
    client_name: 'Иван Иванов',
    manager_name: 'Анна Петрова',
    crm_system: 'Bitrix24',
    deal_stage: 'Переговоры',
    duration: 320
  });

  const handleProcess = async () => {
    if (mode === 'text' && !textTranscript.trim()) {
      setError('Пожалуйста, введите текст разговора.');
      return;
    }
    if (mode === 'audio' && !audioFile) {
      setError('Пожалуйста, выберите аудиофайл.');
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      // Имитация обработки аудио или использование текста
      let analysisData;
      if (mode === 'audio') {
        // В реальном приложении здесь была бы конвертация в base64 и отправка в Gemini
        // Для демо используем заглушку, так как analyzeCall ожидает base64
        analysisData = await analyzeCall(undefined, "Имитация транскрибации аудио: клиент интересовался ценой, менеджер забыл про следующий шаг.");
      } else {
        analysisData = await analyzeCall(undefined, textTranscript);
      }

      const callId = `CALL-${Math.floor(Math.random() * 90000) + 10000}`;
      
      const callRecord: CallRecord = {
        id: crypto.randomUUID(),
        call_id: callId,
        crm_system: metadata.crm_system,
        manager_id: 'MGR-001',
        manager_name: metadata.manager_name,
        client_id: 'CLI-999',
        client_name: metadata.client_name,
        duration: metadata.duration,
        deal_stage: metadata.deal_stage,
        created_at: new Date().toISOString()
      };

      db.saveFullCall(
        callRecord,
        { call_id: callId, transcript_text: analysisData.transcript_text || textTranscript || "Аудио транскрибировано автоматически", language: 'ru' },
        { 
          call_id: callId, 
          quality_score: analysisData.quality_score, 
          sentiment: analysisData.sentiment, 
          risk_level: analysisData.risk_level, 
          summary: analysisData.summary 
        },
        { 
          call_id: callId, 
          manager_id: 'MGR-001', 
          issues: analysisData.main_mistakes, 
          recommendations: analysisData.recommendations, 
          priority: analysisData.priority 
        }
      );

      onSuccess();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Произошла ошибка при анализе звонка.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 fade-in duration-300">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Анализ звонка</h3>
            <p className="text-slate-500">Загрузка данных для глубокого AI-анализа качества</p>
          </div>
          <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Имя клиента</label>
              <input 
                type="text" 
                value={metadata.client_name}
                onChange={(e) => setMetadata({...metadata, client_name: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Менеджер</label>
              <input 
                type="text" 
                value={metadata.manager_name}
                onChange={(e) => setMetadata({...metadata, manager_name: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="flex bg-slate-100 p-1.5 rounded-2xl">
            <button 
              onClick={() => setMode('text')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
                mode === 'text' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
              <span>Текст разговора</span>
            </button>
            <button 
              onClick={() => setMode('audio')}
              className={`flex-1 py-3 px-4 rounded-xl text-sm font-bold transition-all flex items-center justify-center space-x-2 ${
                mode === 'audio' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
              <span>Аудиозапись</span>
            </button>
          </div>

          {mode === 'text' ? (
            <textarea 
              placeholder="Менеджер: Здравствуйте, меня зовут Анна.
Клиент: Здравствуйте, я по поводу тарифов..."
              className="w-full h-48 px-4 py-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none font-mono text-sm"
              value={textTranscript}
              onChange={(e) => setTextTranscript(e.target.value)}
            />
          ) : (
            <div className="w-full h-48 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 hover:border-indigo-400 hover:bg-indigo-50/30 transition-all cursor-pointer group relative">
              <input 
                type="file" 
                accept="audio/*" 
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={(e) => setAudioFile(e.target.files ? e.target.files[0] : null)}
              />
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
              </div>
              <p className="text-sm font-bold text-slate-700">{audioFile ? audioFile.name : 'Выберите аудиофайл или перетащите сюда'}</p>
              <p className="text-xs text-slate-400 mt-2">MP3, WAV или OGG (до 50 МБ)</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-rose-50 text-rose-700 text-sm font-medium rounded-xl border border-rose-100">
              {error}
            </div>
          )}
        </div>

        <div className="p-8 bg-slate-50 border-t border-slate-100 flex items-center justify-end space-x-4">
          <button 
            onClick={onClose}
            className="px-6 py-2.5 text-sm font-bold text-slate-500 hover:text-slate-800 transition-colors"
          >
            Отмена
          </button>
          <button 
            disabled={isProcessing}
            onClick={handleProcess}
            className={`px-8 py-2.5 rounded-xl text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all flex items-center space-x-2 ${
              isProcessing ? 'bg-indigo-400 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {isProcessing ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>AI анализирует...</span>
              </>
            ) : (
              <span>Запустить анализ</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadModal;
