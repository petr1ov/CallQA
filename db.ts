
import { FullCallData, CallRecord, CallTranscript, CallAnalysis, ManagerFeedback, Organization, SubscriptionTier } from './types';

const STORAGE_KEYS = {
  CALLS: 'qa_calls',
  TRANSCRIPTS: 'qa_transcripts',
  ANALYSIS: 'qa_analysis',
  FEEDBACK: 'qa_feedback',
  ORG: 'qa_org',
  AUTH: 'qa_auth_token'
};

const get = <T,>(key: string): T[] => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const set = <T,>(key: string, data: T[]) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const db = {
  getCalls: () => get<CallRecord>(STORAGE_KEYS.CALLS),
  getTranscripts: () => get<CallTranscript>(STORAGE_KEYS.TRANSCRIPTS),
  getAnalysis: () => get<CallAnalysis>(STORAGE_KEYS.ANALYSIS),
  getFeedback: () => get<ManagerFeedback>(STORAGE_KEYS.FEEDBACK),

  saveFullCall: (call: CallRecord, transcript: CallTranscript, analysis: CallAnalysis, feedback: ManagerFeedback) => {
    const calls = get<CallRecord>(STORAGE_KEYS.CALLS);
    const transcripts = get<CallTranscript>(STORAGE_KEYS.TRANSCRIPTS);
    const analyses = get<CallAnalysis>(STORAGE_KEYS.ANALYSIS);
    const feedbacks = get<ManagerFeedback>(STORAGE_KEYS.FEEDBACK);

    set(STORAGE_KEYS.CALLS, [call, ...calls]);
    set(STORAGE_KEYS.TRANSCRIPTS, [transcript, ...transcripts]);
    set(STORAGE_KEYS.ANALYSIS, [analysis, ...analyses]);
    set(STORAGE_KEYS.FEEDBACK, [feedback, ...feedbacks]);
  },

  getFullCall: (callId: string): FullCallData | null => {
    const call = get<CallRecord>(STORAGE_KEYS.CALLS).find(c => c.call_id === callId);
    if (!call) return null;

    return {
      ...call,
      transcript: get<CallTranscript>(STORAGE_KEYS.TRANSCRIPTS).find(t => t.call_id === callId),
      analysis: get<CallAnalysis>(STORAGE_KEYS.ANALYSIS).find(a => a.call_id === callId),
      feedback: get<ManagerFeedback>(STORAGE_KEYS.FEEDBACK).find(f => f.call_id === callId)
    };
  },

  registerOrg: (org: Organization) => {
    localStorage.setItem(STORAGE_KEYS.ORG, JSON.stringify(org));
    localStorage.setItem(STORAGE_KEYS.AUTH, 'simulated-token');
  },

  getOrg: (): Organization | null => {
    const data = localStorage.getItem(STORAGE_KEYS.ORG);
    return data ? JSON.parse(data) : null;
  },

  updatePlan: (tier: SubscriptionTier) => {
    const org = db.getOrg();
    if (org) {
      org.plan = tier;
      localStorage.setItem(STORAGE_KEYS.ORG, JSON.stringify(org));
    }
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH);
  },

  isAuthenticated: () => {
    return !!localStorage.getItem(STORAGE_KEYS.AUTH);
  },

  clear: () => {
    Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
  }
};
