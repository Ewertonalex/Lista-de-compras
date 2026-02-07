import type { AppState } from './types';
import { Preferences } from '@capacitor/preferences';

const STORAGE_KEY = 'feira-certa-state';
const IS_CAPACITOR = !!(window as any).Capacitor;

/**
 * Salva o estado no storage
 */
export async function saveState(state: AppState): Promise<void> {
  const json = JSON.stringify(state);
  
  if (IS_CAPACITOR) {
    await Preferences.set({
      key: STORAGE_KEY,
      value: json,
    });
  } else {
    localStorage.setItem(STORAGE_KEY, json);
  }
}

/**
 * Carrega o estado do storage
 */
export async function loadState(): Promise<AppState | null> {
  try {
    let json: string | null = null;
    
    if (IS_CAPACITOR) {
      const result = await Preferences.get({ key: STORAGE_KEY });
      json = result.value;
    } else {
      json = localStorage.getItem(STORAGE_KEY);
    }
    
    if (!json) return null;
    
    const state = JSON.parse(json) as AppState;
    return state;
  } catch (error) {
    console.error('Erro ao carregar estado:', error);
    return null;
  }
}

/**
 * Limpa o storage
 */
export async function clearState(): Promise<void> {
  if (IS_CAPACITOR) {
    await Preferences.remove({ key: STORAGE_KEY });
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}
