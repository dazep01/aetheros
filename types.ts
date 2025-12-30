export type Language = 'en' | 'id';
export type Theme = 'light' | 'dark';
export type ViewState = 'dashboard' | 'roster' | 'settings' | 'mission-detail';
export type MissionStatus = 'progress' | 'pending' | 'hold' | 'done';

export interface Agent {
  id: string;
  name: string;
  role: string;
  icon: string; // Lucide icon name
  desc: string;
  expertise: string[];
  systemPrompt: (mission: Mission, context?: string) => string;
}

export interface WorkflowStep {
  id: string;
  agentId: string;
  phase: string;
  status: 'pending' | 'active' | 'done';
}

export interface Blueprint {
  goals: string[];
  features: string[];
  stack: string[];
  notes: string;
}

export interface Mission {
  id: string;
  title: string;
  objective: string; // The "Brief"
  status: MissionStatus;
  created: number;
  workflow: WorkflowStep[];
  blueprint?: Blueprint;
}

export interface Stats {
  total: number;
  done: number;
  rate: number;
}