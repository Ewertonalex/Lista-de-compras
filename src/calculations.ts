import type { ShoppingItem, BudgetStatus, AlertThresholds } from './types';

// Thresholds configuráveis
export const ALERT_THRESHOLDS: AlertThresholds = {
  ok: 20, // Acima de 20% do orçamento = OK
  warning: 1, // Entre 1% e 20% = Atenção
  // Abaixo de 1% ou negativo = Estourado
};

/**
 * Calcula o total de um item (quantidade x valor unitário)
 */
export function calculateItemTotal(quantity: number, unitPrice: number): number {
  return quantity * unitPrice;
}

/**
 * Calcula o total estimado (soma de todos os itens)
 */
export function calculateTotalEstimated(items: ShoppingItem[]): number {
  return items.reduce((sum, item) => {
    return sum + calculateItemTotal(item.quantity, item.unitPrice);
  }, 0);
}

/**
 * Calcula o total gasto (soma dos itens marcados como comprados)
 */
export function calculateTotalSpent(items: ShoppingItem[]): number {
  return items
    .filter((item) => item.purchased)
    .reduce((sum, item) => {
      return sum + calculateItemTotal(item.quantity, item.unitPrice);
    }, 0);
}

/**
 * Calcula o status do orçamento
 */
export function calculateBudgetStatus(
  budget: number,
  items: ShoppingItem[]
): BudgetStatus {
  const totalEstimated = calculateTotalEstimated(items);
  const totalSpent = calculateTotalSpent(items);
  const balance = budget - totalSpent;
  const percentage = budget > 0 ? (totalSpent / budget) * 100 : 0;

  let status: 'ok' | 'warning' | 'exceeded' = 'ok';
  
  if (balance <= 0) {
    status = 'exceeded';
  } else {
    const balancePercentage = (balance / budget) * 100;
    if (balancePercentage <= ALERT_THRESHOLDS.warning) {
      status = 'exceeded';
    } else if (balancePercentage <= ALERT_THRESHOLDS.ok) {
      status = 'warning';
    } else {
      status = 'ok';
    }
  }

  return {
    totalEstimated,
    totalSpent,
    balance,
    status,
    percentage,
  };
}

/**
 * Formata valor em moeda brasileira
 */
export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/**
 * Parse string de moeda para número
 * Aceita: "1.234,56" ou "1234.56" ou "1234,56"
 */
export function parseCurrency(value: string): number {
  if (!value) return 0;
  
  // Remove espaços e R$
  let cleaned = value.replace(/\s/g, '').replace('R$', '');
  
  // Se tem vírgula e ponto, assume formato brasileiro (1.234,56)
  if (cleaned.includes('.') && cleaned.includes(',')) {
    cleaned = cleaned.replace(/\./g, '').replace(',', '.');
  }
  // Se só tem vírgula, assume que é decimal brasileiro (1234,56)
  else if (cleaned.includes(',')) {
    cleaned = cleaned.replace(',', '.');
  }
  // Se só tem ponto, assume formato americano (1234.56)
  
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Formata input de moeda enquanto usuário digita
 */
export function formatCurrencyInput(value: string): string {
  const num = parseCurrency(value);
  if (num === 0) return '';
  
  return num.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
