import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Edit, Trash2, Users, UserPlus, UserMinus } from "lucide-react"

interface Team {
  id: string
  name: string
  description: string
  memberCount: number
  createdAt: string
  leader: {
    id: string
    name: string
    avatar?: string
  }
}

interface TeamMember {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
  joinedAt: string
}

interface TeamManagementProps {
  isOpen: boolean
  onClose: () => void
  teams: Team[]
  onTeamsChange: (teams: Team[]) => void
}

const mockTeams: Team[] = [
  {
    id: "1",
    name: "销售团队",
    description: "负责客户开发和项目销售",
    memberCount: 5,
    createdAt: "2024-01-01",
    leader: { id: "1", name: "张经理", avatar: "" }
  },
  {
    id: "2",
    name: "BD团队",
    description: "商务拓展和达人资源开发",
    memberCount: 3,
    createdAt: "2024-01-01",
    leader: { id: "2", name: "李总监", avatar: "" }
  },
  {
    id: "3",
    name: "运营团队",
    description: "项目执行和活动运营",
    memberCount: 4,
    createdAt: "2024-01-01",
    leader: { id: "3", name: "王主管", avatar: "" }
  }
]

const mockMembers: TeamMember[] = [
  { id: "1", name: "张经理", email: "zhang@inly.com", role: "销售", joinedAt: "2024-01-01" },
  { id: "2", name: "李总监", email: "li@inly.com", role: "管理员", joinedAt: "2024-01-01" },
  { id: "3", name: "王主管", email: "wang@inly.com", role: "销售", joinedAt: "2024-01-01" },
  { id: "4", name: "赵专员", email: "zhao@inly.com", role: "BD", joinedAt: "2024-01-02" },
  { id: "5", name: "刘助理", email: "liu@inly.com", role: "BD", joinedAt: "2024-01-02" }
]

export default function TeamManagement({ isOpen, onClose, teams: initialTeams, onTeamsChange }: TeamManagementProps) {
  const [teams, setTeams] = useState<Team[]>(initialTeams.length > 0 ? initialTeams : mockTeams)
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null)
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [isAddTeamOpen, setIsAddTeamOpen] = useState(false)
  const [isEditTeamOpen, setIsEditTeamOpen] = useState(false)
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false)
  const [editingTeam, setEditingTeam] = useState<Team | null>(null)
  const [newTeam, setNewTeam] = useState({
    name: "",
    description: "",
    leaderId: ""
  })
  const [newMember, setNewMember] = useState({
    userId: "",
    role: ""
  })

  const handleAddTeam = () => {
    if (!newTeam.name || !newTeam.description) return
    
    const leader = mockMembers.find(m => m.id === newTeam.leaderId) || mockMembers[0]
    const team: Team = {
      id: Date.now().toString(),
      name: newTeam.name,
      description: newTeam.description,
      memberCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      leader: {
        id: leader.id,
        name: leader.name,
        avatar: leader.avatar
      }
    }
    
    const updatedTeams = [...teams, team]
    setTeams(updatedTeams)
    onTeamsChange(updatedTeams)
    setNewTeam({ name: "", description: "", leaderId: "" })
    setIsAddTeamOpen(false)
  }

  const handleEditTeam = (team: Team) => {
    setEditingTeam({ ...team })
    setIsEditTeamOpen(true)
  }

  const handleUpdateTeam = () => {
    if (!editingTeam) return
    
    const updatedTeams = teams.map(t => t.id === editingTeam.id ? editingTeam : t)
    setTeams(updatedTeams)
    onTeamsChange(updatedTeams)
    setEditingTeam(null)
    setIsEditTeamOpen(false)
  }

  const handleDeleteTeam = (teamId: string) => {
    const team = teams.find(t => t.id === teamId)
    if (team && team.memberCount > 0) {
      alert(`无法删除团队 "${team.name}"，还有 ${team.memberCount} 个成员`)
      return
    }
    
    if (confirm("确定要删除这个团队吗？")) {
      const updatedTeams = teams.filter(t => t.id !== teamId)
      setTeams(updatedTeams)
      onTeamsChange(updatedTeams)
    }
  }

  const handleViewTeamMembers = (team: Team) => {
    setSelectedTeam(team)
    // 模拟获取团队成员数据
    const members = mockMembers.slice(0, team.memberCount)
    setTeamMembers(members)
  }

  const handleAddMember = () => {
    if (!newMember.userId || !selectedTeam) return
    
    const user = mockMembers.find(m => m.id === newMember.userId)
    if (!user) return
    
    const member: TeamMember = {
      ...user,
      role: newMember.role || user.role,
      joinedAt: new Date().toISOString().split('T')[0]
    }
    
    setTeamMembers([...teamMembers, member])
    
    // 更新团队成员数量
    const updatedTeams = teams.map(t => 
      t.id === selectedTeam.id 
        ? { ...t, memberCount: t.memberCount + 1 }
        : t
    )
    setTeams(updatedTeams)
    onTeamsChange(updatedTeams)
    
    setNewMember({ userId: "", role: "" })
    setIsAddMemberOpen(false)
  }

  const handleRemoveMember = (memberId: string) => {
    if (confirm("确定要移除这个成员吗？")) {
      setTeamMembers(teamMembers.filter(m => m.id !== memberId))
      
      if (selectedTeam) {
        const updatedTeams = teams.map(t => 
          t.id === selectedTeam.id 
            ? { ...t, memberCount: Math.max(0, t.memberCount - 1) }
            : t
        )
        setTeams(updatedTeams)
        onTeamsChange(updatedTeams)
      }
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            团队管理
          </DialogTitle>
          <DialogDescription>
            管理团队和成员配置
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 团队列表 */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">团队列表</h3>
              <Button onClick={() => setIsAddTeamOpen(true)} size="sm">
                <Plus className="w-4 h-4 mr-2" />
                添加团队
              </Button>
            </div>

            <Card>
              <CardContent className="pt-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>团队名称</TableHead>
                      <TableHead>负责人</TableHead>
                      <TableHead>成员数</TableHead>
                      <TableHead>操作</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teams.map((team) => (
                      <TableRow key={team.id}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{team.name}</div>
                            <div className="text-sm text-gray-500">{team.description}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="w-6 h-6">
                              <AvatarImage src={team.leader.avatar} />
                              <AvatarFallback>{team.leader.name[0]}</AvatarFallback>
                            </Avatar>
                            <span className="text-sm">{team.leader.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{team.memberCount}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewTeamMembers(team)}
                            >
                              <Users className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEditTeam(team)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteTeam(team.id)}
                              disabled={team.memberCount > 0}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* 团队成员 */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">
                {selectedTeam ? `${selectedTeam.name} - 成员列表` : "选择团队查看成员"}
              </h3>
              {selectedTeam && (
                <Button onClick={() => setIsAddMemberOpen(true)} size="sm">
                  <UserPlus className="w-4 h-4 mr-2" />
                  添加成员
                </Button>
              )}
            </div>

            <Card>
              <CardContent className="pt-6">
                {selectedTeam ? (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>成员</TableHead>
                        <TableHead>角色</TableHead>
                        <TableHead>加入时间</TableHead>
                        <TableHead>操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {teamMembers.map((member) => (
                        <TableRow key={member.id}>
                          <TableCell>
                            <div className="flex items-center gap-3">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={member.avatar} />
                                <AvatarFallback>{member.name[0]}</AvatarFallback>
                              </Avatar>
                              <div>
                                <div className="font-medium">{member.name}</div>
                                <div className="text-sm text-gray-500">{member.email}</div>
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{member.role}</Badge>
                          </TableCell>
                          <TableCell>{member.joinedAt}</TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleRemoveMember(member.id)}
                            >
                              <UserMinus className="w-4 h-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    请选择一个团队查看成员信息
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            关闭
          </Button>
        </DialogFooter>
      </DialogContent>

      {/* 添加团队对话框 */}
      <Dialog open={isAddTeamOpen} onOpenChange={setIsAddTeamOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>添加新团队</DialogTitle>
            <DialogDescription>
              创建新的团队
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="team-name">团队名称</Label>
              <Input
                id="team-name"
                value={newTeam.name}
                onChange={(e) => setNewTeam({...newTeam, name: e.target.value})}
                placeholder="请输入团队名称"
              />
            </div>
            <div>
              <Label htmlFor="team-description">团队描述</Label>
              <Textarea
                id="team-description"
                value={newTeam.description}
                onChange={(e) => setNewTeam({...newTeam, description: e.target.value})}
                placeholder="请输入团队描述"
                rows={3}
              />
            </div>
            <div>
              <Label htmlFor="team-leader">团队负责人</Label>
              <Select value={newTeam.leaderId} onValueChange={(value) => setNewTeam({...newTeam, leaderId: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="选择团队负责人" />
                </SelectTrigger>
                <SelectContent>
                  {mockMembers.map((member) => (
                    <SelectItem key={member.id} value={member.id}>
                      {member.name} - {member.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddTeamOpen(false)}>
              取消
            </Button>
            <Button onClick={handleAddTeam}>
              添加团队
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 编辑团队对话框 */}
      <Dialog open={isEditTeamOpen} onOpenChange={setIsEditTeamOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>编辑团队</DialogTitle>
            <DialogDescription>
              修改团队信息
            </DialogDescription>
          </DialogHeader>
          {editingTeam && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-team-name">团队名称</Label>
                <Input
                  id="edit-team-name"
                  value={editingTeam.name}
                  onChange={(e) => setEditingTeam({...editingTeam, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="edit-team-description">团队描述</Label>
                <Textarea
                  id="edit-team-description"
                  value={editingTeam.description}
                  onChange={(e) => setEditingTeam({...editingTeam, description: e.target.value})}
                  rows={3}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditTeamOpen(false)}>
              取消
            </Button>
            <Button onClick={handleUpdateTeam}>
              保存更改
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 添加成员对话框 */}
      <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>添加团队成员</DialogTitle>
            <DialogDescription>
              为 {selectedTeam?.name} 添加新成员
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="member-user">选择用户</Label>
              <Select value={newMember.userId} onValueChange={(value) => setNewMember({...newMember, userId: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="选择要添加的用户" />
                </SelectTrigger>
                <SelectContent>
                  {mockMembers.filter(m => !teamMembers.find(tm => tm.id === m.id)).map((member) => (
                    <SelectItem key={member.id} value={member.id}>
                      {member.name} - {member.email}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="member-role">角色</Label>
              <Select value={newMember.role} onValueChange={(value) => setNewMember({...newMember, role: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="选择角色" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="销售">销售</SelectItem>
                  <SelectItem value="BD">BD</SelectItem>
                  <SelectItem value="管理员">管理员</SelectItem>
                  <SelectItem value="运营">运营</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddMemberOpen(false)}>
              取消
            </Button>
            <Button onClick={handleAddMember}>
              添加成员
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Dialog>
  )
}