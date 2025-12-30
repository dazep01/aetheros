import { Mission, Blueprint } from './types';

export const generateId = () => Math.random().toString(36).substring(2, 9);

export const saveToStorage = (key: string, data: any) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error("Storage save failed", e);
  }
};

export const loadFromStorage = <T>(key: string, fallback: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
};

export const formatBlueprint = (bp: Blueprint): string => {
  return `
### 🏛️ Blueprint
**Goals**: ${bp.goals.join(', ')}
**Features**: ${bp.features.join(', ')}
**Stack**: ${bp.stack.join(', ')}
**Notes**: ${bp.notes}
  `.trim();
};

export const copyToClipboard = async (text: string) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    return false;
  }
};
