
import { GoogleGenAI, Type } from "@google/genai";
import { Sentiment, RiskLevel, Priority } from "../types";

// Always initialize with named parameter and direct process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface AnalysisResponse {
  transcript_text: string;
  quality_score: number;
  sentiment: Sentiment;
  risk_level: RiskLevel;
  summary: string;
  main_mistakes: string[];
  recommendations: string[];
  priority: Priority;
}

/**
 * Анализирует звонок на основе аудио или текста.
 * Использует Gemini 3 Pro для сложного логического анализа разговоров.
 */
export const analyzeCall = async (audioBase64?: string, textTranscript?: string): Promise<AnalysisResponse> => {
  // Use gemini-3-pro-preview for complex reasoning tasks like Sales Quality Assurance
  const model = 'gemini-3-pro-preview';
  
  const systemInstruction = `
    Ты — эксперт мирового уровня по контролю качества продаж (Sales QA). 
    Проанализируй предоставленный звонок по следующим критериям:
    1. Выявление потребностей (Задавал ли менеджер вопросы?).
    2. Работа с возражениями.
    3. Презентация ценности продукта.
    4. Договоренность о следующем шаге / закрытие сделки.
    
    Выдай структурированный JSON ответ НА РУССКОМ ЯЗЫКЕ.
    Рекомендации должны быть короткими, конкретными и применимыми (например, 'Задать 3 открытых вопроса' вместо 'Улучшить коммуникацию').
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      transcript_text: { type: Type.STRING, description: "Полный текст транскрибации звонка (если было аудио)" },
      quality_score: { type: Type.NUMBER, description: "Балл качества от 0 до 100" },
      sentiment: { type: Type.STRING, enum: ["positive", "neutral", "negative"], description: "Тональность: positive, neutral, negative" },
      risk_level: { type: Type.STRING, enum: ["low", "medium", "high"], description: "Уровень риска: low, medium, high" },
      summary: { type: Type.STRING, description: "Краткое резюме звонка" },
      main_mistakes: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Список основных ошибок менеджера" },
      recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Конкретные рекомендации для исправления ситуации" },
      priority: { type: Type.STRING, enum: ["low", "medium", "high"], description: "Приоритет задачи по разбору звонка" }
    },
    required: ["quality_score", "sentiment", "risk_level", "summary", "main_mistakes", "recommendations", "priority"]
  };

  const parts: any[] = [];
  if (audioBase64) {
    parts.push({
      inlineData: {
        mimeType: 'audio/wav',
        data: audioBase64
      }
    });
    parts.push({ text: "Транскрибируй этот звонок и проведи полный анализ качества продаж." });
  } else if (textTranscript) {
    parts.push({ text: `Проанализируй этот текст звонка: ${textTranscript}` });
  } else {
    throw new Error("Не предоставлено аудио или текст для анализа");
  }

  const response = await ai.models.generateContent({
    model,
    contents: { parts },
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema
    }
  });

  // Directly access .text property as per @google/genai guidelines
  const text = response.text;
  if (!text) throw new Error("Не удалось получить ответ от Gemini");
  
  return JSON.parse(text.trim());
};
