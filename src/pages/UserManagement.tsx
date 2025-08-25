import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/AuthContext"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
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
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import RoleManagement from "@/components/RoleManagement"
import TeamManagement from "@/components/TeamManagement"
import { Plus, Edit, Trash2, Search, UserCheck, UserX, Shield, Users } from "lucide-react"

interface User {
  id: string
  name: string
  email: string
  role: string
  team: string
  status: "active" | "inactive"
  permissions: string[]
  createdAt: string
}

interface Role {
  id: string
  name: string
  description: string
  permissions: string[]
  userCount: number
  createdAt: string
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "张三",
    email: "zhangsan@inly.com",
    role: "超级管理员",
    team: "管理团队",
    status: "active",
    permissions: ["用户管理", "角色管理", "系统设置", "数据导出", "项目管理", "达人管理"],
    createdAt: "2024-01-15"
  },
  {
    id: "2",
    name: "李四",
    email: "lisi@inly.com",
    role: "管理员",
    team: "运营团队",
    status: "active",
    permissions: ["项目管理", "达人管理", "数据查看"],
    createdAt: "2024-01-20"
  },
  {
    id: "3",
    name: "王五",
    email: "wangwu@inly.com",
    role: "销售",
    team: "销售团队",
    status: "active",
    permissions: ["项目管理", "数据查看"],
    createdAt: "2024-02-01"
  }
]

const mockRoles: Role[] = [
  {
    id: "1",
    name: "超级管理员",
    description: "拥有系统所有权限",
    permissions: ["用户管理", "角色管理", "系统设置", "数据导出", "项目管理", "达人管理", "活动管理", "数据分析"],
    userCount: 1,
    createdAt: "2024-01-01"
  },
  {
    id: "2",
    name: "管理员",
    description: "拥有业务管理权限",
    permissions: ["项目管理", "达人管理", "活动管理", "数据查看"],
    userCount: 3,
    createdAt: "2024-01-01"
  },
  {
    id: "3",
    name: "销售",
    description: "销售人员权限",
    permissions: ["项目管理", "数据查看"],
    userCount: 5,
    createdAt: "2024-01-01"
  },
  {
    id: "4",
    name: "BD",
    description: "商务拓展权限",
    permissions: ["达人管理", "数据查看"],
    userCount: 2,
    createdAt: "2024-01-01"
  }
]

const allPermissions = [
  "用户管理", "角色管理", "系统设置", "数据导出", 
  "项目管理", "达人管理", "活动管理", "数据分析", "数据查看"
]

export default function UserManagement() {
  const { user: currentUser, usePermission } = useAuth()
  const [users, setUsers] = useState<User[]>(mockUsers)
  const [roles, setRoles] = useState<Role[]>(mockRoles)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedRole, setSelectedRole] = useState<string>("all")
  const [isAddUserOpen, setIsAddUserOpen] = useState(false)
  const [isEditUserOpen, setIsEditUserOpen] = useState(false)
  const [isRoleManagementOpen, setIsRoleManagementOpen] = useState(false)
  const [isTeamManagementOpen, setIsTeamManagementOpen] = useState(false)
  const [editingUser, setEditingUser] = useState<User | null>(null)
  const [teams, setTeams] = useState<any[]>([])
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "",
    team: ""
  })

  const canManageUsers = usePermission("用户管理")
  const canManageRoles = usePermission("角色管理")

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = selectedRole === "all" || user.role === selectedRole
    return matchesSearch && matchesRole
  })

  const handleAddUser = () => {
    if (!newUser.name || !newUser.email || !newUser.role) return
    
    const selectedRoleData = roles.find(r => r.name === newUser.role)
    const user: User = {
      id: Date.now().toString(),
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      team: newUser.team || "默认团队",
      status: "active",
      permissions: selectedRoleData?.permissions || [],
      createdAt: new Date().toISOString().split('T')[0]
    }
    
    setUsers([...users, user])
    setNewUser({ name: "", email: "", role: "", team: "" })
    setIsAddUserOpen(false)
  }

  const handleEditUser = (user: User) => {
    setEditingUser(user)
    setIsEditUserOpen(true)
  }

  const handleUpdateUser = () => {
    if (!editingUser) return
    
    setUsers(users.map(u => u.id === editingUser.id ? editingUser : u))
    setEditingUser(null)
    setIsEditUserOpen(false)
  }

  const handleDeleteUser = (userId: string) => {
    if (confirm("确定要删除这个用户吗？")) {
      setUsers(users.filter(u => u.id !== userId))
    }
  }

  const toggleUserStatus = (userId: string) => {
    setUsers(users.map(u => 
      u.id === userId 
        ? { ...u, status: u.status === "active" ? "inactive" : "active" }
        : u
    ))
  }

  if (!canManageUsers) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900">权限不足</h2>
          <p className="text-gray-600 mt-2">您没有权限访问用户管理功能</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">用户管理</h1>
          <p className="text-gray-600 mt-1">管理系统用户和权限</p>
        </div>
        <div className="flex gap-2">
          {canManageRoles && (
            <Button 
              variant="outline" 
              onClick={() => setIsRoleManagementOpen(true)}
            >
              <Shield className="w-4 h-4 mr-2" />
              角色管理
            </Button>
          )}
          {canManageUsers && (
            <Button 
              variant="outline" 
              onClick={() => setIsTeamManagementOpen(true)}
            >
              <Users className="w-4 h-4 mr-2" />
              团队管理
            </Button>
          )}
          {usePermission("用户管理") && (
            <Button onClick={() => setIsAddUserOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              添加用户
            </Button>
          )}
        </div>
      </div>

      {/* 搜索和筛选 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="搜索用户姓名或邮箱..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="选择角色" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有角色</SelectItem>
                {roles.map(role => (
                  <SelectItem key={role.id} value={role.name}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 用户列表 */}
      <Card>
        <CardHeader>
          <CardTitle>用户列表</CardTitle>
          <CardDescription>
            共 {filteredUsers.length} 个用户
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>用户信息</TableHead>
                <TableHead>角色</TableHead>
                <TableHead>团队</TableHead>
                <TableHead>状态</TableHead>
                <TableHead>权限</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary">{user.role}</Badge>
                  </TableCell>
                  <TableCell>{user.team}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={user.status === "active" ? "default" : "secondary"}
                      className="cursor-pointer"
                      onClick={() => toggleUserStatus(user.id)}
                    >
                      {user.status === "active" ? "激活" : "禁用"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {user.permissions.slice(0, 2).map(permission => (
                        <Badge key={permission} variant="outline" className="text-xs">
                          {permission}
                        </Badge>
                      ))}
                      {user.permissions.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{user.permissions.length - 2}
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{user.createdAt}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEditUser(user)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      {user.id !== currentUser?.id && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 添加用户对话框 */}
      <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>添加新用户</DialogTitle>
            <DialogDescription>
              创建新的系统用户账户
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">姓名</Label>
              <Input
                id="name"
                value={newUser.name}
                onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                placeholder="请输入用户姓名"
              />
            </div>
            <div>
              <Label htmlFor="email">邮箱</Label>
              <Input
                id="email"
                type="email"
                value={newUser.email}
                onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                placeholder="请输入邮箱地址"
              />
            </div>
            <div>
              <Label htmlFor="role">角色</Label>
              <Select value={newUser.role} onValueChange={(value) => setNewUser({...newUser, role: value})}>
                <SelectTrigger>
                  <SelectValue placeholder="选择角色" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map(role => (
                    <SelectItem key={role.id} value={role.name}>
                      {role.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="team">团队</Label>
              <Input
                id="team"
                value={newUser.team}
                onChange={(e) => setNewUser({...newUser, team: e.target.value})}
                placeholder="请输入团队名称"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>
              取消
            </Button>
            <Button onClick={handleAddUser}>
              添加用户
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 编辑用户对话框 */}
      <Dialog open={isEditUserOpen} onOpenChange={setIsEditUserOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>编辑用户</DialogTitle>
            <DialogDescription>
              修改用户信息和权限
            </DialogDescription>
          </DialogHeader>
          {editingUser && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">姓名</Label>
                <Input
                  id="edit-name"
                  value={editingUser.name}
                  onChange={(e) => setEditingUser({...editingUser, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="edit-email">邮箱</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editingUser.email}
                  onChange={(e) => setEditingUser({...editingUser, email: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="edit-role">角色</Label>
                <Select 
                  value={editingUser.role} 
                  onValueChange={(value) => {
                    const selectedRoleData = roles.find(r => r.name === value)
                    setEditingUser({
                      ...editingUser, 
                      role: value,
                      permissions: selectedRoleData?.permissions || []
                    })
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {roles.map(role => (
                      <SelectItem key={role.id} value={role.name}>
                        {role.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="edit-team">团队</Label>
                <Input
                  id="edit-team"
                  value={editingUser.team}
                  onChange={(e) => setEditingUser({...editingUser, team: e.target.value})}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditUserOpen(false)}>
              取消
            </Button>
            <Button onClick={handleUpdateUser}>
              保存更改
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 角色管理对话框 */}
      <RoleManagement
        isOpen={isRoleManagementOpen}
        onClose={() => setIsRoleManagementOpen(false)}
        roles={roles}
        onRolesChange={setRoles}
      />

      {/* 团队管理对话框 */}
      <TeamManagement
        isOpen={isTeamManagementOpen}
        onClose={() => setIsTeamManagementOpen(false)}
        teams={teams}
        onTeamsChange={setTeams}
      />
    </div>
  )
}