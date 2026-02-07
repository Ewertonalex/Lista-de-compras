# 🚀 Comandos Úteis - Feira Certa

## 📋 Referência Rápida de Comandos

### Desenvolvimento Web

```bash
# Instalar dependências (primeira vez)
npm install

# Gerar ícones PWA
npm run icons

# Iniciar servidor de desenvolvimento
npm run dev
# Acesse: http://localhost:5173

# Build de produção
npm run build

# Preview do build (testa PWA)
npm run preview
# Acesse: http://localhost:4173
```

### Android

```bash
# 1. Build da web
npm run build

# 2. Inicializar Capacitor (primeira vez apenas)
npx cap init
# App name: Feira Certa
# App ID: com.feiracerta.app

# 3. Adicionar plataforma Android (primeira vez apenas)
npx cap add android

# 4. Sincronizar código web → Android
npm run android:sync
# Ou manualmente:
npx cap sync android
npx cap copy android

# 5. Abrir no Android Studio
npm run android:open
# Ou:
npx cap open android

# 6. Rodar direto no dispositivo (via CLI)
npx cap run android

# 7. Ver logs do Android
npx cap run android -l
```

### Manutenção

```bash
# Verificar versões
node --version
npm --version

# Limpar cache
rm -rf node_modules package-lock.json
npm install

# Limpar build
rm -rf dist

# Limpar Android (se já adicionado)
cd android
./gradlew clean
cd ..

# Atualizar dependências
npm update

# Auditar segurança
npm audit
npm audit fix
```

### Git

```bash
# Inicializar repositório
git init

# Adicionar arquivos
git add .

# Commit inicial
git commit -m "feat: projeto Feira Certa completo"

# Adicionar remote (GitHub, GitLab, etc)
git remote add origin <url>

# Push
git push -u origin main
```

### Deploy Web

#### Vercel
```bash
npm install -g vercel
vercel
```

#### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### GitHub Pages
```bash
# 1. Edite vite.config.ts e adicione:
# base: '/nome-do-repo/'

# 2. Build
npm run build

# 3. Deploy
npx gh-pages -d dist
```

### Android Release

```bash
# 1. Gerar keystore (primeira vez)
keytool -genkey -v -keystore feira-certa.keystore \
  -alias feira-certa -keyalg RSA -keysize 2048 -validity 10000

# 2. Configurar signing no Android Studio:
# Build > Generate Signed Bundle / APK

# 3. Build release
cd android
./gradlew assembleRelease

# APK estará em:
# android/app/build/outputs/apk/release/app-release.apk

# 4. Para AAB (Play Store):
./gradlew bundleRelease

# AAB estará em:
# android/app/build/outputs/bundle/release/app-release.aab
```

### Debugging

```bash
# TypeScript check
npx tsc --noEmit

# Ver erros de build
npm run build -- --debug

# Logs do Vite
npm run dev -- --debug

# Logs do Capacitor
npx cap doctor

# Limpar cache do Capacitor
npx cap sync --force

# Verificar configuração do Android
cd android
./gradlew tasks
```

### Testes (Futuro)

```bash
# Instalar Vitest
npm install -D vitest

# Rodar testes
npm test

# Testes com coverage
npm run test:coverage

# Instalar Playwright (E2E)
npm install -D @playwright/test
npx playwright install

# Rodar E2E
npx playwright test
```

### Utilitários

```bash
# Abrir no navegador padrão
open http://localhost:5173

# Abrir gerador de ícones
open scripts/generate-icons.html

# Ver tamanho do bundle
npm run build
ls -lh dist/assets/

# Analisar bundle
npm install -D rollup-plugin-visualizer
# Adicione ao vite.config.ts e rode build
```

### Capacitor - Comandos Avançados

```bash
# Atualizar Capacitor
npm install @capacitor/core@latest @capacitor/cli@latest
npm install @capacitor/android@latest

# Listar plataformas
npx cap ls

# Remover plataforma
npx cap remove android

# Re-adicionar plataforma
npx cap add android

# Sync específico
npx cap sync android --deployment

# Abrir configurações
npx cap open android
```

### Android Studio - Atalhos

```
Shift + F10          Run app
Ctrl + R             Run
Cmd + ,              Preferences
Shift + Shift        Search everywhere
Cmd + B              Go to definition
Cmd + Alt + L        Format code
```

### Problemas Comuns

```bash
# Erro: "Cannot find module"
npm install

# Erro: PWA não funciona
npm run build
npm run preview  # Não use 'dev'

# Erro: Android não sincroniza
npm run build
npx cap sync android --force
npx cap copy android

# Erro: Gradle falha
cd android
./gradlew clean
./gradlew --stop
cd ..
npm run android:sync

# Erro: Porta em uso
# Mude a porta no vite.config.ts:
# server: { port: 3000 }

# Erro: TypeScript
npx tsc --noEmit
# Corrija os erros mostrados
```

### Performance

```bash
# Analisar tamanho
npm run build
du -sh dist/

# Comprimir assets
npm install -D vite-plugin-compression
# Adicione ao vite.config.ts

# Otimizar imagens
npm install -D vite-plugin-imagemin
```

### Customização

```bash
# Mudar nome do app
# Edite: package.json, capacitor.config.ts, index.html

# Mudar ícone
# 1. Edite: public/icon.svg
# 2. Regenere: npm run icons
# 3. Ou use: open scripts/generate-icons.html

# Mudar cores
# Edite: src/styles.css (variáveis CSS no :root)

# Mudar thresholds de alerta
# Edite: src/calculations.ts (ALERT_THRESHOLDS)
```

### Backup

```bash
# Backup do código
tar -czf feira-certa-backup.tar.gz \
  --exclude=node_modules \
  --exclude=dist \
  --exclude=android \
  .

# Restaurar
tar -xzf feira-certa-backup.tar.gz
npm install
```

---

## 📱 Workflow Completo - Do Zero ao APK

```bash
# 1. Setup inicial
npm install
npm run icons

# 2. Desenvolvimento
npm run dev
# Desenvolva e teste em http://localhost:5173

# 3. Build
npm run build

# 4. Teste PWA
npm run preview
# Teste offline no navegador

# 5. Capacitor
npx cap init
npx cap add android

# 6. Sync
npm run android:sync

# 7. Android Studio
npm run android:open
# Clique em Run (▶️)

# 8. APK gerado!
# Localização: android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 🔧 Configurações Importantes

### package.json
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "icons": "node scripts/generate-icons.cjs",
    "android:sync": "npm run build && npx cap sync android",
    "android:open": "npx cap open android"
  }
}
```

### vite.config.ts
```typescript
// PWA configurado
// Build otimizado
// Service Worker automático
```

### capacitor.config.ts
```typescript
{
  appId: 'com.feiracerta.app',
  appName: 'Feira Certa',
  webDir: 'dist'
}
```

---

## 📚 Documentação

- **README.md** - Documentação completa
- **QUICKSTART.md** - Início rápido
- **ARCHITECTURE.md** - Arquitetura técnica
- **PROJECT_SUMMARY.md** - Resumo do projeto
- **COMANDOS.md** - Este arquivo

---

## 🆘 Ajuda

Se algo não funcionar:

1. Verifique se Node.js está instalado: `node --version`
2. Verifique se npm está instalado: `npm --version`
3. Limpe e reinstale: `rm -rf node_modules && npm install`
4. Veja os logs de erro completos
5. Consulte a documentação relevante

---

**Dica:** Adicione este arquivo aos favoritos para referência rápida! 📌
