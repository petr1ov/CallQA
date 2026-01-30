
export type Sentiment = 'positive' | 'neutral' | 'negative';
export type RiskLevel = 'low' | 'medium' | 'high';
export type Priority = 'low' | 'medium' | 'high';

export interface CallRecord {
  id: string;
  call_id: string;
  crm_system: string;
  manager_id: string;
  manager_name: string;
  client_id: string;
  client_name: string;
  duration: number; // in seconds
  deal_stage: string;
  created_at: string;
  city?: string;
  coordinates?: [number, number]; // [longitude, latitude]
}

export interface CallTranscript {
  call_id: string;
  transcript_text: string;
  language: string;
}

export interface CallAnalysis {
  call_id: string;
  quality_score: number; // 0-100
  sentiment: Sentiment;
  risk_level: RiskLevel;
  summary: string;
}

export interface ManagerFeedback {
  call_id: string;
  manager_id: string;
  issues: string[];
  recommendations: string[];
  priority: Priority;
}

export interface FullCallData extends CallRecord {
  transcript?: CallTranscript;
  analysis?: CallAnalysis;
  feedback?: ManagerFeedback;
}

export type SubscriptionTier = 'Старт' | 'Про' | 'Бизнес' | 'Корпоративный';

export interface Organization {
  name: string;
  industry: string;
  size: string;
  contactName: string;
  email: string;
  plan: SubscriptionTier;
  registeredAt: string;
}
