import { describe, it, expect } from 'vitest';
import {
  calculateItemTotal,
  calculateTotalEstimated,
  calculateTotalSpent,
  calculateBudgetStatus,
  formatCurrency,
  parseCurrency,
  formatCurrencyInput,
  ALERT_THRESHOLDS,
} from './calculations';
import type { ShoppingItem } from './types';

describe('calculations', () => {
  describe('calculateItemTotal', () => {
    it('deve calcular o total de um item corretamente', () => {
      expect(calculateItemTotal(2, 10.5)).toBe(21);
      expect(calculateItemTotal(1, 5)).toBe(5);
      expect(calculateItemTotal(3, 7.33)).toBeCloseTo(21.99, 2);
    });

    it('deve retornar 0 para quantidade ou preço zero', () => {
      expect(calculateItemTotal(0, 10)).toBe(0);
      expect(calculateItemTotal(5, 0)).toBe(0);
      expect(calculateItemTotal(0, 0)).toBe(0);
    });

    it('deve lidar com valores decimais', () => {
      expect(calculateItemTotal(2.5, 4.2)).toBeCloseTo(10.5, 2);
    });
  });

  describe('calculateTotalEstimated', () => {
    it('deve calcular o total estimado de todos os itens', () => {
      const items: ShoppingItem[] = [
        { id: '1', name: 'Arroz', quantity: 2, unitPrice: 25.5, purchased: false, createdAt: Date.now() },
        { id: '2', name: 'Feijão', quantity: 3, unitPrice: 8.9, purchased: false, createdAt: Date.now() },
        { id: '3', name: 'Macarrão', quantity: 5, unitPrice: 3.5, purchased: true, createdAt: Date.now() },
      ];

      const total = calculateTotalEstimated(items);
      // (2 * 25.5) + (3 * 8.9) + (5 * 3.5) = 51 + 26.7 + 17.5 = 95.2
      expect(total).toBeCloseTo(95.2, 2);
    });

    it('deve retornar 0 para array vazio', () => {
      expect(calculateTotalEstimated([])).toBe(0);
    });

    it('deve incluir itens comprados no total estimado', () => {
      const items: ShoppingItem[] = [
        { id: '1', name: 'Item', quantity: 1, unitPrice: 10, purchased: true, createdAt: Date.now() },
      ];
      expect(calculateTotalEstimated(items)).toBe(10);
    });
  });

  describe('calculateTotalSpent', () => {
    it('deve calcular apenas o total dos itens comprados', () => {
      const items: ShoppingItem[] = [
        { id: '1', name: 'Arroz', quantity: 2, unitPrice: 25.5, purchased: true, createdAt: Date.now() },
        { id: '2', name: 'Feijão', quantity: 3, unitPrice: 8.9, purchased: false, createdAt: Date.now() },
        { id: '3', name: 'Macarrão', quantity: 5, unitPrice: 3.5, purchased: true, createdAt: Date.now() },
      ];

      const total = calculateTotalSpent(items);
      // (2 * 25.5) + (5 * 3.5) = 51 + 17.5 = 68.5
      expect(total).toBeCloseTo(68.5, 2);
    });

    it('deve retornar 0 se nenhum item foi comprado', () => {
      const items: ShoppingItem[] = [
        { id: '1', name: 'Item', quantity: 1, unitPrice: 10, purchased: false, createdAt: Date.now() },
      ];
      expect(calculateTotalSpent(items)).toBe(0);
    });

    it('deve retornar 0 para array vazio', () => {
      expect(calculateTotalSpent([])).toBe(0);
    });
  });

  describe('calculateBudgetStatus', () => {
    it('deve calcular status OK quando saldo > 20%', () => {
      const items: ShoppingItem[] = [
        { id: '1', name: 'Item', quantity: 1, unitPrice: 50, purchased: true, createdAt: Date.now() },
      ];

      const status = calculateBudgetStatus(100, items);
      
      expect(status.totalEstimated).toBe(50);
      expect(status.totalSpent).toBe(50);
      expect(status.balance).toBe(50); // 50% restante
      expect(status.percentage).toBe(50);
      expect(status.status).toBe('ok');
    });

    it('deve calcular status warning quando saldo entre 1% e 20%', () => {
      const items: ShoppingItem[] = [
        { id: '1', name: 'Item', quantity: 1, unitPrice: 85, purchased: true, createdAt: Date.now() },
      ];

      const status = calculateBudgetStatus(100, items);
      
      expect(status.balance).toBe(15); // 15% restante
      expect(status.status).toBe('warning');
    });

    it('deve calcular status exceeded quando saldo <= 0', () => {
      const items: ShoppingItem[] = [
        { id: '1', name: 'Item', quantity: 1, unitPrice: 105, purchased: true, createdAt: Date.now() },
      ];

      const status = calculateBudgetStatus(100, items);
      
      expect(status.balance).toBe(-5);
      expect(status.status).toBe('exceeded');
    });

    it('deve calcular status exceeded quando saldo <= 1%', () => {
      const items: ShoppingItem[] = [
        { id: '1', name: 'Item', quantity: 1, unitPrice: 99.5, purchased: true, createdAt: Date.now() },
      ];

      const status = calculateBudgetStatus(100, items);
      
      expect(status.balance).toBe(0.5); // 0.5% restante
      expect(status.status).toBe('exceeded');
    });

    it('deve lidar com orçamento zero', () => {
      const items: ShoppingItem[] = [];
      const status = calculateBudgetStatus(0, items);
      
      expect(status.percentage).toBe(0);
    });
  });

  describe('formatCurrency', () => {
    it('deve formatar valores em reais corretamente', () => {
      const result1 = formatCurrency(1234.56);
      const result2 = formatCurrency(10);
      const result3 = formatCurrency(0);
      
      // Verifica que contém R$ e os números corretos
      expect(result1).toContain('1.234');
      expect(result1).toContain(',56');
      expect(result1).toContain('R$');
      
      expect(result2).toContain('10');
      expect(result2).toContain(',00');
      
      expect(result3).toContain('0');
      expect(result3).toContain(',00');
    });

    it('deve arredondar para 2 casas decimais', () => {
      const result1 = formatCurrency(10.999);
      const result2 = formatCurrency(10.123);
      
      expect(result1).toContain('11');
      expect(result2).toContain('10');
    });

    it('deve lidar com valores negativos', () => {
      const result = formatCurrency(-50.25);
      expect(result).toContain('-');
      expect(result).toContain('50');
      expect(result).toContain(',25');
    });
  });

  describe('parseCurrency', () => {
    it('deve parsear formato brasileiro (1.234,56)', () => {
      expect(parseCurrency('1.234,56')).toBe(1234.56);
      expect(parseCurrency('R$ 1.234,56')).toBe(1234.56);
    });

    it('deve parsear formato americano (1234.56)', () => {
      expect(parseCurrency('1234.56')).toBe(1234.56);
    });

    it('deve parsear formato brasileiro sem pontos (1234,56)', () => {
      expect(parseCurrency('1234,56')).toBe(1234.56);
    });

    it('deve retornar 0 para string vazia', () => {
      expect(parseCurrency('')).toBe(0);
    });

    it('deve ignorar espaços e R$', () => {
      expect(parseCurrency('R$ 100,50')).toBe(100.5);
      expect(parseCurrency('  100,50  ')).toBe(100.5);
    });

    it('deve retornar 0 para valores inválidos', () => {
      expect(parseCurrency('abc')).toBe(0);
      expect(parseCurrency('--')).toBe(0);
    });
  });

  describe('formatCurrencyInput', () => {
    it('deve formatar valores para input', () => {
      expect(formatCurrencyInput('1234.56')).toBe('1.234,56');
      expect(formatCurrencyInput('10')).toBe('10,00');
    });

    it('deve retornar string vazia para valor zero', () => {
      expect(formatCurrencyInput('0')).toBe('');
    });

    it('deve lidar com formato brasileiro', () => {
      expect(formatCurrencyInput('1234,56')).toBe('1.234,56');
    });
  });

  describe('ALERT_THRESHOLDS', () => {
    it('deve ter thresholds configurados corretamente', () => {
      expect(ALERT_THRESHOLDS.ok).toBe(20);
      expect(ALERT_THRESHOLDS.warning).toBe(1);
    });
  });
});
