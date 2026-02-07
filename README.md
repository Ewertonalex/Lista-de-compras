# 🛒 Feira Certa

**Lista de compras inteligente com controle de gastos em tempo real**

Aplicação PWA (Progressive Web App) que funciona offline tanto na web quanto como app Android nativo, usando Capacitor para empacotamento.

---

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Desenvolvimento Web](#desenvolvimento-web)
- [Build Android](#build-android)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Como Funciona](#como-funciona)

---

## 🎯 Sobre o Projeto

O **Feira Certa** é uma aplicação completa de lista de compras que ajuda você a:

- ✅ Criar e gerenciar lista de compras
- 💰 Definir orçamento e acompanhar gastos em tempo real
- 📊 Visualizar saldo disponível com alertas coloridos
- ✔️ Marcar itens como comprados
- 💾 Salvar tudo localmente (sem necessidade de internet)
- 📱 Funcionar offline tanto na web quanto no celular

---

## ✨ Funcionalidades

### Gerenciamento de Orçamento
- Defina seu orçamento total
- Veja em tempo real:
  - Total estimado (todos os itens)
  - Total gasto (itens marcados como comprados)
  - Saldo disponível
  - Barra de progresso visual

### Alertas Inteligentes
O app indica o status do seu orçamento com cores:
- 🟢 **Verde** (OK): Saldo acima de 20% do orçamento
- 🟡 **Amarelo** (Atenção): Saldo entre 1% e 20%
- 🔴 **Vermelho** (Estourado): Saldo abaixo de 1% ou negativo

### Lista de Compras
- Adicione itens com:
  - Nome do produto
  - Quantidade (com botões +/-)
  - Valor unitário
- Edite qualquer item
- Remova itens com confirmação
- Marque como comprado (atualiza cálculos automaticamente)
- Itens não comprados aparecem primeiro

### Persistência
- Todos os dados são salvos automaticamente
- Funciona 100% offline
- Na web: usa `localStorage`
- No Android: usa Capacitor Preferences
- Ao reabrir o app, tudo está lá

---

## 🛠 Tecnologias

### Frontend
- **Vite** - Build tool ultra-rápido
- **TypeScript** - Tipagem estática
- **HTML/CSS/TS puro** - Sem frameworks pesados
- **PWA** - Service Worker para cache offline

### Mobile
- **Capacitor 5** - Converte web para Android
- **Capacitor Preferences** - Armazenamento nativo

### Arquitetura
- Funções puras para cálculos
- Sistema de estado centralizado
- Camada de storage abstrata
- Renderização reativa simples

---

## 📦 Pré-requisitos

### Para Desenvolvimento Web:
- [Node.js](https://nodejs.org/) 18+ 
- npm ou yarn

### Para Build Android (adicional):
- [Android Studio](https://developer.android.com/studio)
- Java JDK 17
- Android SDK

---

## 🚀 Instalação

1. **Clone ou baixe este repositório**

2. **Instale as dependências:**
```bash
npm install
```

3. **IMPORTANTE - Gere os ícones da PWA:**

Os ícones PNG não estão incluídos no repositório. Você tem 3 opções:

**Opção A - Gerar automaticamente via script Node.js (recomendado):**
```bash
npm run icons
```
Isso gerará `icon-192.png` e `icon-512.png` na pasta `public/` automaticamente.

**Opção B - Gerar no navegador:**
```bash
# Abra o gerador no navegador
open scripts/generate-icons.html
```
Clique nos links para baixar `icon-192.png` e `icon-512.png`, e salve-os na pasta `public/`.

**Opção C - Usar ferramenta online:**
- Acesse https://favicon.io/favicon-converter/
- Faça upload do arquivo `public/icon.svg`
- Baixe os ícones 192x192 e 512x512
- Renomeie para `icon-192.png` e `icon-512.png`
- Salve na pasta `public/`

**Opção D - Usar ícones genéricos:**
- Copie qualquer imagem PNG 192x192 e 512x512 para a pasta `public/`
- Renomeie para `icon-192.png` e `icon-512.png`

---

## 💻 Desenvolvimento Web

### Iniciar servidor de desenvolvimento:
```bash
npm run dev
```
Acesse http://localhost:5173

### Build de produção:
```bash
npm run build
```
Arquivos otimizados estarão em `dist/`

### Preview do build:
```bash
npm run preview
```

### Testar PWA offline:
1. Faça o build: `npm run build`
2. Inicie o preview: `npm run preview`
3. Abra as DevTools do navegador
4. Vá em Application > Service Workers
5. Marque "Offline"
6. Recarregue a página - deve continuar funcionando!

---

## 📱 Build Android

### 1. Build da aplicação web:
```bash
npm run build
```

### 2. Inicializar Capacitor (primeira vez apenas):
```bash
npx cap init
```
- App name: `Feira Certa`
- App ID: `com.feiracerta.app` (ou outro de sua escolha)

### 3. Adicionar plataforma Android (primeira vez apenas):
```bash
npx cap add android
```

### 4. Sincronizar código web com Android:
```bash
npm run android:sync
```
Ou manualmente:
```bash
npm run build
npx cap sync android
```

### 5. Abrir no Android Studio:
```bash
npm run android:open
```
Ou:
```bash
npx cap open android
```

### 6. No Android Studio:
- Aguarde a sincronização do Gradle terminar
- Conecte um dispositivo Android ou inicie um emulador
- Clique em "Run" (▶️) ou pressione `Shift+F10`
- O app será instalado e executado no dispositivo

### Comandos úteis:
```bash
# Build web + sincronizar com Android em um comando
npm run android:sync

# Abrir projeto Android
npm run android:open

# Ver logs do Android
npx cap run android
```

---

## 📁 Estrutura do Projeto

```
feira-certa/
├── public/                  # Arquivos estáticos
│   ├── icon.svg            # Ícone SVG (fonte)
│   ├── icon-192.png        # Ícone PWA 192x192 (gerar)
│   ├── icon-512.png        # Ícone PWA 512x512 (gerar)
│   └── manifest.json       # Manifesto PWA
├── scripts/
│   └── generate-icons.html # Gerador de ícones
├── src/
│   ├── main.ts            # Entry point + UI
│   ├── types.ts           # Tipos TypeScript
│   ├── calculations.ts    # Funções de cálculo
│   ├── storage.ts         # Camada de persistência
│   ├── state.ts           # Gerenciamento de estado
│   └── styles.css         # Estilos globais
├── index.html             # HTML principal
├── package.json           # Dependências e scripts
├── tsconfig.json          # Configuração TypeScript
├── vite.config.ts         # Configuração Vite + PWA
├── capacitor.config.ts    # Configuração Capacitor
└── README.md              # Este arquivo
```

### Após adicionar Android:
```
android/                   # Projeto Android nativo (gerado)
├── app/
│   ├── src/
│   └── build.gradle
└── build.gradle
```

---

## 🧮 Como Funciona

### Arquitetura

O projeto é dividido em camadas limpas e testáveis:

#### 1. **Types** (`types.ts`)
Define todas as interfaces TypeScript:
- `ShoppingItem` - Estrutura de um item
- `AppState` - Estado global da aplicação
- `BudgetStatus` - Status calculado do orçamento

#### 2. **Calculations** (`calculations.ts`)
Funções puras para todos os cálculos:
- `calculateItemTotal()` - quantidade × valor unitário
- `calculateTotalEstimated()` - soma de todos os itens
- `calculateTotalSpent()` - soma dos itens comprados
- `calculateBudgetStatus()` - status completo do orçamento
- `formatCurrency()` / `parseCurrency()` - formatação pt-BR

**Thresholds configuráveis:**
```typescript
export const ALERT_THRESHOLDS = {
  ok: 20,      // Acima de 20% = OK (verde)
  warning: 1,  // Entre 1-20% = Atenção (amarelo)
  // Abaixo de 1% = Estourado (vermelho)
};
```

#### 3. **Storage** (`storage.ts`)
Abstração de persistência que funciona em ambas plataformas:
- Web: `localStorage`
- Android: `Capacitor Preferences`
- API unificada: `saveState()`, `loadState()`, `clearState()`

#### 4. **State** (`state.ts`)
Gerenciamento de estado global:
- Estado único centralizado
- Funções para modificar estado: `addItem()`, `updateItem()`, etc.
- Sistema de observers (subscribe) para atualizar UI
- Salvamento automático em toda mudança

#### 5. **Main** (`main.ts`)
Lógica da UI e event handlers:
- Captura elementos do DOM
- Configura event listeners
- Renderização reativa
- Validações de formulário
- Feedback visual (toasts)

### Fluxo de Dados

```
Ação do Usuário
    ↓
Event Handler (main.ts)
    ↓
State Management (state.ts)
    ↓
Storage (storage.ts) ← Salva automaticamente
    ↓
Notifica Observers
    ↓
Render (main.ts) ← Recalcula tudo (calculations.ts)
    ↓
UI Atualizada
```

### Recálculo Automático

Quando qualquer item é marcado/desmarcado/editado/removido:

1. Estado é atualizado
2. `calculateBudgetStatus()` é chamado
3. Retorna:
   - Total estimado
   - Total gasto
   - Saldo
   - Status (ok/warning/exceeded)
   - Percentual usado
4. UI é renderizada com novos valores
5. Cores e barra de progresso mudam automaticamente

### PWA - Funcionamento Offline

O Vite PWA plugin gera automaticamente:
- Service Worker que faz cache de todos os assets
- Manifesto para instalação
- Ícones para home screen

Quando offline:
- Service Worker serve arquivos do cache
- localStorage continua funcionando
- App funciona 100% igual

### Android - Como Empacota

Capacitor cria um WebView nativo que:
1. Carrega os arquivos da pasta `dist/` localmente
2. Injeta APIs nativas (Preferences, etc.)
3. Roda exatamente como na web, mas dentro do Android
4. Acessa storage nativo via Capacitor Preferences

**Não há reescrita de código!** É literalmente a web rodando em um container nativo.

---

## 🎨 Personalização

### Mudar cores do tema:
Edite as variáveis CSS em `src/styles.css`:
```css
:root {
  --color-primary: #2563EB;    /* Azul principal */
  --color-success: #10B981;    /* Verde (OK) */
  --color-warning: #F59E0B;    /* Amarelo (Atenção) */
  --color-danger: #EF4444;     /* Vermelho (Estourado) */
}
```

### Mudar thresholds de alerta:
Edite em `src/calculations.ts`:
```typescript
export const ALERT_THRESHOLDS = {
  ok: 20,      // % do orçamento para verde
  warning: 1,  // % do orçamento para amarelo
};
```

### Mudar ícone/logo:
1. Edite `public/icon.svg`
2. Regenere os PNGs com `scripts/generate-icons.html`
3. Edite o SVG inline no `index.html` (logo do header)

---

## 🐛 Troubleshooting

### PWA não está funcionando offline
- Certifique-se de fazer `npm run build` antes de testar
- Use `npm run preview` para testar o build
- Service Workers só funcionam com HTTPS ou localhost
- Limpe o cache do navegador se estiver desatualizado

### Android não está sincronizando
```bash
# Limpe e reconstrua
npm run build
npx cap sync android
npx cap copy android
```

### Erro "Cannot find module '@capacitor/core'"
```bash
npm install
```

### Erro no Android Studio "SDK not found"
- Abra Android Studio > Settings > Android SDK
- Instale o SDK mais recente
- Configure a variável `ANDROID_HOME`

### Build Android falha
- Certifique-se de ter Java JDK 17
- Limpe o cache: `cd android && ./gradlew clean`
- Sincronize novamente: `npx cap sync android`

### Dados não estão persistindo no Android
- Verifique se `@capacitor/preferences` está instalado
- Teste em um dispositivo real (emuladores podem ter bugs)
- Verifique logs: `npx cap run android` e veja o Logcat

---

## 📝 Licença

Este projeto é livre para uso pessoal e comercial.

---

## 🤝 Contribuindo

Sinta-se livre para:
- Reportar bugs
- Sugerir melhorias
- Fazer fork e criar suas versões
- Adicionar testes automatizados
- Melhorar a UI/UX

---

## 👨‍💻 Desenvolvido com

- ❤️ Carinho
- ☕ Café
- 🎵 Música
- 🚀 Vite + TypeScript + Capacitor

---

**Feira Certa** - Sua lista de compras inteligente! 🛒✨
