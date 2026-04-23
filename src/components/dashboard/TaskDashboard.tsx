import { Task } from "../../types"
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card"
import { Badge } from "../ui/badge"
import { formatDate } from "../../lib/utils"

interface TaskDashboardProps {
  tasks: Task[]
  members: Member[]
}

import { Member } from "../../types"

export function TaskDashboard({ tasks, members }: TaskDashboardProps) {
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.completed).length
  const pendingTasks = totalTasks - completedTasks
  const overdueTasks = tasks.filter((t) => {
    const dueDate = new Date(t.dueDate)
    return !t.completed && dueDate < new Date()
  }).length

  // Pontuação por membro
  const memberScores = members.map((member) => {
    const memberTasks = tasks.filter((t) => t.assignedTo === member.id && t.completed)
    const points = memberTasks.reduce((sum, task) => sum + task.points, 0)
    return { ...member, points }
  })

  // Tarefas mais urgentes
  const urgentTasks = [...tasks]
    .filter((t) => !t.completed)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 3)

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Tarefas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTasks}</div>
            <p className="text-xs text-muted-foreground">Tarefas registadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Concluídas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{completedTasks}</div>
            <p className="text-xs text-muted-foreground">{Math.round((completedTasks / totalTasks) * 100)}% de conclusão</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{pendingTasks}</div>
            <p className="text-xs text-muted-foreground">{pendingTasks > 0 ? "Atenção necessária" : "Tudo em dia"}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Atrasadas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{overdueTasks}</div>
            <p className="text-xs text-muted-foreground">{overdueTasks > 0 ? "Tarefas em atraso!" : "Nenhum atraso"}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Ranking de Membros */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Ranking de Membros</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {memberScores
              .sort((a, b) => b.points - a.points)
              .map((member, index) => (
                <div key={member.id} className="flex items-center gap-4">
                  <span className="text-lg font-bold text-muted-foreground">{index + 1}</span>
                  <Avatar src={member.avatar} className="h-10 w-10" />
                  <div className="flex-1">
                    <p className="font-medium">{member.name}</p>
                    <p className="text-sm text-muted-foreground">{member.points} pts</p>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>

        {/* Tarefas Urgentes */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-lg">Próximas Tarefas Urgentes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {urgentTasks.length === 0 ? (
              <p className="text-sm text-muted-foreground">Nenhuma tarefa urgente</p>
            ) : (
              urgentTasks.map((task) => {
                const assignedMember = members.find((m) => m.id === task.assignedTo)
                const daysLeft = Math.ceil(
                  (new Date(task.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                )

                return (
                  <div key={task.id} className="border rounded-lg p-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium">{task.title}</h4>
                        <p className="text-sm text-muted-foreground">{task.description}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Vence em {daysLeft} dia{daysLeft !== 1 ? "s" : ""}
                        </p>
                      </div>
                      {assignedMember && (
                        <Avatar src={assignedMember.avatar} className="h-8 w-8" />
                      )}
                    </div>
                  </div>
                )
              })
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
