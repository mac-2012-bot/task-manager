# 📋 Instruções para Configurar GitHub e Vercel

## 🚀 Passo 1: Criar Repositório no GitHub

1. **Acede ao GitHub**: [https://github.com](https://github.com)
2. **Clica em "New"**: Botão verde no canto superior direito
3. **Nome do repositório**: `task-manager`
4. **Descrição**: `Task Manager - Gestão de Tarefas Domésticas com React, Vite, TypeScript e Tailwind CSS`
5. **Seleciona "Public"** (repositório público)
6. **Não inicializes com README** (já tens o teu código)
7. **Clica em "Create repository"**

## 🔧 Passo 2: Ligar o Repositório Local ao GitHub

No terminal, dentro da pasta do projeto:

```bash
# Remove o remote antigo (se existir)
git remote remove origin

# Adiciona o novo remote
git remote add origin https://github.com/SEU_USERNAME/task-manager.git

# Faz push para o main
git push -u origin main
```

Substitui `SEU_USERNAME` pelo teu nome de utilizador GitHub.

## ☁️ Passo 3: Publicar no Vercel

1. **Acede ao Vercel**: [https://vercel.com](https://vercel.com)
2. **Faz login** com a tua conta GitHub
3. **Clica em "Add New" → "Project"**
4. **Seleciona o repositório `task-manager`**
5. **Configurações padrão**:
   - Framework Preset: `Vite`
   - Root Directory: `/` (deixa em branco)
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. **Clica em "Deploy"**

### 📝 Notas Importantes:

- **Variáveis de Ambiente**: Não precisas de nenhuma variável para esta app (usa LocalStorage)
- **Domínio**: O Vercel vai atribuir um domínio automático (ex: task-manager-xxx.vercel.app)
- **Atualizações**: Sempre que fizeres `git push`, o Vercel atualiza automaticamente

## 🔄 Passo 4: Configurar Domínio Personalizado (Opcional)

Se quiseres usar um domínio personalizado:

1. **Compra um domínio** (ex: Namecheap, GoDaddy)
2. **No Vercel**: Vai a Settings → Domains
3. **Adiciona o domínio** e segue as instruções para configurar os DNS

## 📱 Aceder à Aplicação

Depois do deploy no Vercel:
- URL da app: `https://task-manager-<seu-nome>.vercel.app`
- URL do repositório: `https://github.com/SEU_USERNAME/task-manager`

## 🛠️ Comandos Úteis

```bash
# Verificar status do git
git status

# Fazer commit
git add .
git commit -m "Descrição das alterações"

# Fazer push
git push

# Ver logs
git log --oneline
```

## 📄 Estrutura do Projeto

```
task-manager/
├── src/                  # Código fonte
├── public/               # Assets públicos
├── package.json          # Dependências
├── vite.config.ts        # Configuração Vite
├── tailwind.config.js    # Configuração Tailwind
└── README.md             # Documentação
```

## 🎯 Funcionalidades Implementadas

✅ **Dashboard** - Visão geral das tarefas
✅ **Gestão de Tarefas (CRUD)** - Criar, ler, atualizar, eliminar
✅ **Sistema de Membros** - Adicionar membros e atribuir tarefas
✅ **Gamificação** - Pontos por tarefa concluída
✅ **Filtros Inteligentes** - Por categoria, membro, estado, prioridade
✅ **Persistência** - LocalStorage (dados guardados no browser)
✅ **Design Responsivo** - Funciona em mobile, tablet e desktop
✅ **Modo Escuro/Claro** - Baseado nas preferências do sistema

## 🔧 Personalização

Podes personalizar:
- **Cores**: Edita `src/index.css` na secção `:root`
- **Categorias**: Adiciona mais categorias no `TaskForm.tsx`
- **Pontuação**: Modifica no `App.tsx` linha 60-62
- **Dados Iniciais**: Edita `src/data/mockData.ts`

## 🤝 Contribuir

Sinta-se à vontade para:
- Reportar issues
- Fazer pull requests
- Melhorar a documentação
- Adicionar novas funcionalidades

---

**🎉 Parabéns!** A tua aplicação Task Manager está pronta para ser usada!

Organize a sua casa de forma eficiente e divirta-se com o sistema de gamificação! 🏠✨
