# 🚀 Início Rápido - Feira Certa

## Para Testar a Aplicação Web (3 minutos)

```bash
# 1. Instalar dependências
npm install

# 2. Gerar ícones (opcional, mas recomendado)
npm run icons

# 3. Iniciar servidor de desenvolvimento
npm run dev
```

Abra http://localhost:5173 no navegador e pronto! 🎉

## Para Testar PWA Offline (5 minutos)

```bash
# 1. Fazer build de produção
npm run build

# 2. Iniciar servidor de preview
npm run preview
```

Abra http://localhost:4173 e:
- Use o app normalmente
- Abra DevTools > Application > Service Workers
- Marque "Offline"
- Recarregue a página - continua funcionando! ✨

## Para Gerar APK Android (15 minutos)

**Pré-requisitos:** Android Studio instalado

```bash
# 1. Build da web
npm run build

# 2. Inicializar Capacitor (primeira vez)
npx cap init

# 3. Adicionar plataforma Android (primeira vez)
npx cap add android

# 4. Sincronizar e abrir no Android Studio
npm run android:sync
npm run android:open
```

No Android Studio:
- Aguarde sincronização do Gradle
- Conecte um dispositivo ou inicie emulador
- Clique em Run (▶️)

Pronto! O app está instalado no seu Android! 📱

## Scripts Disponíveis

```bash
npm run dev           # Servidor de desenvolvimento
npm run build         # Build de produção
npm run preview       # Preview do build
npm run icons         # Gerar ícones PWA
npm run android:sync  # Sincronizar com Android
npm run android:open  # Abrir no Android Studio
```

## Estrutura de Pastas

```
├── src/              # Código fonte TypeScript
├── public/           # Assets estáticos
├── scripts/          # Scripts utilitários
├── dist/             # Build de produção (gerado)
└── android/          # Projeto Android (gerado)
```

## Dicas

### Web
- Use `Ctrl+C` para parar o servidor
- Hot reload está ativado (salva = atualiza)
- Service Worker só funciona em build de produção

### Android
- Primeira sincronização do Gradle demora ~5 min
- Use Android Studio para depuração
- Logs disponíveis via `npx cap run android`

### Dados
- **Web:** Salvos no localStorage do navegador
- **Android:** Salvos no Preferences nativo
- Não há sincronização entre dispositivos
- Para resetar: limpe dados do app ou localStorage

## Troubleshooting Rápido

**Erro: Cannot find module**
```bash
npm install
```

**PWA não funciona offline**
```bash
npm run build
npm run preview  # Não use npm run dev
```

**Android não sincroniza**
```bash
npm run build
npx cap sync android
npx cap copy android
```

**Ícones faltando**
```bash
npm run icons
```

---

Para documentação completa, veja [README.md](README.md)
