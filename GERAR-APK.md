# 📱 Como Gerar o APK do Feira Certa

## ✅ Status: Projeto Android Pronto!

A pasta `android/` foi criada com sucesso! Agora você precisa gerar o APK.

---

## 🎯 Opção 1: Usando Android Studio (RECOMENDADO)

### Passo 1: Abrir no Android Studio

```bash
npx cap open android
```

Ou abra manualmente:
- Abra o Android Studio
- File > Open
- Navegue até: `/Users/Ewerton/Lista de compras/android`
- Clique em "Open"

### Passo 2: Aguardar Sincronização

- O Android Studio vai sincronizar o Gradle (pode demorar 2-5 minutos)
- Aguarde aparecer "Gradle sync finished" na parte inferior

### Passo 3: Gerar APK Debug

**Opção A - Menu:**
1. No menu superior: `Build` > `Build Bundle(s) / APK(s)` > `Build APK(s)`
2. Aguarde a compilação (2-3 minutos)
3. Quando terminar, aparecerá um popup no canto inferior direito
4. Clique em "locate" no popup

**Opção B - Terminal do Android Studio:**
1. Abra o Terminal dentro do Android Studio (parte inferior)
2. Execute:
```bash
./gradlew assembleDebug
```

### Passo 4: Localizar o APK

O APK estará em:
```
/Users/Ewerton/Lista de compras/android/app/build/outputs/apk/debug/app-debug.apk
```

---

## 🎯 Opção 2: Via Terminal (Requer Java JDK)

Se você tem Java JDK 17+ instalado:

```bash
cd "/Users/Ewerton/Lista de compras/android"
./gradlew assembleDebug
```

O APK será gerado em:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

### Instalar Java JDK (se necessário):

**No macOS:**
```bash
brew install openjdk@17
```

Ou baixe do site oficial:
https://www.oracle.com/java/technologies/downloads/

---

## 📲 Como Instalar no Celular

### Método 1: Via Cabo USB

1. Conecte o celular no Mac via USB
2. Ative "Depuração USB" no celular:
   - Configurações > Sobre o telefone
   - Toque 7x em "Número da versão"
   - Volte > Opções do desenvolvedor
   - Ative "Depuração USB"

3. No terminal:
```bash
cd "/Users/Ewerton/Lista de compras/android"
./gradlew installDebug
```

O app será instalado automaticamente!

### Método 2: Transferir APK

1. Localize o APK:
```bash
open "/Users/Ewerton/Lista de compras/android/app/build/outputs/apk/debug"
```

2. Envie o arquivo `app-debug.apk` para o celular via:
   - AirDrop (se tiver outro iPhone/Mac por perto)
   - Email
   - Google Drive
   - WhatsApp (mande para você mesmo)
   - Dropbox
   - Cabo USB (copie para a pasta Downloads do celular)

3. No celular:
   - Abra o arquivo APK
   - Permita instalação de fontes desconhecidas (se pedir)
   - Clique em "Instalar"

### Método 3: ADB (Android Debug Bridge)

Se tiver ADB instalado:

```bash
adb install "/Users/Ewerton/Lista de compras/android/app/build/outputs/apk/debug/app-debug.apk"
```

---

## 🔧 Troubleshooting

### Erro: "Gradle sync failed"
```bash
cd android
./gradlew clean
```
Depois tente novamente no Android Studio.

### Erro: "SDK not found"
- Abra Android Studio
- Tools > SDK Manager
- Instale Android SDK mais recente

### Erro: "Java not found"
Instale Java JDK 17:
```bash
brew install openjdk@17
```

---

## 📍 Localização do APK

**Caminho completo:**
```
/Users/Ewerton/Lista de compras/android/app/build/outputs/apk/debug/app-debug.apk
```

**Abrir pasta no Finder:**
```bash
open "/Users/Ewerton/Lista de compras/android/app/build/outputs/apk/debug"
```

---

## 📦 Informações do APK

- **Nome do App:** Feira Certa
- **Package ID:** com.feiracerta.app
- **Versão:** 1.0.0
- **Tipo:** Debug (não assinado)
- **Tamanho:** ~5-10 MB

⚠️ **Nota:** Este é um APK debug (não assinado). Para publicar na Play Store, você precisará gerar um APK/AAB release assinado.

---

## 🚀 Comandos Rápidos

```bash
# Abrir no Android Studio
npx cap open android

# Ou via terminal (requer Java):
cd android && ./gradlew assembleDebug

# Instalar direto no celular conectado:
cd android && ./gradlew installDebug

# Abrir pasta do APK:
open android/app/build/outputs/apk/debug
```

---

## ✅ Próximos Passos

1. ✅ Projeto criado
2. ✅ Pasta android/ gerada
3. ⏳ Abrir no Android Studio
4. ⏳ Build APK
5. ⏳ Instalar no celular
6. ✅ Usar o app!

---

**Precisa de Ajuda?**

Se algo não funcionar, me avise qual erro apareceu!
