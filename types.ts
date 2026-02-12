
export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface Feature {
  title: string;
  description: string;
}

export interface AnalysisIssue {
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  description: string;
}
