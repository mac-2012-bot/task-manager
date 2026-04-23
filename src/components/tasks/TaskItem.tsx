import { useState } from "react"
import { Check, MoreVertical, Trash2, Edit } from "lucide-react"
import { Task } from "../../types"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { formatDate, getPriorityColor, getPriorityLabel } from "../../lib/utils"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { Avatar } from "../ui/avatar"

interface TaskItemProps {
  task: Task
  onToggleComplete: (taskId: string) => void
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
  members: Member[]
}

import { Member } from "../../types"

export function TaskItem({ task, onToggleComplete, onEdit, onDelete, members }: TaskItemProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  const assignedMember = members.find((m) => m.id === task.assignedTo)

  const handleComplete = () => {
    setIsAnimating(true)
    setTimeout(() => setIsAnimating(false), 1000)
    onToggleComplete(task.id)
  }

  return (
    <div
      className={`bg-card border rounded-lg p-4 mb-3 transition-all ${
        task.completed ? "opacity-70" : ""
      } ${isAnimating ? "animate-fade-in" : ""}`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <button
            onClick={handleComplete}
            className={`mt-1 p-1 rounded-full border-2 transition-all ${
              task.completed
                ? "bg-green-500 border-green-500 text-white"
                : "border-gray-300 hover:border-green-500"
            }`}
            aria-label={task.completed ? "Tarefa concluída" : "Marcar como concluída"}
          >
            {task.completed && <Check className="h-4 w-4" />}
          </button>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className={`font-medium ${task.completed ? "line-through" : ""}`}>{task.title}</h3>
              {!task.completed && (
                <Badge className={getPriorityColor(task.priority)}>
                  {getPriorityLabel(task.priority)}
                </Badge>
              )}
            </div>

            <p className={`text-sm text-muted-foreground mb-2 ${task.completed ? "line-through" : ""}`}>
              {task.description}
            </p>

            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                {task.category}
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                {formatDate(task.dueDate)}
              </span>
              {task.completed && (
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                  +{task.points} pts
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {assignedMember && (
            <Avatar src={assignedMember.avatar} className="h-8 w-8" />
          )}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(task)}>
                <Edit className="mr-2 h-4 w-4" /> Editar
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDelete(task.id)} className="text-destructive">
                <Trash2 className="mr-2 h-4 w-4" /> Eliminar
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
