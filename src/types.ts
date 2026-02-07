export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  purchased: boolean;
  createdAt: number;
}

export interface AppState {
  budget: number;
  items: ShoppingItem[];
}

export interface BudgetStatus {
  totalEstimated: number;
  totalSpent: number;
  balance: number;
  status: 'ok' | 'warning' | 'exceeded';
  percentage: number;
}

export interface AlertThresholds {
  warning: number; // % do orçamento
  ok: number; // % do orçamento
}
