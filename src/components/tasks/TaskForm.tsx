import { useState } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Textarea } from "../ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../ui/dialog"
import { Category, Priority, Member } from "../../types"
import { formatDate } from "../../lib/utils"

interface TaskFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSubmit: (task: Omit<Task, "id" | "completed" | "createdAt" | "points">) => void
  members: Member[]
  editingTask?: Task | null
}

import { Task } from "../../types"

export function TaskForm({ open, onOpenChange, onSubmit, members, editingTask }: TaskFormProps) {
  const [title, setTitle] = useState(editingTask?.title || "")
  const [description, setDescription] = useState(editingTask?.description || "")
  const [category, setCategory] = useState<Category>(editingTask?.category || "Cozinha")
  const [dueDate, setDueDate] = useState(editingTask?.dueDate || new Date().toISOString())
  const [priority, setPriority] = useState<Priority>(editingTask?.priority || "medium")
  const [assignedTo, setAssignedTo] = useState(editingTask?.assignedTo || members[0]?.id || "")

  const handleSubmit = () => {
    onSubmit({
      title,
      description,
      category,
      dueDate,
      priority,
      assignedTo,
    })
    // Reset form
    setTitle("")
    setDescription("")
    setCategory("Cozinha")
    setDueDate(new Date().toISOString())
    setPriority("medium")
    setAssignedTo(members[0]?.id || "")
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>{editingTask ? "Editar Tarefa" : "Nova Tarefa"}</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <label htmlFor="title" className="text-sm font-medium">Título</label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Limpar cozinha"
            />
          </div>

          <div className="grid gap-2">
            <label htmlFor="description" className="text-sm font-medium">Descrição</label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Detalhes sobre a tarefa..."
              rows={3}
            />
          </div>

          <div className="grid gap-2">
            <label htmlFor="category" className="text-sm font-medium">Categoria</label>
            <Select value={category} onValueChange={(value) => setCategory(value as Category)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione uma categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Cozinha">Cozinha</SelectItem>
                <SelectItem value="Limpeza">Limpeza</SelectItem>
                <SelectItem value="Compras">Compras</SelectItem>
                <SelectItem value="Outros">Outros</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <label htmlFor="dueDate" className="text-sm font-medium">Data de Vencimento</label>
            <Input
              id="dueDate"
              type="date"
              value={dueDate.split("T")[0]}
              onChange={(e) => setDueDate(e.target.value)}
            />
          </div>

          <div className="grid gap-2">
            <label htmlFor="priority" className="text-sm font-medium">Prioridade</label>
            <Select value={priority} onValueChange={(value) => setPriority(value as Priority)}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione a prioridade" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Baixa</SelectItem>
                <SelectItem value="medium">Média</SelectItem>
                <SelectItem value="high">Alta</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <label htmlFor="assignedTo" className="text-sm font-medium">Atribuir a</label>
            <Select value={assignedTo} onValueChange={setAssignedTo}>
              <SelectTrigger>
                <SelectValue placeholder="Selecione um membro" />
              </SelectTrigger>
              <SelectContent>
                {members.map((member) => (
                  <SelectItem key={member.id} value={member.id}>
                    {member.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit}>
            {editingTask ? "Atualizar" : "Criar"} Tarefa
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
