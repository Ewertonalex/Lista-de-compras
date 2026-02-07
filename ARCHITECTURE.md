# 🏗️ Arquitetura - Feira Certa

Este documento explica a arquitetura técnica do projeto em detalhes.

## Visão Geral

O Feira Certa é uma Single Page Application (SPA) construída com TypeScript puro, sem frameworks frontend pesados. A arquitetura segue princípios de clean code e separação de responsabilidades.

```
┌─────────────────────────────────────────┐
│            User Interface               │
│         (HTML + CSS + main.ts)          │
└─────────────┬───────────────────────────┘
              │
              ↓
┌─────────────────────────────────────────┐
│         State Management                │
│            (state.ts)                   │
└─────────────┬───────────────────────────┘
              │
      ┌───────┴────────┐
      ↓                ↓
┌───────────┐   ┌──────────────┐
│  Storage  │   │ Calculations │
│ (storage) │   │  (calc.ts)   │
└───────────┘   └──────────────┘
      │
      ↓
┌─────────────────────┐
│   localStorage /    │
│ Capacitor Storage   │
└─────────────────────┘
```

## Camadas da Aplicação

### 1. Types (`types.ts`)

**Responsabilidade:** Definir contratos de dados

```typescript
ShoppingItem      // Estrutura de um item
AppState          // Estado global da aplicação
BudgetStatus      // Status calculado do orçamento
AlertThresholds   // Configuração de alertas
```

**Características:**
- Apenas interfaces e types
- Nenhuma lógica
- Serve como documentação viva do sistema

### 2. Calculations (`calculations.ts`)

**Responsabilidade:** Lógica de negócio pura

**Funções principais:**
```typescript
calculateItemTotal(qty, price)          // Item individual
calculateTotalEstimated(items)          // Todos os itens
calculateTotalSpent(items)              // Itens comprados
calculateBudgetStatus(budget, items)    // Status completo
formatCurrency(value)                   // R$ 1.234,56
parseCurrency(string)                   // String → Number
```

**Características:**
- Funções puras (sem side effects)
- Fácil de testar
- Reutilizável
- Sem dependências de DOM ou storage

**Por que funções puras?**
```typescript
// ✅ Pura - sempre retorna o mesmo resultado para os mesmos inputs
function calculateTotal(qty: number, price: number): number {
  return qty * price;
}

// ❌ Impura - depende de estado externo
let discount = 0.1;
function calculateTotal(qty: number, price: number): number {
  return qty * price * (1 - discount);
}
```

### 3. Storage (`storage.ts`)

**Responsabilidade:** Abstração de persistência

**API:**
```typescript
saveState(state)   // Salva estado
loadState()        // Carrega estado
clearState()       // Limpa storage
```

**Implementação multiplataforma:**
```typescript
if (IS_CAPACITOR) {
  // Android: Capacitor Preferences (nativo)
  await Preferences.set({ key, value });
} else {
  // Web: localStorage
  localStorage.setItem(key, value);
}
```

**Características:**
- API unificada para ambas plataformas
- Sem vazamento de implementação
- Fácil adicionar novas plataformas (iOS, etc)

### 4. State Management (`state.ts`)

**Responsabilidade:** Gerenciar estado global

**Estado:**
```typescript
{
  budget: number,
  items: ShoppingItem[]
}
```

**API pública:**
```typescript
// Inicialização
initState()              // Carrega estado do storage

// Leitura
getState()               // Retorna snapshot do estado
subscribe(listener)      // Registra listener

// Modificação
setBudget(value)
addItem(name, qty, price)
updateItem(id, changes)
removeItem(id)
togglePurchased(id)
clearItems()
```

**Padrão Observer:**
```typescript
let listeners = [];

function subscribe(listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
}

function notifyListeners() {
  listeners.forEach(listener => listener(getState()));
}
```

**Fluxo de atualização:**
```
User action
  ↓
State function (addItem, etc)
  ↓
Update internal state
  ↓
Save to storage (await)
  ↓
Notify all listeners
  ↓
UI re-renders
```

**Por que esse padrão?**
- Fonte única de verdade (single source of truth)
- Previsível e testável
- Fácil debugging (todas mudanças passam pelo state)
- Persistência automática

### 5. UI Layer (`main.ts`)

**Responsabilidade:** Renderização e interação

**Inicialização:**
```typescript
async function init() {
  await initState();           // 1. Carrega estado
  captureElements();           // 2. Pega refs do DOM
  setupEventListeners();       // 3. Configura listeners
  render();                    // 4. Renderiza inicial
  subscribe(render);           // 5. Re-renderiza em mudanças
}
```

**Event Handlers:**
```typescript
handleBudgetChange()     // Input de orçamento
handleAddItem()          // Adicionar item
handleTogglePurchased()  // Checkbox comprado
handleRemoveItem()       // Botão remover
handleSaveEdit()         // Modal de edição
handleClearList()        // Limpar lista
```

**Renderização:**
```typescript
function render() {
  const state = getState();
  const status = calculateBudgetStatus(state.budget, state.items);
  
  // Atualizar resumo
  updateBudgetDisplay(status);
  
  // Atualizar lista
  renderItemsList(state.items);
}
```

**Características:**
- Renderização imperativa simples
- Atualiza apenas quando necessário
- XSS protection (escapeHtml)
- Feedback visual (toasts)

## Fluxos Principais

### Adicionar Item

```
1. User preenche formulário
2. Clica em "Adicionar"
   ↓
3. handleAddItem()
   - Valida inputs
   - Extrai dados
   ↓
4. addItem(name, qty, price)
   - Cria novo item com ID único
   - Adiciona ao array de itens
   ↓
5. updateState({ items })
   - Atualiza estado interno
   - Salva no storage (async)
   ↓
6. notifyListeners()
   ↓
7. render()
   - Calcula novo status
   - Re-renderiza UI
   ↓
8. User vê item na lista + totais atualizados
```

### Marcar como Comprado

```
1. User clica no checkbox
   ↓
2. handleTogglePurchased(itemId)
   ↓
3. togglePurchased(itemId)
   - Inverte flag purchased
   ↓
4. updateState({ items })
   ↓
5. render()
   - calculateTotalSpent() agora inclui/exclui item
   - calculateBudgetStatus() recalcula tudo
   - Saldo muda
   - Barra de progresso muda
   - Cor pode mudar (verde → amarelo → vermelho)
```

### Cálculo de Status

```typescript
function calculateBudgetStatus(budget, items) {
  // 1. Total estimado = soma de TODOS os itens
  const totalEstimated = items.reduce((sum, item) => 
    sum + (item.quantity * item.unitPrice), 0
  );
  
  // 2. Total gasto = soma dos itens COMPRADOS
  const totalSpent = items
    .filter(item => item.purchased)
    .reduce((sum, item) => 
      sum + (item.quantity * item.unitPrice), 0
    );
  
  // 3. Saldo = orçamento - gasto
  const balance = budget - totalSpent;
  
  // 4. Percentual gasto
  const percentage = (totalSpent / budget) * 100;
  
  // 5. Status baseado no saldo restante
  const balancePercent = (balance / budget) * 100;
  
  let status;
  if (balance <= 0) {
    status = 'exceeded';          // Vermelho
  } else if (balancePercent <= 1) {
    status = 'exceeded';          // Vermelho
  } else if (balancePercent <= 20) {
    status = 'warning';           // Amarelo
  } else {
    status = 'ok';                // Verde
  }
  
  return { totalEstimated, totalSpent, balance, status, percentage };
}
```

## PWA (Progressive Web App)

### Service Worker

**Plugin:** `vite-plugin-pwa`

**Estratégia:** `generateSW` (gera automaticamente)

**O que é cacheado:**
- HTML, CSS, JS
- Ícones
- Manifest

**Como funciona:**
```
1. Build do Vite gera assets otimizados
   ↓
2. Plugin PWA analisa assets
   ↓
3. Gera sw.js com lista de cache
   ↓
4. Primeiro acesso:
   - Browser registra service worker
   - SW faz cache de todos assets
   ↓
5. Próximos acessos (mesmo offline):
   - SW intercepta requests
   - Serve assets do cache
   - App funciona 100%
```

**Atualização:**
- Service worker verifica por updates
- Se há nova versão, baixa em background
- Próximo reload usa nova versão

### Manifest

Define como o app aparece quando instalado:
```json
{
  "name": "Feira Certa",
  "short_name": "Feira Certa",
  "display": "standalone",     // Sem barra do navegador
  "orientation": "portrait",   // Sempre vertical
  "theme_color": "#2563EB",    // Cor da barra superior
  "icons": [...]               // Ícones home screen
}
```

## Capacitor (Android)

### Como Funciona

```
┌──────────────────────────┐
│   Native Android App     │
│  ┌────────────────────┐  │
│  │   WebView          │  │
│  │  (Chrome Engine)   │  │
│  │  ┌──────────────┐  │  │
│  │  │   Web App    │  │  │
│  │  │ HTML/CSS/JS  │  │  │
│  │  └──────────────┘  │  │
│  │         ↕          │  │
│  │  Capacitor Bridge  │  │
│  └────────────────────┘  │
│           ↕              │
│   Native APIs            │
│   (Preferences, Camera..)│
└──────────────────────────┘
```

### Estrutura

```
android/
├── app/
│   ├── src/main/
│   │   ├── java/           # Código nativo (se necessário)
│   │   ├── assets/
│   │   │   └── public/     # Web app copiada aqui
│   │   └── AndroidManifest.xml
│   └── build.gradle
└── build.gradle
```

### Build Process

```bash
npm run android:sync
```

**O que acontece:**
1. `npm run build` - Compila web app para `dist/`
2. `npx cap sync android`
   - Copia `dist/` para `android/app/src/main/assets/public/`
   - Atualiza plugins Capacitor
   - Sincroniza configurações

### Plugins Nativos

**Preferences (Storage):**
```typescript
// Web
localStorage.setItem('key', 'value');

// Android (via Capacitor)
await Preferences.set({ key: 'key', value: 'value' });
```

Capacitor detecta plataforma automaticamente:
```typescript
const IS_CAPACITOR = !!(window as any).Capacitor;
```

### Diferenças Web vs Android

| Aspecto | Web | Android |
|---------|-----|---------|
| Assets | Servidos via HTTP | Empacotados no APK |
| Storage | localStorage | SharedPreferences (nativo) |
| Ícones | Favicon | App icon |
| Offline | Service Worker | Sempre offline (assets locais) |
| Instalação | PWA Install | APK/Play Store |

## Performance

### Otimizações

**TypeScript:**
- Compila para JS otimizado
- Tree shaking remove código não usado

**Vite:**
- Hot Module Replacement (HMR) em dev
- Code splitting em produção
- Minificação e compressão

**CSS:**
- Arquivo único sem frameworks
- ~9KB minificado
- CSS variables para temas

**Cálculos:**
- Funções puras (V8 otimiza bem)
- Nenhum loop desnecessário
- Cache via estado

**Storage:**
- Operações assíncronas
- Salvamento automático (sem botão "Salvar")
- Debounce pode ser adicionado se necessário

### Tamanho do Bundle

```
index.html          7.73 KB
index.css           9.05 KB
index.js           18.84 KB
Total:            ~36 KB (gzipped)
```

Extremamente leve comparado a frameworks modernos!

## Segurança

### XSS Protection

```typescript
function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
```

Nomes de produtos são escapados antes de renderizar:
```typescript
`<div class="item-name">${escapeHtml(item.name)}</div>`
```

### Storage

- Dados armazenados localmente apenas
- Nenhuma comunicação com servidor
- Nenhum dado sensível (sem senhas, cartões, etc)
- localStorage não é criptografado (ok para listas de compras)

### Inputs

- Validação de tipos (TypeScript)
- Validação de valores (não negativos, etc)
- Sanitização de HTML

## Escalabilidade

### Limites Atuais

**localStorage:**
- ~5-10MB por domínio
- Suficiente para milhares de itens

**Performance:**
- Testado com 1000+ itens
- Renderização ainda é rápida
- Cálculos em O(n) linear

### Melhorias Futuras

Se o app crescer:

**IndexedDB:**
```typescript
// Substituir localStorage por IndexedDB
// Suporta muito mais dados
// API assíncrona
```

**Virtual Scrolling:**
```typescript
// Renderizar apenas itens visíveis
// Para listas com 10.000+ itens
```

**Web Workers:**
```typescript
// Mover cálculos para worker
// UI nunca trava
```

**Sincronização Cloud:**
```typescript
// Backend opcional
// Sync entre dispositivos
// Backup automático
```

## Testing (Futuro)

Estrutura facilita testes:

```typescript
// calculations.test.ts
test('calculateItemTotal', () => {
  expect(calculateItemTotal(2, 10.5)).toBe(21);
});

// state.test.ts
test('addItem', async () => {
  await addItem('Arroz', 1, 10);
  const state = getState();
  expect(state.items).toHaveLength(1);
  expect(state.items[0].name).toBe('Arroz');
});
```

Ferramentas sugeridas:
- **Vitest** - Unit tests
- **Playwright** - E2E tests
- **TypeScript** - Já previne muitos bugs

## Conclusão

A arquitetura do Feira Certa prioriza:

✅ **Simplicidade** - Nada além do necessário
✅ **Manutenibilidade** - Código limpo e organizado
✅ **Testabilidade** - Funções puras e módulos isolados
✅ **Performance** - Bundle pequeno, cálculos eficientes
✅ **Portabilidade** - Mesma base para web e mobile
✅ **Offline-first** - Funciona sem internet
✅ **Extensibilidade** - Fácil adicionar features

É um exemplo de como construir apps modernos sem complexidade desnecessária.
