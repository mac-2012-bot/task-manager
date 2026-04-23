import { Member } from "../../types"
import { Avatar } from "../ui/avatar"
import { Badge } from "../ui/badge"

interface MemberListProps {
  members: Member[]
  onAddPoints: (memberId: string, points: number) => void
}

export function MemberList({ members, onAddPoints }: MemberListProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Membros da Família</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {members.map((member) => (
          <div
            key={member.id}
            className="bg-card border rounded-lg p-4 flex items-center gap-4"
          >
            <Avatar src={member.avatar} className="h-12 w-12" />
            <div className="flex-1">
              <h3 className="font-medium">{member.name}</h3>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant="outline" className="text-sm">
                  {member.points} pts
                </Badge>
                <button
                  onClick={() => onAddPoints(member.id, 5)}
                  className="text-xs text-green-600 hover:text-green-800"
                >
                  +5 pts
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
