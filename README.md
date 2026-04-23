# 🏠 Task Manager - Gestão de Tarefas Domésticas

Uma aplicação web moderna para gerir tarefas domésticas com sistema de membros, gamificação e filtros inteligentes.

## 🚀 Tecnologias Utilizadas

- **Framework**: React + Vite.js
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Componentes**: Componentes UI customizados (Card, Button, Dialog, etc.)
- **Ícones**: Lucide React
- **Estado**: LocalStorage para persistência
- **Design**: Clean, minimalista e responsivo

## 📋 Funcionalidades

### ✅ Dashboard
- Visão geral das tarefas (total, concluídas, pendentes, atrasadas)
- Ranking de membros por pontos
- Próximas tarefas urgentes

### 📝 Gestão de Tarefas (CRUD)
- Criar, ler, atualizar e eliminar tarefas
- Cada tarefa tem:
  - Título
  - Descrição
  - Categoria (Cozinha, Limpeza, Compras, Outros)
  - Data de vencimento
  - Nível de prioridade (Baixa, Média, Alta)
  - Membro responsável
  - Sistema de pontos automático

### 👥 Sistema de Membros
- Adicionar membros da família
- Atribuir tarefas a membros específicos
- Sistema de gamificação com pontos
- Ranking de membros

### 🎮 Gamificação
- Pontos por tarefa concluída
- Sistema de badges simples
- Ranking de membros
- Adicionar pontos manualmente

### 🔍 Filtros Inteligentes
- Filtrar por categoria
- Filtrar por membro responsável
- Filtrar por estado (pendente, concluída, atrasada)
- Filtrar por prioridade

### 🎨 Design & UX
- Interface clean e minimalista
- Responsivo (mobile-friendly)
- Paleta de cores suaves (modo claro/escuro)
- Animações subtis ao completar tarefas
- Checkmark animado

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── tasks/          # Componentes de tarefas
│   ├── members/        # Componentes de membros
│   ├── dashboard/      # Componentes do dashboard
│   └── ui/             # Componentes UI reutilizáveis
├── data/               # Dados mock
├── hooks/              # Hooks personalizados
├── lib/                # Utilitários
├── types.ts            # Tipagens TypeScript
└── App.tsx             # Componente principal
```

## 🛠️ Como Começar

### Pré-requisitos

- Node.js (v18+)
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
cd /home/the-agent/.openclaw/workspace/task-manager
git clone <url-do-repositorio> .
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra no navegador:
```
http://localhost:5173
```

## 📊 Dados Iniciais

A aplicação vem com dados mock pré-carregados:

### Membros
- Sérgio (10 pts iniciais)
- Maria (10 pts iniciais)
- João (10 pts iniciais)
- Ana (10 pts iniciais)

### Tarefas
- 5 tarefas de exemplo com diferentes categorias, prioridades e prazos
- Dados de vencimento variados (alguns já vencidos, outros por vir)

## 🎯 Pontuação

- **Prioridade Baixa**: 10 pontos
- **Prioridade Média**: 15 pontos
- **Prioridade Alta**: 20 pontos

## 🔄 Persistência

Todos os dados são guardados no **LocalStorage** do navegador:
- Tarefas
- Membros
- Filtros

Os dados permanecem mesmo após fechar o navegador.

## 📱 Responsividade

A aplicação é fully responsive e funciona em:
- Desktop
- Tablet
- Mobile

## 🎨 Personalização

### Modo Escuro/Claro
A aplicação suporta modo escuro automático baseado nas preferências do sistema.

### Cores
Pode personalizar as cores editando o arquivo `src/index.css` na secção `:root` e `.dark`.

### Categorias
Para adicionar mais categorias, edite o array `categories` no componente `TaskFilters.tsx` e adicione as novas categorias no `TaskForm.tsx`.

## 🚀 Próximos Passos (Opcionais)

Se quiser evoluir esta aplicação, aqui ficam algumas ideias:

1. **Backend**: Adicionar um backend com Node.js/Express ou Firebase
2. **Autenticação**: Login com Google/GitHub
3. **Notificações**: Notificações por email ou browser
4. **Exportar/Importar**: Exportar dados para JSON
5. **Calendário**: Integração com Google Calendar
6. **API Externa**: Integração com APIs de supermercados para lista de compras
7. **Multi-utilizador**: Sistema de contas separadas
8. **Relatórios**: Estatísticas semanais/mensais
9. **Mobile App**: Transformar em PWA ou app nativo
10. **IA**: Sugestões de tarefas baseadas em padrões

## 📝 Notas

- A aplicação usa **React 18** com Strict Mode
- TypeScript para tipagem forte
- Tailwind CSS para estilização rápida
- Componentes UI reutilizáveis
- Animações suaves com CSS
- Performance otimizada

## 🤝 Contribuir

Sinta-se à vontade para:
- Reportar issues
- Sugerir melhorias
- Fazer pull requests
- Melhorar a documentação

## 📄 Licença

Este projeto é open source e pode ser usado livremente.

---

**Bom trabalho!** 🎉

Organize a sua casa de forma eficiente e divirta-se com o sistema de gamificação!
