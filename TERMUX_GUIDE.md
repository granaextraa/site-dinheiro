# 📱 Guia Termux: GitHub Pages em 10 Minutos

## ⚡ O Essencial

Você vai:
1. ✅ Criar repositório no GitHub (via celular)
2. ✅ Enviar arquivos pelo Termux
3. ✅ Ativar GitHub Pages
4. ✅ Pronto! Site online

---

## 📝 PASSO 1: Criar Token no GitHub

1. Abra seu navegador do celular
2. Acesse: https://github.com/settings/tokens/new
3. Preencha:
   - **Token name**: `termux-token`
   - **Expiration**: `No expiration`
   - **Select scopes**: Marque apenas ✅ `repo`
4. Clique: **Generate token**
5. **Copie o token** (vai parecer algo como: `ghp_abc123...`)
6. **Salve em um lugar seguro** (você vai usar em breve)

---

## 🏢 PASSO 2: Criar Repositório

1. Acesse: https://github.com/new
2. Preencha:
   - **Repository name**: `site-dinheiro`
   - **Public**: ✅ Marque esta opção
3. Clique: **Create repository**

✅ Repositório criado!

---

## 🔧 PASSO 3: Configurar Git no Termux

Cole **linha por linha** no Termux:

```bash
cd ~/claude-code-termux/site-dinheiro
```

Pressione Enter. Depois:

```bash
git config user.name "Seu Nome"
```

Depois:

```bash
git config user.email "seu-email@gmail.com"
```

Depois:

```bash
git branch -M main
```

---

## 🚀 PASSO 4: Conectar GitHub

Cole no Termux (substitua `SEU_USUARIO` pelo seu usuário do GitHub):

```bash
git remote add origin https://github.com/SEU_USUARIO/site-dinheiro.git
```

**Exemplo real** (se seu usuário é `joao123`):
```bash
git remote add origin https://github.com/joao123/site-dinheiro.git
```

---

## 📤 PASSO 5: Enviar Arquivos

Cole no Termux:

```bash
git push -u origin main
```

Ele vai pedir:
- **Username**: Seu usuário do GitHub
- **Password**: **Cole o token que você gerou** (não a senha do GitHub!)

✅ Arquivos enviados!

---

## ⚙️ PASSO 6: Ativar GitHub Pages

1. Abra seu celular no navegador
2. Acesse: `https://github.com/SEU_USUARIO/site-dinheiro`
3. Clique em **Settings** (ícone engrenagem)
4. Menu esquerda: **Pages**
5. Em **Build and deployment**:
   - **Source**: Selecione `Deploy from a branch`
   - **Branch**: Selecione `main`
   - **Folder**: Selecione `/ (root)`
6. Clique: **Save**

✅ Configurado!

---

## 🌐 PASSO 7: Seu Site Está Online!

Aguarde **2-3 minutos** e acesse:

```
https://SEU_USUARIO.github.io/site-dinheiro
```

**Exemplo:**
```
https://joao123.github.io/site-dinheiro
```

🎉 **Pronto! Site no ar!**

---

## 📱 Testar no Celular

Abra o navegador do seu celular e acesse o link acima. Veja seu site funcionando 100%! 📱

---

## 🔄 Atualizar o Site (Depois)

Se quiser mudar algo (HTML, CSS, JS):

1. No Termux, entre na pasta:
```bash
cd ~/claude-code-termux/site-dinheiro
```

2. Edite o arquivo (use nano ou outro editor)

3. Envie as mudanças:
```bash
git add .
git commit -m "Descrição da mudança"
git push
```

4. Aguarde 2 minutos e recarregue o site

---

## ❓ Deu Erro? Veja Aqui

### "Permission denied"
- Você pode estar usando SSH
- Tente em vez disso:
```bash
git remote remove origin
git remote add origin https://github.com/SEU_USUARIO/site-dinheiro.git
git push -u origin main
```

### "Authentication failed"
- Você colou a senha em vez do token
- Regenere o token (Passo 1) e tente de novo

### "Site ainda não aparece"
- Espere 3-5 minutos
- Recarregue a página (Ctrl+Shift+R ou limpe cache)
- Vá em Settings > Pages e verifique se está ativado

### "Erro ao fazer git push"
- Verifique internet
- Tente: `git push -u origin main` de novo

---

## 💡 Pronto!

✅ Seu site está **totalmente online**  
✅ Pode compartilhar o link  
✅ Sem custos  
✅ Totalmente de graça pelo GitHub Pages  

---

## 🎯 Próximos Passos

1. **Monetizar**: Adicione seus links de afiliado (Amazon/Hotmart)
2. **Compartilhar**: Envie o link para amigos/redes sociais
3. **Domínio**: Compre um domínio .com.br (opcional, depois)

---

**Parabéns! 🎉 Seu site está no ar!**
