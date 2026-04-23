import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { Button } from "../ui/button"
import { Filter } from "lucide-react"
import { TaskFilter, Category, Priority } from "../../types"

interface TaskFiltersProps {
  filters: TaskFilter
  onFilterChange: (filters: TaskFilter) => void
  categories: Category[]
  members: Member[]
  priorities: Priority[]
}

import { Member } from "../../types"

export function TaskFiltersComponent({ filters, onFilterChange, categories, members, priorities }: TaskFiltersProps) {
  return (
    <div className="bg-card border rounded-lg p-4 mb-6">
      <div className="flex items-center gap-4 mb-4">
        <h3 className="font-semibold flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filtros
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Categoria</label>
          <Select
            value={filters.category}
            onValueChange={(value) => onFilterChange({ ...filters, category: value as Category | "all" })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Todas as categorias" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as categorias</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Atribuído a</label>
          <Select
            value={filters.assignedTo}
            onValueChange={(value) => onFilterChange({ ...filters, assignedTo: value })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Todos os membros" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os membros</SelectItem>
              {members.map((member) => (
                <SelectItem key={member.id} value={member.id}>
                  {member.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Estado</label>
          <Select
            value={filters.status}
            onValueChange={(value) => onFilterChange({ ...filters, status: value as any })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Todos os estados" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os estados</SelectItem>
              <SelectItem value="pending">Pendentes</SelectItem>
              <SelectItem value="completed">Concluídas</SelectItem>
              <SelectItem value="overdue">Atrasadas</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Prioridade</label>
          <Select
            value={filters.priority}
            onValueChange={(value) => onFilterChange({ ...filters, priority: value as Priority | "all" })
            }
          >
            <SelectTrigger>
              <SelectValue placeholder="Todas as prioridades" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todas as prioridades</SelectItem>
              {priorities.map((priority) => (
                <SelectItem key={priority} value={priority}>
                  {priority.charAt(0).toUpperCase() + priority.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-end">
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => onFilterChange({ category: "all", assignedTo: "all", status: "all", priority: "all" })
            }
          >
            Limpar Filtros
          </Button>
        </div>
      </div>
    </div>
  )
}
