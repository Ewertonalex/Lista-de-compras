import './styles.css';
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
import {
  calculateBudgetStatus,
  calculateItemTotal,
  formatCurrency,
  parseCurrency,
  formatCurrencyInput,
} from './calculations';
import type { ShoppingItem } from './types';

// Referências aos elementos do DOM
let budgetInput: HTMLInputElement;
let totalEstimatedEl: HTMLElement;
let totalSpentEl: HTMLElement;
let balanceValueEl: HTMLElement;
let balanceDisplayEl: HTMLElement;
let progressBarEl: HTMLElement;
let progressPercentageEl: HTMLElement;

let itemNameInput: HTMLInputElement;
let itemQuantityInput: HTMLInputElement;
let itemPriceInput: HTMLInputElement;
let decreaseQtyBtn: HTMLElement;
let increaseQtyBtn: HTMLElement;
let addItemBtn: HTMLElement;

let itemsListEl: HTMLElement;
let clearListBtn: HTMLElement;

let editModal: HTMLElement;
let editItemNameInput: HTMLInputElement;
let editItemQuantityInput: HTMLInputElement;
let editItemPriceInput: HTMLInputElement;
let editDecreaseQtyBtn: HTMLElement;
let editIncreaseQtyBtn: HTMLElement;
let closeModalBtn: HTMLElement;
let cancelEditBtn: HTMLElement;
let saveEditBtn: HTMLElement;

let toastEl: HTMLElement;

let currentEditingItemId: string | null = null;

/**
 * Inicializa a aplicação
 */
async function init() {
  // Carrega estado
  await initState();

  // Captura elementos do DOM
  captureElements();

  // Configura event listeners
  setupEventListeners();

  // Renderiza estado inicial
  render();

  // Registra listener para mudanças de estado
  subscribe(render);
}

/**
 * Captura todos os elementos do DOM
 */
function captureElements() {
  budgetInput = document.getElementById('budgetInput') as HTMLInputElement;
  totalEstimatedEl = document.getElementById('totalEstimated')!;
  totalSpentEl = document.getElementById('totalSpent')!;
  balanceValueEl = document.getElementById('balanceValue')!;
  balanceDisplayEl = document.getElementById('balanceDisplay')!;
  progressBarEl = document.getElementById('progressBar')!;
  progressPercentageEl = document.getElementById('progressPercentage')!;

  itemNameInput = document.getElementById('itemName') as HTMLInputElement;
  itemQuantityInput = document.getElementById('itemQuantity') as HTMLInputElement;
  itemPriceInput = document.getElementById('itemPrice') as HTMLInputElement;
  decreaseQtyBtn = document.getElementById('decreaseQty')!;
  increaseQtyBtn = document.getElementById('increaseQty')!;
  addItemBtn = document.getElementById('addItemBtn')!;

  itemsListEl = document.getElementById('itemsList')!;
  clearListBtn = document.getElementById('clearListBtn')!;

  editModal = document.getElementById('editModal')!;
  editItemNameInput = document.getElementById('editItemName') as HTMLInputElement;
  editItemQuantityInput = document.getElementById('editItemQuantity') as HTMLInputElement;
  editItemPriceInput = document.getElementById('editItemPrice') as HTMLInputElement;
  editDecreaseQtyBtn = document.getElementById('editDecreaseQty')!;
  editIncreaseQtyBtn = document.getElementById('editIncreaseQty')!;
  closeModalBtn = document.getElementById('closeModal')!;
  cancelEditBtn = document.getElementById('cancelEditBtn')!;
  saveEditBtn = document.getElementById('saveEditBtn')!;

  toastEl = document.getElementById('toast')!;
}

/**
 * Configura todos os event listeners
 */
function setupEventListeners() {
  // Orçamento
  budgetInput.addEventListener('blur', handleBudgetChange);
  budgetInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      budgetInput.blur();
    }
  });

  // Quantidade - adicionar item
  decreaseQtyBtn.addEventListener('click', () => {
    const current = parseInt(itemQuantityInput.value) || 1;
    if (current > 1) {
      itemQuantityInput.value = String(current - 1);
    }
  });

  increaseQtyBtn.addEventListener('click', () => {
    const current = parseInt(itemQuantityInput.value) || 1;
    itemQuantityInput.value = String(current + 1);
  });

  // Formatar preço ao sair do campo
  itemPriceInput.addEventListener('blur', () => {
    if (itemPriceInput.value) {
      itemPriceInput.value = formatCurrencyInput(itemPriceInput.value);
    }
  });

  // Adicionar item
  addItemBtn.addEventListener('click', handleAddItem);
  itemNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleAddItem();
    }
  });

  // Limpar lista
  clearListBtn.addEventListener('click', handleClearList);

  // Modal - quantidade
  editDecreaseQtyBtn.addEventListener('click', () => {
    const current = parseInt(editItemQuantityInput.value) || 1;
    if (current > 1) {
      editItemQuantityInput.value = String(current - 1);
    }
  });

  editIncreaseQtyBtn.addEventListener('click', () => {
    const current = parseInt(editItemQuantityInput.value) || 1;
    editItemQuantityInput.value = String(current + 1);
  });

  // Formatar preço no modal
  editItemPriceInput.addEventListener('blur', () => {
    if (editItemPriceInput.value) {
      editItemPriceInput.value = formatCurrencyInput(editItemPriceInput.value);
    }
  });

  // Modal - ações
  closeModalBtn.addEventListener('click', closeEditModal);
  cancelEditBtn.addEventListener('click', closeEditModal);
  saveEditBtn.addEventListener('click', handleSaveEdit);

  // Fechar modal ao clicar fora
  editModal.addEventListener('click', (e) => {
    if (e.target === editModal) {
      closeEditModal();
    }
  });
}

/**
 * Atualiza o orçamento
 */
async function handleBudgetChange() {
  const value = parseCurrency(budgetInput.value);
  await setBudget(value);
  budgetInput.value = formatCurrencyInput(budgetInput.value);
}

/**
 * Adiciona um novo item
 */
async function handleAddItem() {
  const name = itemNameInput.value.trim();
  const quantity = parseInt(itemQuantityInput.value) || 1;
  const unitPrice = parseCurrency(itemPriceInput.value);

  if (!name) {
    showToast('Por favor, informe o nome do produto');
    itemNameInput.focus();
    return;
  }

  if (quantity < 1) {
    showToast('Quantidade deve ser no mínimo 1');
    itemQuantityInput.focus();
    return;
  }

  if (unitPrice < 0) {
    showToast('Valor unitário deve ser positivo');
    itemPriceInput.focus();
    return;
  }

  await addItem(name, quantity, unitPrice);

  // Limpar campos
  itemNameInput.value = '';
  itemQuantityInput.value = '1';
  itemPriceInput.value = '';

  // Focar no nome
  itemNameInput.focus();

  showToast('Item adicionado com sucesso!');
}

/**
 * Limpa todos os itens
 */
async function handleClearList() {
  const state = getState();
  if (state.items.length === 0) {
    showToast('A lista já está vazia');
    return;
  }

  if (confirm('Tem certeza que deseja limpar toda a lista?')) {
    await clearItems();
    showToast('Lista limpa com sucesso!');
  }
}

/**
 * Abre modal de edição
 */
function openEditModal(item: ShoppingItem) {
  currentEditingItemId = item.id;

  editItemNameInput.value = item.name;
  editItemQuantityInput.value = String(item.quantity);
  editItemPriceInput.value = formatCurrencyInput(String(item.unitPrice));

  editModal.classList.add('active');
  editItemNameInput.focus();
}

/**
 * Fecha modal de edição
 */
function closeEditModal() {
  currentEditingItemId = null;
  editModal.classList.remove('active');
}

/**
 * Salva edição do item
 */
async function handleSaveEdit() {
  if (!currentEditingItemId) return;

  const name = editItemNameInput.value.trim();
  const quantity = parseInt(editItemQuantityInput.value) || 1;
  const unitPrice = parseCurrency(editItemPriceInput.value);

  if (!name) {
    showToast('Por favor, informe o nome do produto');
    editItemNameInput.focus();
    return;
  }

  if (quantity < 1) {
    showToast('Quantidade deve ser no mínimo 1');
    editItemQuantityInput.focus();
    return;
  }

  if (unitPrice < 0) {
    showToast('Valor unitário deve ser positivo');
    editItemPriceInput.focus();
    return;
  }

  await updateItem(currentEditingItemId, { name, quantity, unitPrice });

  closeEditModal();
  showToast('Item atualizado com sucesso!');
}

/**
 * Remove um item
 */
async function handleRemoveItem(id: string) {
  if (confirm('Tem certeza que deseja remover este item?')) {
    await removeItem(id);
    showToast('Item removido com sucesso!');
  }
}

/**
 * Marca/desmarca item como comprado
 */
async function handleTogglePurchased(id: string) {
  await togglePurchased(id);
}

/**
 * Mostra toast
 */
function showToast(message: string) {
  toastEl.textContent = message;
  toastEl.classList.add('show');

  setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3000);
}

/**
 * Renderiza toda a UI
 */
function render() {
  const state = getState();
  const budgetStatus = calculateBudgetStatus(state.budget, state.items);

  // Atualizar orçamento
  if (document.activeElement !== budgetInput) {
    budgetInput.value = state.budget > 0 ? formatCurrencyInput(String(state.budget)) : '';
  }

  // Atualizar resumo
  totalEstimatedEl.textContent = formatCurrency(budgetStatus.totalEstimated);
  totalSpentEl.textContent = formatCurrency(budgetStatus.totalSpent);
  balanceValueEl.textContent = formatCurrency(budgetStatus.balance);

  // Atualizar status do saldo
  balanceDisplayEl.className = 'balance-display';
  balanceDisplayEl.classList.add(`status-${budgetStatus.status}`);

  // Atualizar barra de progresso
  const progressWidth = Math.min(budgetStatus.percentage, 100);
  progressBarEl.style.width = `${progressWidth}%`;
  progressBarEl.className = 'progress-bar';
  progressBarEl.classList.add(`status-${budgetStatus.status}`);
  progressPercentageEl.textContent = `${Math.round(budgetStatus.percentage)}%`;

  // Renderizar lista de itens
  renderItemsList(state.items);
}

/**
 * Renderiza a lista de itens
 */
function renderItemsList(items: ShoppingItem[]) {
  if (items.length === 0) {
    itemsListEl.innerHTML = `
      <div class="empty-state">
        <svg class="empty-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z" fill="currentColor"/>
        </svg>
        <p>Sua lista está vazia</p>
        <p class="empty-subtitle">Adicione produtos acima para começar</p>
      </div>
    `;
    return;
  }

  // Ordenar itens: não comprados primeiro, depois por data de criação
  const sortedItems = [...items].sort((a, b) => {
    if (a.purchased !== b.purchased) {
      return a.purchased ? 1 : -1;
    }
    return b.createdAt - a.createdAt;
  });

  itemsListEl.innerHTML = sortedItems
    .map((item) => {
      const itemTotal = calculateItemTotal(item.quantity, item.unitPrice);
      return `
        <div class="item-card ${item.purchased ? 'purchased' : ''}" data-id="${item.id}">
          <input 
            type="checkbox" 
            class="item-checkbox" 
            ${item.purchased ? 'checked' : ''}
            data-action="toggle"
          />
          <div class="item-content">
            <div class="item-name">${escapeHtml(item.name)}</div>
            <div class="item-details">
              ${item.quantity} × ${formatCurrency(item.unitPrice)}
            </div>
            <div class="item-total">${formatCurrency(itemTotal)}</div>
          </div>
          <div class="item-actions">
            <button class="btn btn-secondary item-action-btn" data-action="edit">
              Editar
            </button>
            <button class="btn btn-danger item-action-btn" data-action="remove">
              Remover
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  // Adicionar event listeners nos itens
  itemsListEl.querySelectorAll('.item-card').forEach((card) => {
    const itemId = card.getAttribute('data-id')!;
    const item = items.find((i) => i.id === itemId)!;

    // Checkbox
    const checkbox = card.querySelector('[data-action="toggle"]') as HTMLInputElement;
    checkbox.addEventListener('change', () => handleTogglePurchased(itemId));

    // Botão editar
    const editBtn = card.querySelector('[data-action="edit"]') as HTMLElement;
    editBtn.addEventListener('click', () => openEditModal(item));

    // Botão remover
    const removeBtn = card.querySelector('[data-action="remove"]') as HTMLElement;
    removeBtn.addEventListener('click', () => handleRemoveItem(itemId));
  });
}

/**
 * Escape HTML para prevenir XSS
 */
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Inicializar quando DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
