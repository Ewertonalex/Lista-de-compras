# 📝 Exemplos de Uso - Feira Certa

Este documento mostra exemplos práticos de como usar o app e casos de uso comuns.

---

## 🛒 Exemplo 1: Compra Básica no Supermercado

### Cenário
Você tem R$ 200,00 para gastar no mercado este mês.

### Passo a Passo

1. **Definir orçamento:**
   - Digite: `200`
   - Veja: "Saldo Disponível: R$ 200,00" (verde)

2. **Adicionar itens da lista:**
   ```
   Arroz 5kg      | Qtd: 2  | R$ 25,50  → Total: R$ 51,00
   Feijão 1kg     | Qtd: 3  | R$ 8,90   → Total: R$ 26,70
   Macarrão 500g  | Qtd: 5  | R$ 3,50   → Total: R$ 17,50
   Óleo 900ml     | Qtd: 2  | R$ 7,80   → Total: R$ 15,60
   Açúcar 1kg     | Qtd: 2  | R$ 4,20   → Total: R$ 8,40
   Café 500g      | Qtd: 1  | R$ 12,90  → Total: R$ 12,90
   Leite 1L       | Qtd: 6  | R$ 4,50   → Total: R$ 27,00
   Ovos (dúzia)   | Qtd: 2  | R$ 9,50   → Total: R$ 19,00
   ```

3. **Visualizar resumo:**
   - Total Estimado: R$ 178,10
   - Total Gasto: R$ 0,00
   - Saldo: R$ 200,00
   - Status: Verde (OK)

4. **No mercado - marcar conforme compra:**
   - ✅ Arroz → Gasto: R$ 51,00 | Saldo: R$ 149,00
   - ✅ Feijão → Gasto: R$ 77,70 | Saldo: R$ 122,30
   - ✅ Macarrão → Gasto: R$ 95,20 | Saldo: R$ 104,80
   - ✅ Óleo → Gasto: R$ 110,80 | Saldo: R$ 89,20
   - ✅ Açúcar → Gasto: R$ 119,20 | Saldo: R$ 80,80
   - ✅ Café → Gasto: R$ 132,10 | Saldo: R$ 67,90
   - ✅ Leite → Gasto: R$ 159,10 | Saldo: R$ 40,90
   - Status: Verde (saldo = 20,45%)
   - ✅ Ovos → Gasto: R$ 178,10 | Saldo: R$ 21,90
   - Status: Amarelo (saldo = 10,95%)

5. **Resultado:**
   - Gastou: R$ 178,10
   - Sobrou: R$ 21,90
   - Ficou dentro do orçamento! ✅

---

## 🚨 Exemplo 2: Alerta de Orçamento Estourado

### Cenário
Orçamento de R$ 100,00, mas precisa de itens caros.

### Passo a Passo

1. **Definir orçamento:** R$ 100,00

2. **Adicionar itens:**
   ```
   Carne 1kg      | Qtd: 2  | R$ 35,00  → R$ 70,00
   Frango 1kg     | Qtd: 1  | R$ 18,00  → R$ 18,00
   Queijo 500g    | Qtd: 1  | R$ 25,00  → R$ 25,00
   ```

3. **Total estimado:** R$ 113,00
   - Já está R$ 13,00 acima do orçamento!

4. **Marcar compras:**
   - ✅ Carne → Gasto: R$ 70,00 | Saldo: R$ 30,00
   - Status: Amarelo (saldo = 30%)
   - ✅ Frango → Gasto: R$ 88,00 | Saldo: R$ 12,00
   - Status: Amarelo (saldo = 12%)
   - ✅ Queijo → Gasto: R$ 113,00 | Saldo: -R$ 13,00
   - Status: Vermelho (estourou!)

5. **Ação:**
   - Veja o alerta vermelho
   - Decida: remover queijo ou aceitar estourar
   - Ou: edite quantidade/valor para ajustar

---

## ✏️ Exemplo 3: Ajustando Preços no Mercado

### Cenário
Preço do app diferente do mercado.

### Passo a Passo

1. **Lista planejada:**
   ```
   Arroz 5kg  | Qtd: 1  | R$ 25,00  (preço estimado)
   ```

2. **No mercado:** Arroz está R$ 28,50

3. **Editar item:**
   - Clique em "Editar"
   - Mude valor unitário: `28,50`
   - Clique em "Salvar"

4. **Resultado:**
   - Total do item atualizado: R$ 28,50
   - Todos os cálculos recalculados automaticamente
   - Saldo ajustado

---

## 🔄 Exemplo 4: Mudança de Planos

### Cenário
Decidiu comprar mais de um item.

### Passo a Passo

1. **Lista original:**
   ```
   Leite 1L  | Qtd: 2  | R$ 4,50  → R$ 9,00
   ```

2. **No mercado:** Promoção! Leite 3 por R$ 12,00

3. **Editar:**
   - Quantidade: `3`
   - Valor unitário: `4,00` (12 ÷ 3)
   - Total: R$ 12,00

4. **Ou adicionar novo item:**
   ```
   Leite 1L (promo)  | Qtd: 3  | R$ 4,00  → R$ 12,00
   ```

---

## 📊 Exemplo 5: Acompanhamento Semanal

### Cenário
Fazer compras semanais com orçamento mensal.

### Semana 1
- Orçamento: R$ 800,00 (mensal)
- Compras: R$ 180,00
- Saldo: R$ 620,00

### Semana 2
- Adicione novos itens
- Marque como comprado
- Compras: R$ 165,00
- Saldo: R$ 455,00

### Semana 3
- Compras: R$ 190,00
- Saldo: R$ 265,00
- Status: Amarelo (atenção!)

### Semana 4
- Ajuste compras para não estourar
- Compras: R$ 240,00
- Saldo: R$ 25,00
- Status: Amarelo

### Fim do mês
- Total gasto: R$ 775,00
- Ficou dentro do orçamento! ✅

---

## 🎯 Exemplo 6: Comparação de Mercados

### Cenário
Comparar preços entre dois mercados.

### Mercado A
1. Crie lista com preços do Mercado A
2. Total estimado: R$ 250,00

### Mercado B
1. Edite todos os valores com preços do Mercado B
2. Total estimado: R$ 235,00
3. Economia: R$ 15,00

### Decisão
- Vá no Mercado B e economize!

---

## 🏠 Exemplo 7: Lista Compartilhada (Família)

### Cenário
Cada pessoa adiciona itens que precisa.

### Pessoa 1 (manhã)
```
Pão       | Qtd: 2  | R$ 8,50
Manteiga  | Qtd: 1  | R$ 12,00
```

### Pessoa 2 (tarde)
- Abre o app no mesmo dispositivo
- Vê itens da Pessoa 1
- Adiciona:
```
Shampoo   | Qtd: 1  | R$ 18,00
Sabonete  | Qtd: 3  | R$ 3,50
```

### No mercado (noite)
- Pessoa 3 abre o app
- Vê todos os itens
- Marca conforme compra

**Nota:** Para compartilhar entre dispositivos diferentes, seria necessário adicionar sincronização cloud (não implementado).

---

## 💡 Exemplo 8: Itens Opcionais

### Cenário
Itens que só comprará se sobrar dinheiro.

### Lista Principal (Essencial)
```
Arroz     | Qtd: 2  | R$ 25,50  → R$ 51,00
Feijão    | Qtd: 2  | R$ 8,90   → R$ 17,80
Macarrão  | Qtd: 3  | R$ 3,50   → R$ 10,50
```
Total: R$ 79,30

### Lista Opcional (Extras)
```
Chocolate  | Qtd: 1  | R$ 8,50
Sorvete    | Qtd: 1  | R$ 15,00
Biscoito   | Qtd: 2  | R$ 6,00   → R$ 12,00
```
Total extras: R$ 35,50

### No Mercado
1. Compre itens essenciais primeiro
2. Veja saldo restante
3. Decida quais extras comprar
4. Marque apenas os que couberem no orçamento

---

## 🔢 Exemplo 9: Cálculo de Quantidade

### Cenário
Calcular quantos itens comprar com orçamento limitado.

### Situação
- Orçamento: R$ 50,00
- Precisa: Leite (R$ 4,50/un)

### Cálculo
1. Adicione: Leite | Qtd: 1 | R$ 4,50
2. Veja total: R$ 4,50
3. Aumente quantidade com botão "+"
4. Qtd: 11 → Total: R$ 49,50 ✅
5. Qtd: 12 → Total: R$ 54,00 ❌ (estoura)

### Resultado
- Pode comprar 11 unidades
- Ficará com R$ 0,50 de troco

---

## 📱 Exemplo 10: Uso Offline

### Cenário
Mercado sem sinal de internet.

### Preparação (em casa, com internet)
1. Abra o app: http://localhost:5173
2. Use normalmente
3. Navegador faz cache automático (PWA)

### No Mercado (sem internet)
1. Abra o app
2. Funciona normalmente! ✨
3. Adicione itens
4. Marque como comprado
5. Tudo é salvo localmente

### De Volta (com internet)
1. Dados continuam salvos
2. Nada foi perdido
3. Próxima visita carrega tudo

---

## 🎨 Exemplo 11: Personalização

### Mudar Cores
Edite `src/styles.css`:
```css
:root {
  --color-primary: #FF6B6B;    /* Vermelho */
  --color-success: #51CF66;    /* Verde claro */
  --color-warning: #FFD93D;    /* Amarelo claro */
}
```

### Mudar Alertas
Edite `src/calculations.ts`:
```typescript
export const ALERT_THRESHOLDS = {
  ok: 30,      // Verde se sobrar > 30%
  warning: 10, // Amarelo entre 10-30%
  // Vermelho se < 10%
};
```

---

## 🧪 Exemplo 12: Teste de Stress

### Cenário
Testar com muitos itens.

### Adicionar 50 itens
```javascript
// Abra console do navegador e cole:
for (let i = 1; i <= 50; i++) {
  // Use a UI para adicionar manualmente
  // Ou implemente função de importação
}
```

### Resultado Esperado
- App continua rápido
- Cálculos instantâneos
- Scroll suave
- Persistência funciona

---

## 💾 Exemplo 13: Backup Manual

### Exportar Dados (Futuro)
```javascript
// Console do navegador:
const state = JSON.parse(localStorage.getItem('feira-certa-state'));
console.log(JSON.stringify(state, null, 2));
// Copie e salve em arquivo
```

### Importar Dados (Futuro)
```javascript
// Console do navegador:
const backup = { /* cole dados aqui */ };
localStorage.setItem('feira-certa-state', JSON.stringify(backup));
location.reload();
```

**Nota:** Feature de export/import pode ser adicionada futuramente.

---

## 🎓 Dicas e Truques

### Dica 1: Arredondamento
- Use valores com 2 casas decimais: R$ 10,50
- Evite: R$ 10,499 (será arredondado)

### Dica 2: Organização
- Adicione itens na ordem do mercado
- Facilita marcar como comprado

### Dica 3: Estimativa
- Adicione 10% ao orçamento para imprevistos
- Ex: Orçamento real R$ 200 → Digite R$ 220

### Dica 4: Categorias (Futuro)
- Use prefixos: "Limpeza - Sabão"
- Ou emojis: "🥛 Leite"

### Dica 5: Resetar
- Para começar novo mês: "Limpar Lista"
- Orçamento permanece salvo

---

## ❓ Perguntas Frequentes

**P: Posso usar em vários dispositivos?**
R: Dados são salvos localmente em cada dispositivo. Para sincronizar, seria necessário adicionar backend.

**P: Dados são seguros?**
R: Sim, ficam apenas no seu dispositivo. Ninguém mais tem acesso.

**P: Funciona sem internet?**
R: Sim! 100% offline após primeiro acesso.

**P: Posso exportar para Excel?**
R: Não implementado ainda, mas pode ser adicionado futuramente.

**P: Tem limite de itens?**
R: Limite do localStorage (~5-10MB). Suficiente para milhares de itens.

**P: Posso mudar a moeda?**
R: Sim, edite `formatCurrency()` em `src/calculations.ts`.

---

**Explore o app e descubra seu próprio jeito de usar! 🛒✨**
