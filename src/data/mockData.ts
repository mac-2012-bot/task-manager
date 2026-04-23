import { Task, Member } from "../types"

// Membros da família
const members: Member[] = [
  { id: "1", name: "Sérgio", points: 0, avatar: "https://i.pravatar.cc/40?u=sergio" },
  { id: "2", name: "Maria", points: 0, avatar: "https://i.pravatar.cc/40?u=maria" },
  { id: "3", name: "João", points: 0, avatar: "https://i.pravatar.cc/40?u=joao" },
  { id: "4", name: "Ana", points: 0, avatar: "https://i.pravatar.cc/40?u=ana" },
]

// Tarefas mock
const tasks: Task[] = [
  {
    id: "1",
    title: "Fazer compras",
    description: "Comprar leite, ovos, pão e fruta",
    category: "Compras",
    dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "high",
    assignedTo: "1",
    completed: false,
    createdAt: new Date().toISOString(),
    points: 10,
  },
  {
    id: "2",
    title: "Limpar cozinha",
    description: "Passar pano nos balcões e chão",
    category: "Limpeza",
    dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "medium",
    assignedTo: "2",
    completed: false,
    createdAt: new Date().toISOString(),
    points: 15,
  },
  {
    id: "3",
    title: "Preparar jantar",
    description: "Fazer massa com molho de tomate",
    category: "Cozinha",
    dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "low",
    assignedTo: "3",
    completed: true,
    createdAt: new Date().toISOString(),
    points: 20,
  },
  {
    id: "4",
    title: "Aspirar sala",
    description: "Aspirar o chão e tapetes",
    category: "Limpeza",
    dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "medium",
    assignedTo: "4",
    completed: false,
    createdAt: new Date().toISOString(),
    points: 12,
  },
  {
    id: "5",
    title: "Comprar presentes",
    description: "Comprar presentes para o aniversário da mãe",
    category: "Compras",
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    priority: "high",
    assignedTo: "1",
    completed: false,
    createdAt: new Date().toISOString(),
    points: 25,
  },
]

export { members, tasks }
