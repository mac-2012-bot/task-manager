export type Priority = "low" | "medium" | "high"

export type Category = "Cozinha" | "Limpeza" | "Compras" | "Outros"

export interface Task {
  id: string
  title: string
  description: string
  category: Category
  dueDate: string
  priority: Priority
  assignedTo: string
  completed: boolean
  createdAt: string
  points: number
}

export interface Member {
  id: string
  name: string
  points: number
  avatar?: string
}

export interface TaskFilter {
  category: Category | "all"
  assignedTo: string | "all"
  status: "all" | "pending" | "completed" | "overdue"
  priority: Priority | "all"
}

export type TaskFilters = TaskFilter
