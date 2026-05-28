// Local storage utilities for assessment history

export interface AssessmentResult {
  id: string;
  date: string;
  score: number;
  answers: Record<number, string>;
  severity: string;
}

const STORAGE_KEY = 'mindcare_assessments';

export const saveAssessment = (score: number, answers: Record<number, string>): AssessmentResult => {
  const result: AssessmentResult = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    score,
    answers,
    severity: getSeverityLevel(score)
  };

  const existingResults = getAssessmentHistory();
  const updatedResults = [result, ...existingResults];
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedResults));
  
  return result;
};

export const getAssessmentHistory = (): AssessmentResult[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

export const getLatestAssessment = (): AssessmentResult | null => {
  const history = getAssessmentHistory();
  return history.length > 0 ? history[0] : null;
};

export const deleteAssessment = (id: string): void => {
  const history = getAssessmentHistory();
  const filtered = history.filter(a => a.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

const getSeverityLevel = (score: number): string => {
  if (score <= 4) return "Бага";
  if (score <= 9) return "Бага зэрэг";
  if (score <= 14) return "Дунд зэрэг";
  if (score <= 19) return "Дунд-Ноцтой";
  return "Ноцтой";
};
