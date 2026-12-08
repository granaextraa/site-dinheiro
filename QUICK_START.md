# ⚡ Guia Rápido - 5 Minutos para o Ar!

## 🎯 Resumo do que fazer

```
1. Criar repositório no GitHub (1 min)
   ↓
2. Configurar git (1 min)
   ↓
3. Enviar arquivos (1 min)
   ↓
4. Ativar GitHub Pages (1 min)
   ↓
5. 🎉 Site no ar! (live em 2 minutos)
```

---

## 📋 Passo 1: Criar Repositório

1. Acesse: https://github.com/new
2. Preencha:
   - **Name**: `site-dinheiro`
   - **Public**: ✅ Marque esta opção
3. Clique: **Create repository**

✅ Repositório criado!

---

## 🔧 Passo 2: Configurar Git

Cole este bloco de código no terminal (substitua seu usuário):

```bash
cd site-dinheiro

git branch -M main

git remote add origin https://github.com/SEU_USUARIO_GITHUB/site-dinheiro.git

git push -u origin main
```

**Exemplo prático:**
```bash
# Se seu usuário do GitHub é "joao123"
git remote add origin https://github.com/joao123/site-dinheiro.git
git push -u origin main
```

✅ Código enviado!

**Ele pedirá:**
- Username: `SEU_USUARIO_GITHUB`
- Password: **Use um Personal Access Token** (veja abaixo)

### 🔑 Criar Personal Access Token (se pedir senha)

1. Acesse: https://github.com/settings/tokens
2. Clique: **Generate new token**
3. Marque: `repo` ✅
4. Clique: **Generate token**
5. Cole no terminal quando pedir password

---

## ⚙️ Passo 3: Ativar GitHub Pages

1. Acesse seu repositório: `https://github.com/SEU_USUARIO/site-dinheiro`
2. Clique em **Settings** (engrenagem)
3. Menu esquerdo: **Pages**
4. Em **Source**:
   - Branch: `main`
   - Folder: `/ (root)`
5. Clique: **Save**

✅ Aguarde 2 minutos...

---

## 🌐 Passo 4: Seu Site Está Online!

Acesse: **`https://SEU_USUARIO.github.io/site-dinheiro`**

**Exemplo:**
Se seu usuário é `joao123`:
```
https://joao123.github.io/site-dinheiro
```

🎉 **Pronto! Seu site está no ar gratuitamente!**

---

## 📱 Compartilhar

Envie este link para qualquer pessoa:
```
https://seu_usuario.github.io/site-dinheiro
```

✨ Não precisa de servidor, hospedagem ou domínio pago!

---

## 🔄 Atualizar o Site

Depois de publicado, qualquer mudança é super fácil:

```bash
# 1. Edite o arquivo (index.html, style.css, script.js)

# 2. Cole no terminal:
git add .
git commit -m "Descrição da mudança"
git push

# 3. Aguarde 2 minutos e recarregue o site
```

**Pronto!** Mudança publicada automaticamente! 🚀

---

## ❓ Problemas?

| Problema | Solução |
|----------|---------|
| "Site não aparece" | Espere 3 minutos e recarregue |
| "GitHub Pages desativado" | Vá em Settings > Pages e ative |
| "Permission denied" | Use HTTPS em vez de SSH |
| "Não consegue fazer git push" | Use um Personal Access Token |

---

## 💡 Próximos Passos

- ✅ Site no ar? Parabéns! 🎉
- 📧 Coloque seus links de afiliado (Amazon/Hotmart)
- 📊 Adicione Google Analytics para ver visitas
- 🌐 Compre um domínio personalizado (opcional)

---

**Dúvidas? Veja o arquivo `GITHUB_PAGES_SETUP.md` para mais detalhes!**
