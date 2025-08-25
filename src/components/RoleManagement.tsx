import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Edit, Trash2, Shield } from "lucide-react"

interface Role {
  id: string
  name: string
  description: string
  permissions: string[]
  userCount: number
  createdAt: string
}

interface RoleManagementProps {
  isOpen: boolean
  onClose: () => void
  roles: Role[]
  onRolesChange: (roles: Role[]) => void
}

const allPermissions = [
  { id: "user_management", name: "用户管理", description: "创建、编辑、删除用户" },
  { id: "role_management", name: "角色管理", description: "管理角色和权限" },
  { id: "system_settings", name: "系统设置", description: "系统配置和设置" },
  { id: "data_export", name: "数据导出", description: "导出系统数据" },
  { id: "project_management", name: "项目管理", description: "创建和管理项目" },
  { id: "influencer_management", name: "达人管理", description: "管理达人资源" },
  { id: "campaign_management", name: "活动管理", description: "管理营销活动" },
  { id: "data_analysis", name: "数据分析", description: "查看分析报告" },
  { id: "data_view", name: "数据查看", description: "查看基础数据" }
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

export default function RoleManagement({ isOpen, onClose, roles: initialRoles, onRolesChange }: RoleManagementProps) {
  const [roles, setRoles] = useState<Role[]>(initialRoles.length > 0 ? initialRoles : mockRoles)
  const [isAddRoleOpen, setIsAddRoleOpen] = useState(false)
  const [isEditRoleOpen, setIsEditRoleOpen] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)
  const [newRole, setNewRole] = useState({
    name: "",
    description: "",
    permissions: [] as string[]
  })

  const handleAddRole = () => {
    if (!newRole.name || !newRole.description) return
    
    const role: Role = {
      id: Date.now().toString(),
      name: newRole.name,
      description: newRole.description,
      permissions: newRole.permissions,
      userCount: 0,
      createdAt: new Date().toISOString().split('T')[0]
    }
    
    const updatedRoles = [...roles, role]
    setRoles(updatedRoles)
    onRolesChange(updatedRoles)
    setNewRole({ name: "", description: "", permissions: [] })
    setIsAddRoleOpen(false)
  }

  const handleEditRole = (role: Role) => {
    setEditingRole({ ...role })
    setIsEditRoleOpen(true)
  }

  const handleUpdateRole = () => {
    if (!editingRole) return
    
    const updatedRoles = roles.map(r => r.id === editingRole.id ? editingRole : r)
    setRoles(updatedRoles)
    onRolesChange(updatedRoles)
    setEditingRole(null)
    setIsEditRoleOpen(false)
  }

  const handleDeleteRole = (roleId: string) => {
    const role = roles.find(r => r.id === roleId)
    if (role && role.userCount > 0) {
      alert(`无法删除角色 "${role.name}"，还有 ${role.userCount} 个用户使用此角色`)
      return
    }
    
    if (confirm("确定要删除这个角色吗？")) {
      const updatedRoles = roles.filter(r => r.id !== roleId)
      setRoles(updatedRoles)
      onRolesChange(updatedRoles)
    }
  }

  const togglePermission = (permission: string, isNewRole: boolean = false) => {
    if (isNewRole) {
      setNewRole(prev => ({
        ...prev,
        permissions: prev.permissions.includes(permission)
          ? prev.permissions.filter(p => p !== permission)
          : [...prev.permissions, permission]
      }))
    } else if (editingRole) {
      setEditingRole(prev => prev ? {
        ...prev,
        permissions: prev.permissions.includes(permission)
          ? prev.permissions.filter(p => p !== permission)
          : [...prev.permissions, permission]
      } : null)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            角色权限管理
          </DialogTitle>
          <DialogDescription>
            管理系统角色和权限配置
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-medium">角色列表</h3>
            <Button onClick={() => setIsAddRoleOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              添加角色
            </Button>
          </div>

          <Card>
            <CardContent className="pt-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>角色名称</TableHead>
                    <TableHead>描述</TableHead>
                    <TableHead>权限数量</TableHead>
                    <TableHead>用户数量</TableHead>
                    <TableHead>创建时间</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {roles.map((role) => (
                    <TableRow key={role.id}>
                      <TableCell className="font-medium">{role.name}</TableCell>
                      <TableCell>{role.description}</TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {role.permissions.length} 个权限
                        </Badge>
                      </TableCell>
                      <TableCell>{role.userCount} 个用户</TableCell>
                      <TableCell>{role.createdAt}</TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditRole(role)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteRole(role.id)}
                            disabled={role.userCount > 0}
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

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            关闭
          </Button>
        </DialogFooter>
      </DialogContent>

      {/* 添加角色对话框 */}
      <Dialog open={isAddRoleOpen} onOpenChange={setIsAddRoleOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>添加新角色</DialogTitle>
            <DialogDescription>
              创建新的系统角色并配置权限
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="role-name">角色名称</Label>
              <Input
                id="role-name"
                value={newRole.name}
                onChange={(e) => setNewRole({...newRole, name: e.target.value})}
                placeholder="请输入角色名称"
              />
            </div>
            <div>
              <Label htmlFor="role-description">角色描述</Label>
              <Textarea
                id="role-description"
                value={newRole.description}
                onChange={(e) => setNewRole({...newRole, description: e.target.value})}
                placeholder="请输入角色描述"
                rows={3}
              />
            </div>
            <div>
              <Label>权限配置</Label>
              <div className="grid grid-cols-1 gap-3 mt-2 max-h-60 overflow-y-auto border rounded-md p-4">
                {allPermissions.map((permission) => (
                  <div key={permission.id} className="flex items-start space-x-3">
                    <Checkbox
                      id={`new-${permission.id}`}
                      checked={newRole.permissions.includes(permission.name)}
                      onCheckedChange={() => togglePermission(permission.name, true)}
                    />
                    <div className="flex-1">
                      <Label 
                        htmlFor={`new-${permission.id}`} 
                        className="text-sm font-medium cursor-pointer"
                      >
                        {permission.name}
                      </Label>
                      <p className="text-xs text-gray-500 mt-1">
                        {permission.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddRoleOpen(false)}>
              取消
            </Button>
            <Button onClick={handleAddRole}>
              添加角色
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 编辑角色对话框 */}
      <Dialog open={isEditRoleOpen} onOpenChange={setIsEditRoleOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>编辑角色</DialogTitle>
            <DialogDescription>
              修改角色信息和权限配置
            </DialogDescription>
          </DialogHeader>
          {editingRole && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-role-name">角色名称</Label>
                <Input
                  id="edit-role-name"
                  value={editingRole.name}
                  onChange={(e) => setEditingRole({...editingRole, name: e.target.value})}
                />
              </div>
              <div>
                <Label htmlFor="edit-role-description">角色描述</Label>
                <Textarea
                  id="edit-role-description"
                  value={editingRole.description}
                  onChange={(e) => setEditingRole({...editingRole, description: e.target.value})}
                  rows={3}
                />
              </div>
              <div>
                <Label>权限配置</Label>
                <div className="grid grid-cols-1 gap-3 mt-2 max-h-60 overflow-y-auto border rounded-md p-4">
                  {allPermissions.map((permission) => (
                    <div key={permission.id} className="flex items-start space-x-3">
                      <Checkbox
                        id={`edit-${permission.id}`}
                        checked={editingRole.permissions.includes(permission.name)}
                        onCheckedChange={() => togglePermission(permission.name)}
                      />
                      <div className="flex-1">
                        <Label 
                          htmlFor={`edit-${permission.id}`} 
                          className="text-sm font-medium cursor-pointer"
                        >
                          {permission.name}
                        </Label>
                        <p className="text-xs text-gray-500 mt-1">
                          {permission.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditRoleOpen(false)}>
              取消
            </Button>
            <Button onClick={handleUpdateRole}>
              保存更改
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Dialog>
  )
}