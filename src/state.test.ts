import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  initState,
  getState,
  subscribe,
  setBudget,
  addItem,
  updateItem,
  removeItem,
  togglePurchased,
  clearItems,
} from './state';
import * as storage from './storage';

// Mock do storage
vi.mock('./storage', () => ({
  saveState: vi.fn(),
  loadState: vi.fn(),
  clearState: vi.fn(),
}));

describe('state', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    // Reset para estado inicial vazio
    vi.mocked(storage.loadState).mockResolvedValue({
      budget: 0,
      items: [],
    });
    await initState();
  });

  describe('initState', () => {
    it('deve inicializar com estado vazio se não houver estado salvo', async () => {
      vi.mocked(storage.loadState).mockResolvedValue(null);

      await initState();
      const state = getState();

      expect(state.budget).toBe(0);
      expect(state.items).toEqual([]);
    });

    it('deve carregar estado salvo se existir', async () => {
      const savedState = {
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

      vi.mocked(storage.loadState).mockResolvedValue(savedState);

      await initState();
      const state = getState();

      expect(state.budget).toBe(500);
      expect(state.items).toHaveLength(1);
      expect(state.items[0].name).toBe('Arroz');
    });
  });

  describe('setBudget', () => {
    it('deve atualizar o orçamento', async () => {
      await initState();
      await setBudget(300);

      const state = getState();
      expect(state.budget).toBe(300);
      expect(storage.saveState).toHaveBeenCalled();
    });

    it('deve aceitar valores decimais', async () => {
      await initState();
      await setBudget(123.45);

      const state = getState();
      expect(state.budget).toBe(123.45);
    });
  });

  describe('addItem', () => {
    it('deve adicionar um novo item', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);

      const state = getState();
      expect(state.items).toHaveLength(1);
      expect(state.items[0].name).toBe('Arroz');
      expect(state.items[0].quantity).toBe(2);
      expect(state.items[0].unitPrice).toBe(25.5);
      expect(state.items[0].purchased).toBe(false);
      expect(state.items[0].id).toBeTruthy();
      expect(state.items[0].createdAt).toBeTruthy();
    });

    it('deve adicionar múltiplos itens', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);
      await addItem('Feijão', 3, 8.9);

      const state = getState();
      expect(state.items).toHaveLength(2);
      expect(state.items[0].name).toBe('Arroz');
      expect(state.items[1].name).toBe('Feijão');
    });

    it('deve gerar IDs únicos', async () => {
      await initState();
      await addItem('Item1', 1, 10);
      await addItem('Item2', 1, 10);

      const state = getState();
      expect(state.items[0].id).not.toBe(state.items[1].id);
    });
  });

  describe('updateItem', () => {
    it('deve atualizar um item existente', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);

      const state1 = getState();
      const itemId = state1.items[0].id;

      await updateItem(itemId, { name: 'Arroz 5kg', quantity: 3 });

      const state2 = getState();
      expect(state2.items[0].name).toBe('Arroz 5kg');
      expect(state2.items[0].quantity).toBe(3);
      expect(state2.items[0].unitPrice).toBe(25.5); // Não mudou
    });

    it('deve manter outras propriedades intactas', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);

      const state1 = getState();
      const itemId = state1.items[0].id;
      const createdAt = state1.items[0].createdAt;

      await updateItem(itemId, { unitPrice: 30 });

      const state2 = getState();
      expect(state2.items[0].id).toBe(itemId);
      expect(state2.items[0].createdAt).toBe(createdAt);
      expect(state2.items[0].name).toBe('Arroz');
    });

    it('não deve fazer nada se o item não existir', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);

      await updateItem('id-invalido', { name: 'Teste' });

      const state = getState();
      expect(state.items[0].name).toBe('Arroz'); // Não mudou
    });
  });

  describe('removeItem', () => {
    it('deve remover um item', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);
      await addItem('Feijão', 3, 8.9);

      const state1 = getState();
      const itemId = state1.items[0].id;

      await removeItem(itemId);

      const state2 = getState();
      expect(state2.items).toHaveLength(1);
      expect(state2.items[0].name).toBe('Feijão');
    });

    it('deve permitir remover todos os itens', async () => {
      await initState();
      await addItem('Item1', 1, 10);
      await addItem('Item2', 1, 10);

      const state1 = getState();
      await removeItem(state1.items[0].id);
      await removeItem(state1.items[1].id);

      const state2 = getState();
      expect(state2.items).toHaveLength(0);
    });
  });

  describe('togglePurchased', () => {
    it('deve marcar item como comprado', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);

      const state1 = getState();
      const itemId = state1.items[0].id;
      expect(state1.items[0].purchased).toBe(false);

      await togglePurchased(itemId);

      const state2 = getState();
      expect(state2.items[0].purchased).toBe(true);
    });

    it('deve desmarcar item como comprado', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);

      const state1 = getState();
      const itemId = state1.items[0].id;

      await togglePurchased(itemId); // Marca
      await togglePurchased(itemId); // Desmarca

      const state2 = getState();
      expect(state2.items[0].purchased).toBe(false);
    });

    it('não deve fazer nada se o item não existir', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);

      await togglePurchased('id-invalido');

      const state = getState();
      expect(state.items[0].purchased).toBe(false);
    });
  });

  describe('clearItems', () => {
    it('deve remover todos os itens', async () => {
      await initState();
      await addItem('Item1', 1, 10);
      await addItem('Item2', 2, 20);
      await addItem('Item3', 3, 30);

      await clearItems();

      const state = getState();
      expect(state.items).toHaveLength(0);
      expect(state.items).toEqual([]);
    });

    it('deve manter o orçamento ao limpar itens', async () => {
      await initState();
      await setBudget(500);
      await addItem('Item', 1, 10);

      await clearItems();

      const state = getState();
      expect(state.budget).toBe(500);
      expect(state.items).toHaveLength(0);
    });
  });

  describe('subscribe', () => {
    it('deve notificar listeners em mudanças de estado', async () => {
      await initState();

      const listener = vi.fn();
      subscribe(listener);

      await setBudget(100);

      expect(listener).toHaveBeenCalled();
      expect(listener).toHaveBeenCalledWith(
        expect.objectContaining({ budget: 100 })
      );
    });

    it('deve permitir múltiplos listeners', async () => {
      await initState();

      const listener1 = vi.fn();
      const listener2 = vi.fn();

      subscribe(listener1);
      subscribe(listener2);

      await addItem('Arroz', 1, 10);

      expect(listener1).toHaveBeenCalled();
      expect(listener2).toHaveBeenCalled();
    });

    it('deve permitir remover listener', async () => {
      await initState();

      const listener = vi.fn();
      const unsubscribe = subscribe(listener);

      await setBudget(100);
      expect(listener).toHaveBeenCalledTimes(1);

      unsubscribe();

      await setBudget(200);
      expect(listener).toHaveBeenCalledTimes(1); // Não chamou novamente
    });
  });

  describe('getState', () => {
    it('deve retornar uma cópia do estado', async () => {
      await initState();
      await addItem('Arroz', 2, 25.5);

      const state1 = getState();
      const state2 = getState();

      // Deve ser uma nova referência (cópia)
      expect(state1).not.toBe(state2);
      expect(state1.items).not.toBe(state2.items);

      // Mas com os mesmos valores
      expect(state1).toEqual(state2);
    });
  });

  describe('cenário completo de uso', () => {
    it('deve simular um fluxo completo de compras', async () => {
      // Inicializar
      await initState();

      // Definir orçamento
      await setBudget(200);

      // Adicionar itens
      await addItem('Arroz', 2, 25.5);
      await addItem('Feijão', 3, 8.9);
      await addItem('Macarrão', 5, 3.5);

      let state = getState();
      expect(state.items).toHaveLength(3);

      // Marcar alguns como comprados
      await togglePurchased(state.items[0].id);
      await togglePurchased(state.items[1].id);

      state = getState();
      expect(state.items[0].purchased).toBe(true);
      expect(state.items[1].purchased).toBe(true);
      expect(state.items[2].purchased).toBe(false);

      // Editar um item
      await updateItem(state.items[2].id, { quantity: 10 });

      state = getState();
      expect(state.items[2].quantity).toBe(10);

      // Remover um item
      await removeItem(state.items[1].id);

      state = getState();
      expect(state.items).toHaveLength(2);

      // Verificar que storage foi chamado várias vezes
      expect(storage.saveState).toHaveBeenCalled();
    });
  });
});
