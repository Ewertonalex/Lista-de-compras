import type { AppState, ShoppingItem } from './types';
import { saveState, loadState } from './storage';

let state: AppState = {
  budget: 0,
  items: [],
};

let listeners: Array<(state: AppState) => void> = [];

/**
 * Inicializa o estado carregando do storage
 */
export async function initState(): Promise<AppState> {
  const savedState = await loadState();
  
  if (savedState) {
    state = savedState;
  }
  
  return state;
}

/**
 * Retorna o estado atual
 */
export function getState(): AppState {
  return { ...state, items: [...state.items] };
}

/**
 * Atualiza o estado e notifica listeners
 */
async function updateState(newState: Partial<AppState>): Promise<void> {
  state = { ...state, ...newState };
  await saveState(state);
  notifyListeners();
}

/**
 * Registra um listener para mudanças de estado
 */
export function subscribe(listener: (state: AppState) => void): () => void {
  listeners.push(listener);
  
  // Retorna função para remover listener
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

/**
 * Notifica todos os listeners
 */
function notifyListeners(): void {
  const currentState = getState();
  listeners.forEach((listener) => listener(currentState));
}

/**
 * Define o orçamento
 */
export async function setBudget(budget: number): Promise<void> {
  await updateState({ budget });
}

/**
 * Adiciona um novo item
 */
export async function addItem(
  name: string,
  quantity: number,
  unitPrice: number
): Promise<void> {
  const newItem: ShoppingItem = {
    id: crypto.randomUUID(),
    name,
    quantity,
    unitPrice,
    purchased: false,
    createdAt: Date.now(),
  };
  
  const items = [...state.items, newItem];
  await updateState({ items });
}

/**
 * Atualiza um item existente
 */
export async function updateItem(
  id: string,
  updates: Partial<Omit<ShoppingItem, 'id' | 'createdAt'>>
): Promise<void> {
  const items = state.items.map((item) =>
    item.id === id ? { ...item, ...updates } : item
  );
  await updateState({ items });
}

/**
 * Remove um item
 */
export async function removeItem(id: string): Promise<void> {
  const items = state.items.filter((item) => item.id !== id);
  await updateState({ items });
}

/**
 * Marca/desmarca um item como comprado
 */
export async function togglePurchased(id: string): Promise<void> {
  const item = state.items.find((i) => i.id === id);
  if (!item) return;
  
  await updateItem(id, { purchased: !item.purchased });
}

/**
 * Limpa todos os itens
 */
export async function clearItems(): Promise<void> {
  await updateState({ items: [] });
}
