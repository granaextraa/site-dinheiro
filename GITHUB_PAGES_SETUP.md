# 🚀 Guia Passo a Passo: Publicar no GitHub Pages

## Pré-requisitos

- Conta no GitHub (crie em: https://github.com/signup)
- Git instalado no seu computador (ou use git via Termux)

---

## ⚡ Passo a Passo (5 minutos)

### 1️⃣ Criar um Repositório no GitHub

1. Acesse https://github.com/new
2. Preencha os dados:
   - **Repository name**: `site-dinheiro` (ou outro nome que preferir)
   - **Description**: "Dicas para economizar no dia a dia no Brasil"
   - **Visibility**: Selecione `Public`
   - **Initialize with README**: Deixe desmarcado

3. Clique em **"Create repository"**

### 2️⃣ Preparar o Repositório Local

Execute estes comandos no terminal (dentro da pasta `site-dinheiro`):

```bash
# Inicializar git (se ainda não foi feito)
git init

# Adicionar configuração do seu usuário GitHub
git config user.name "Seu Nome"
git config user.email "seu-email@exemplo.com"

# Adicionar todos os arquivos
git add .

# Fazer o commit inicial
git commit -m "Initial commit: EconomizeBR website"
```

### 3️⃣ Conectar ao Repositório Remoto

Copie e execute este comando (substitua SEU_USUARIO pelo seu usuário do GitHub):

```bash
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/site-dinheiro.git
git push -u origin main
```

**Exemplo:**
```bash
git remote add origin https://github.com/joao123/site-dinheiro.git
git push -u origin main
```

Ele pedirá seu usuário e senha (ou token). Se pedir senha, use seu **GitHub Personal Access Token**:
- Crie em: https://github.com/settings/tokens
- Escopo necessário: `repo` ✅

### 4️⃣ Ativar GitHub Pages

1. Acesse seu repositório no GitHub
2. Vá em **Settings** (Configurações)
3. No menu à esquerda, clique em **Pages**
4. Em **Source**, selecione:
   - **Deploy from a branch**
   - **Branch**: `main`
   - **Folder**: `/ (root)`

5. Clique em **Save**

### 5️⃣ Aguarde a Publicação ✨

- O site levará **1-2 minutos** para ficar no ar
- Você verá uma mensagem: `Your site is live at: https://SEU_USUARIO.github.io/site-dinheiro`

---

## 🎉 Pronto! Seu Site Está Online!

Acesse: `https://SEU_USUARIO.github.io/site-dinheiro`

**Exemplo completo:**
Se seu usuário for `joao123`, o site fica em:
```
https://joao123.github.io/site-dinheiro
```

---

## ✏️ Atualizar o Site

Depois que está no ar, qualquer mudança que fizer:

```bash
# 1. Fazer mudanças nos arquivos (HTML, CSS, JS)

# 2. Adicionar e fazer commit
git add .
git commit -m "Descrição da mudança"

# 3. Enviar para GitHub
git push
```

O site atualiza **automaticamente** em alguns minutos! 🚀

---

## 🔧 Troubleshooting

### "Permission denied (publickey)"
- Você está usando SSH. Use HTTPS em vez disso:
  ```bash
  git remote set-url origin https://github.com/SEU_USUARIO/site-dinheiro.git
  ```

### "Site não aparece"
1. Verifique se o repositório é **Public**
2. Espere 2-3 minutos
3. Vá em **Settings > Pages** e confirme que está ativado
4. Verifique se tem um `index.html` na raiz

### "GitHub Pages não aparece em Settings"
- Seu repositório pode ser privado. Repositórios privados precisam de GitHub Pro para Pages
- Mude para **Public** em Settings > Visibility

---

## 🌐 Domínio Personalizado (Opcional)

Se quiser usar um domínio próprio (tipo `www.meusite.com.br`):

1. Compre um domínio (ex: Hostinger, GoDaddy)
2. Vá em **Settings > Pages > Custom domain**
3. Digite seu domínio e salve
4. Configure o DNS do seu domínio (siga as instruções do GitHub)

---

## 📱 Compartilhar

Seu site agora é público e você pode compartilhar:
- ✅ Link direto: `https://seu_usuario.github.io/site-dinheiro`
- ✅ No WhatsApp, redes sociais, e-mail
- ✅ Totalmente de graça! 🎁

---

## 💡 Próximos Passos

1. **Monetização**: Adicione seu ID de afiliado nos links
2. **SEO**: Otimize meta tags para buscadores
3. **Analytics**: Adicione Google Analytics para acompanhar visitantes
4. **Email Marketing**: Configure a newsletter com um serviço real

---

**Pronto para colocar seu site no ar? Comece pelo Passo 1!** 🚀
