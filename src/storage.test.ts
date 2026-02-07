import { describe, it, expect, beforeEach, vi } from 'vitest';
import { saveState, loadState, clearState } from './storage';
import type { AppState } from './types';

// Mock do Capacitor
vi.mock('@capacitor/preferences', () => ({
  Preferences: {
    set: vi.fn(),
    get: vi.fn(),
    remove: vi.fn(),
  },
}));

// Mock localStorage
const localStorageMock = {
  data: {} as Record<string, string>,
  getItem(key: string) {
    return this.data[key] || null;
  },
  setItem(key: string, value: string) {
    this.data[key] = value;
  },
  removeItem(key: string) {
    delete this.data[key];
  },
  clear() {
    this.data = {};
  },
};

global.localStorage = localStorageMock as any;

describe('storage', () => {
  beforeEach(() => {
    // Limpar localStorage antes de cada teste
    localStorageMock.clear();
    vi.clearAllMocks();
  });

  describe('saveState', () => {
    it('deve salvar estado no localStorage', async () => {
      const state: AppState = {
        budget: 500,
        items: [
          {
            id: '1',
            name: 'Arroz',
            quantity: 2,
            unitPrice: 25.5,
            purchased: false,
            createdAt: Date.now(),
          },
        ],
      };

      await saveState(state);

      const saved = localStorage.getItem('feira-certa-state');
      expect(saved).toBeTruthy();
      
      const parsed = JSON.parse(saved!);
      expect(parsed.budget).toBe(500);
      expect(parsed.items).toHaveLength(1);
      expect(parsed.items[0].name).toBe('Arroz');
    });

    it('deve serializar corretamente números decimais', async () => {
      const state: AppState = {
        budget: 123.45,
        items: [],
      };

      await saveState(state);

      const saved = localStorage.getItem('feira-certa-state');
      const parsed = JSON.parse(saved!);
      expect(parsed.budget).toBe(123.45);
    });
  });

  describe('loadState', () => {
    it('deve carregar estado do localStorage', async () => {
      const state: AppState = {
        budget: 300,
        items: [
          {
            id: '1',
            name: 'Feijão',
            quantity: 3,
            unitPrice: 8.9,
            purchased: true,
            createdAt: 1234567890,
          },
        ],
      };

      localStorage.setItem('feira-certa-state', JSON.stringify(state));

      const loaded = await loadState();

      expect(loaded).toBeTruthy();
      expect(loaded!.budget).toBe(300);
      expect(loaded!.items).toHaveLength(1);
      expect(loaded!.items[0].name).toBe('Feijão');
      expect(loaded!.items[0].purchased).toBe(true);
    });

    it('deve retornar null se não houver estado salvo', async () => {
      const loaded = await loadState();
      expect(loaded).toBeNull();
    });

    it('deve retornar null em caso de JSON inválido', async () => {
      localStorage.setItem('feira-certa-state', 'invalid json {{{');

      const loaded = await loadState();
      expect(loaded).toBeNull();
    });
  });

  describe('clearState', () => {
    it('deve limpar o estado do localStorage', async () => {
      const state: AppState = {
        budget: 100,
        items: [],
      };

      localStorage.setItem('feira-certa-state', JSON.stringify(state));
      expect(localStorage.getItem('feira-certa-state')).toBeTruthy();

      await clearState();

      expect(localStorage.getItem('feira-certa-state')).toBeNull();
    });

    it('deve funcionar mesmo sem estado salvo', async () => {
      await expect(clearState()).resolves.not.toThrow();
    });
  });

  describe('persistência de múltiplos itens', () => {
    it('deve salvar e carregar múltiplos itens corretamente', async () => {
      const state: AppState = {
        budget: 1000,
        items: [
          {
            id: '1',
            name: 'Arroz',
            quantity: 2,
            unitPrice: 25.5,
            purchased: false,
            createdAt: 1000,
          },
          {
            id: '2',
            name: 'Feijão',
            quantity: 3,
            unitPrice: 8.9,
            purchased: true,
            createdAt: 2000,
          },
          {
            id: '3',
            name: 'Macarrão',
            quantity: 5,
            unitPrice: 3.5,
            purchased: false,
            createdAt: 3000,
          },
        ],
      };

      await saveState(state);
      const loaded = await loadState();

      expect(loaded).toBeTruthy();
      expect(loaded!.items).toHaveLength(3);
      expect(loaded!.items[0].name).toBe('Arroz');
      expect(loaded!.items[1].name).toBe('Feijão');
      expect(loaded!.items[2].name).toBe('Macarrão');
    });
  });
});
