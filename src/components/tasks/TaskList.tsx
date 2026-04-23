import { Task } from "../../types"
import { TaskItem } from "./TaskItem"
import { Member } from "../../types"

interface TaskListProps {
  tasks: Task[]
  onToggleComplete: (taskId: string) => void
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
  members: Member[]
  filter: "all" | "pending" | "completed" | "overdue"
}

export function TaskList({ tasks, onToggleComplete, onEdit, onDelete, members, filter }: TaskListProps) {
  // Filtrar tarefas
  let filteredTasks = tasks

  if (filter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed)
  } else if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed)
  } else if (filter === "overdue") {
    const now = new Date()
    filteredTasks = tasks.filter((task) => {
      const dueDate = new Date(task.dueDate)
      return !task.completed && dueDate < now
    })
  }

  if (filteredTasks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          {filter === "all" && "Nenhuma tarefa encontrada"}
          {filter === "pending" && "Nenhuma tarefa pendente"}
          {filter === "completed" && "Nenhuma tarefa concluída"}
          {filter === "overdue" && "Nenhuma tarefa em atraso"}
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {filteredTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
          members={members}
        />
      ))}
    </div>
  )
}
