# 🤝 Como Adicionar seus IDs de Afiliado

Todos os links já estão prontos! Você só precisa substituir os placeholders pelos seus IDs de afiliado.

---

## 🔗 Amazon Associates

### Passo 1: Obter seu ID
1. Acesse: https://associates.amazon.com.br
2. Faça login ou crie uma conta
3. Vá em **Dashboard** → **Configurações** → **Chave de Rastreamento**
4. Copie o ID (ex: `meusite-20`)

### Passo 2: Adicionar ao Site

**Abra o `index.html` e procure por:**
```
tag=SEU_ASSOCIATE_ID
```

**Substitua por seu ID. Exemplo:**
```
tag=economizebr-20
```

**Encontre em 2 lugares:**
- Linha 43: Link "Confira Descontos" (Artigo 1)
- Linha 51: Link "Veja Produtos LED" (Artigo 2)

---

## 🔥 Hotmart (3 Produtos)

### Passo 1: Obter seu ID
1. Acesse: https://www.hotmart.com/affiliates
2. Faça login ou crie uma conta
3. Vá em **Meus Links** → **Produtos**
4. Seu ID aparece na URL ou no link gerado

### Passo 2: Adicionar ao Site

**Abra o `index.html` e procure por:**
```
af=SEU_HOTMART_ID
```

**Substitua por seu ID. Exemplo:**
```
af=1234567
```

**Encontre em 4 lugares:**
- Linha 59: "Apps de Carona" (Artigo 3)
- Linha 67: "Comparar Planos" (Artigo 4)
- Linha 75: "Receitas Econômicas" (Artigo 5)
- Linha 83: "Abra sua Poupança" (Artigo 6)

---

## 📋 Exemplo Prático

### Antes:
```html
<a href="https://www.amazon.com.br/s?k=lampada+LED+branca&i=hardware&tag=SEU_ASSOCIATE_ID">
```

### Depois:
```html
<a href="https://www.amazon.com.br/s?k=lampada+LED+branca&i=hardware&tag=economizebr-20">
```

---

## 🎯 Verificação Rápida

Para verificar se está funcionando:

1. **Amazon**: Clique no link
   - Acesse qualquer produto
   - Veja se a URL mostra seu `tag=SEU_ID`

2. **Hotmart**: Clique no link
   - Veja se redireciona com seu `af=` na URL

---

## 📝 Formato dos IDs

### Amazon:
```
Formato: nome-20
Exemplo: economizebr-20
         meusite-20
```

### Hotmart:
```
Formato: números
Exemplo: 1234567
         9876543
```

---

## 🚀 Após Adicionar

1. Salve o arquivo
2. Teste os links
3. Faça commit:
   ```bash
   git add index.html
   git commit -m "Add affiliate IDs"
   git push
   ```

4. Seu site atualiza em **2-3 minutos** automaticamente!

---

## ⚠️ IMPORTANTE

- Nunca compartilhe seus IDs publicamente
- Teste sempre antes de publicar
- Verifique se os links funcionam
- Os ganhos começam quando alguém clica E compra

---

## 💡 Dicas Extra

**Integrar Google Analytics:**
```html
<!-- Adicione no <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

Substitua `GA_ID` pelo seu Google Analytics ID.

---

**Pronto! Seu site agora está 100% monetizado!** 🎉
