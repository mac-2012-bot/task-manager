import { useState, useEffect } from "react"
import { Task, Member, TaskFilter } from "./types"
import { useLocalStorage } from "./hooks/useLocalStorage"
import { members as initialMembers, tasks as initialTasks } from "./data/mockData"

import { TaskForm } from "./components/tasks/TaskForm"
import { TaskList } from "./components/tasks/TaskList"
import { TaskFiltersComponent } from "./components/tasks/TaskFilters"
import { TaskDashboard } from "./components/dashboard/TaskDashboard"
import { MemberList } from "./components/members/MemberList"
import { Button } from "./components/ui/button"
import { Plus, LayoutDashboard } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card"

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", initialTasks)
  const [members, setMembers] = useLocalStorage<Member[]>("members", initialMembers)
  const [filters, setFilters] = useState<TaskFilter>({
    category: "all",
    assignedTo: "all",
    status: "all",
    priority: "all",
  })
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [activeTab, setActiveTab] = useState<"dashboard" | "tasks" | "members">("dashboard")

  // Categorias disponíveis
  const categories = ["Cozinha", "Limpeza", "Compras", "Outros"] as const
  const priorities = ["low", "medium", "high"] as const

  // Adicionar pontos a um membro
  const handleAddPoints = (memberId: string, points: number) => {
    setMembers(
      members.map((member) =>
        member.id === memberId ? { ...member, points: member.points + points } : member
      )
    )
  }

  // Criar/Atualizar tarefa
  const handleSubmitTask = (taskData: Omit<Task, "id" | "completed" | "createdAt" | "points">) => {
    if (editingTask) {
      // Atualizar tarefa existente
      setTasks(
        tasks.map((task) =>
          task.id === editingTask.id ? { ...task, ...taskData } : task
        )
      )
      setEditingTask(null)
    } else {
      // Criar nova tarefa
      const newTask: Task = {
        ...taskData,
        id: Date.now().toString(),
        completed: false,
        createdAt: new Date().toISOString(),
        points: taskData.priority === "high" ? 20 : taskData.priority === "medium" ? 15 : 10,
      }
      setTasks([...tasks, newTask])
    }
    setIsTaskFormOpen(false)
  }

  // Alternar estado da tarefa
  const handleToggleComplete = (taskId: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    )
    
    // Adicionar pontos se a tarefa for concluída
    const task = tasks.find((t) => t.id === taskId)
    if (task && !task.completed) {
      setMembers(
        members.map((member) =>
          member.id === task.assignedTo ? { ...member, points: member.points + task.points } : member
        )
      )
    }
  }

  // Editar tarefa
  const handleEditTask = (task: Task) => {
    setEditingTask(task)
    setIsTaskFormOpen(true)
  }

  // Eliminar tarefa
  const handleDeleteTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId))
  }

  // Filtrar tarefas
  const filteredTasks = tasks.filter((task) => {
    const matchesCategory = filters.category === "all" || task.category === filters.category
    const matchesAssignedTo = filters.assignedTo === "all" || task.assignedTo === filters.assignedTo
    const matchesStatus =
      filters.status === "all" ||
      (filters.status === "pending" && !task.completed) ||
      (filters.status === "completed" && task.completed) ||
      (filters.status === "overdue" && !task.completed && new Date(task.dueDate) < new Date())
    const matchesPriority = filters.priority === "all" || task.priority === filters.priority

    return matchesCategory && matchesAssignedTo && matchesStatus && matchesPriority
  })

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Gestor de Tarefas Domésticas</h1>
            <p className="text-muted-foreground">Organize as tarefas da sua casa de forma simples e eficiente</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activeTab === "dashboard" ? "default" : "outline"}
            onClick={() => setActiveTab("dashboard")}
            className="gap-2"
          >
            <LayoutDashboard className="h-4 w-4" />
            Dashboard
          </Button>
          <Button
            variant={activeTab === "tasks" ? "default" : "outline"}
            onClick={() => setActiveTab("tasks")}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Tarefas
          </Button>
          <Button
            variant={activeTab === "members" ? "default" : "outline"}
            onClick={() => setActiveTab("members")}
            className="gap-2"
          >
            <Plus className="h-4 w-4" />
            Membros
          </Button>
        </div>

        {/* Conteúdo dinâmico */}
        {activeTab === "dashboard" && (
          <TaskDashboard tasks={tasks} members={members} />
        )}

        {activeTab === "tasks" && (
          <>
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Painel de Tarefas</CardTitle>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => {
                    setEditingTask(null)
                    setIsTaskFormOpen(true)
                  }}
                  className="mb-4"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Tarefa
                </Button>

                <TaskFiltersComponent
                  filters={filters}
                  onFilterChange={setFilters}
                  categories={categories}
                  members={members}
                  priorities={priorities}
                />

                <TaskList
                  tasks={filteredTasks}
                  onToggleComplete={handleToggleComplete}
                  onEdit={handleEditTask}
                  onDelete={handleDeleteTask}
                  members={members}
                  filter={filters.status}
                />
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "members" && (
          <MemberList members={members} onAddPoints={handleAddPoints} />
        )}

        {/* Formulário de Tarefa */}
        <TaskForm
          open={isTaskFormOpen}
          onOpenChange={setIsTaskFormOpen}
          onSubmit={handleSubmitTask}
          members={members}
          editingTask={editingTask}
        />
      </div>
    </div>
  )
}

export default App
