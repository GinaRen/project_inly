import { useState, useMemo, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loading, LoadingCard } from "@/components/ui/loading"
import { NoProjectsFound, NoSearchResults } from "@/components/ui/empty-state"
import { useAuth } from '@/contexts/AuthContext'
import { Search, Plus, Calendar, DollarSign, Users, TrendingUp, Eye, Edit, MoreHorizontal, Trash2 } from "lucide-react"

interface Project {
  id: string
  name: string
  client: string
  clientAvatar: string
  status: "进行中" | "已完成" | "暂停" | "计划中"
  budget: string
  startDate: string
  endDate: string
  campaigns: number
  influencers: number
  roi: string
  progress: number
  description?: string
  category: string
  priority: "高" | "中" | "低"
  createdAt: string
  updatedAt: string
}

const mockProjects: Project[] = [
  {
    id: "1",
    name: "春季美妆新品推广",
    client: "美丽佳人化妆品",
    clientAvatar: "/avatars/client1.png",
    status: "进行中",
    budget: "¥150,000",
    startDate: "2024-03-01",
    endDate: "2024-04-30",
    campaigns: 3,
    influencers: 15,
    roi: "3.2x",
    progress: 65,
    description: "针对春季美妆新品的全方位推广活动，覆盖多个社交媒体平台",
    category: "美妆护肤",
    priority: "高",
    createdAt: "2024-02-15",
    updatedAt: "2024-03-20"
  },
  {
    id: "2",
    name: "游戏新品发布活动",
    client: "星际游戏公司",
    clientAvatar: "/avatars/client2.png",
    status: "计划中",
    budget: "¥200,000",
    startDate: "2024-04-15",
    endDate: "2024-06-15",
    campaigns: 2,
    influencers: 8,
    roi: "-",
    progress: 20,
    description: "新款手机游戏的发布推广，主要针对游戏爱好者群体",
    category: "游戏娱乐",
    priority: "中",
    createdAt: "2024-03-01",
    updatedAt: "2024-03-25"
  },
  {
    id: "3",
    name: "夏季时尚穿搭",
    client: "潮流服饰品牌",
    clientAvatar: "/avatars/client3.png",
    status: "已完成",
    budget: "¥80,000",
    startDate: "2024-01-15",
    endDate: "2024-02-28",
    campaigns: 4,
    influencers: 12,
    roi: "4.1x",
    progress: 100,
    description: "夏季服装搭配推广，展示品牌最新时尚单品",
    category: "时尚服饰",
    priority: "中",
    createdAt: "2024-01-01",
    updatedAt: "2024-03-01"
  }
]

const statusColors = {
  "进行中": "bg-blue-100 text-blue-800",
  "已完成": "bg-green-100 text-green-800",
  "暂停": "bg-red-100 text-red-800",
  "计划中": "bg-yellow-100 text-yellow-800"
}

export default function Projects() {
  const { usePermission } = useAuth()
  const navigate = useNavigate()
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [newProject, setNewProject] = useState<{
    name: string
    client: string
    budget: string
    startDate: string
    endDate: string
    description: string
    category: string
    priority: "高" | "中" | "低"
  }>({
    name: '',
    client: '',
    budget: '',
    startDate: '',
    endDate: '',
    description: '',
    category: '',
    priority: '中'
  })

  const canManageProjects = usePermission('项目管理')

  // 模拟数据加载
  useEffect(() => {
    const loadProjects = async () => {
      setIsLoading(true)
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1500))
      setProjects(mockProjects)
      setIsLoading(false)
    }
    
    loadProjects()
  }, [])

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           project.client.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = selectedStatus === "all" || project.status === selectedStatus
      const matchesCategory = selectedCategory === "all" || project.category === selectedCategory
      return matchesSearch && matchesStatus && matchesCategory
    })
  }, [projects, searchTerm, selectedStatus, selectedCategory])

  const stats = useMemo(() => {
    const totalBudget = projects.reduce((sum, project) => {
      const budget = parseInt(project.budget.replace(/[^\d]/g, ''))
      return sum + budget
    }, 0)
    const avgROI = projects
      .filter(p => p.roi !== '-')
      .reduce((sum, project) => sum + parseFloat(project.roi.replace('x', '')), 0) / 
      projects.filter(p => p.roi !== '-').length
    
    return {
      total: projects.length,
      active: projects.filter(p => p.status === '进行中').length,
      totalBudget: `¥${Math.round(totalBudget / 1000)}K`,
      avgROI: `${avgROI.toFixed(1)}x`
    }
  }, [projects])

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.client || !newProject.budget) {
      return
    }

    const project: Project = {
      id: Date.now().toString(),
      name: newProject.name,
      client: newProject.client,
      clientAvatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20business%20company%20logo%20avatar&image_size=square',
      status: '计划中',
      budget: newProject.budget,
      startDate: newProject.startDate,
      endDate: newProject.endDate,
      progress: 0,
      roi: '-',
      campaigns: 0,
      influencers: 0,
      description: newProject.description,
      category: newProject.category,
      priority: newProject.priority,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    setProjects([...projects, project])
    setNewProject({
      name: '',
      client: '',
      budget: '',
      startDate: '',
      endDate: '',
      description: '',
      category: '',
      priority: '中'
    })
    setShowCreateDialog(false)
  }

  const handleEditProject = (project: Project) => {
    setEditingProject(project)
    setNewProject({
      name: project.name,
      client: project.client,
      budget: project.budget,
      startDate: project.startDate,
      endDate: project.endDate,
      description: project.description,
      category: project.category,
      priority: project.priority
    })
    setShowEditDialog(true)
  }

  const handleUpdateProject = () => {
    if (!editingProject || !newProject.name || !newProject.client || !newProject.budget) {
      return
    }

    const updatedProject: Project = {
      ...editingProject,
      name: newProject.name,
      client: newProject.client,
      budget: newProject.budget,
      startDate: newProject.startDate,
      endDate: newProject.endDate,
      description: newProject.description,
      category: newProject.category,
      priority: newProject.priority,
      updatedAt: new Date().toISOString()
    }

    setProjects(projects.map(p => p.id === editingProject.id ? updatedProject : p))
    setEditingProject(null)
    setNewProject({
      name: '',
      client: '',
      budget: '',
      startDate: '',
      endDate: '',
      description: '',
      category: '',
      priority: '中'
    })
    setShowEditDialog(false)
  }

  const handleViewProject = (projectId: string) => {
    navigate(`/projects/${projectId}`)
  }

  const handleDeleteProject = (projectId: string) => {
    setProjects(projects.filter(p => p.id !== projectId))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">项目管理</h1>
          <p className="text-muted-foreground">管理您的营销项目和活动</p>
        </div>
        {canManageProjects && (
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                创建新项目
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>创建新项目</DialogTitle>
                <DialogDescription>
                  填写项目基本信息，创建新的营销项目
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">项目名称</Label>
                    <Input
                      id="name"
                      value={newProject.name}
                      onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                      placeholder="输入项目名称"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="client">客户名称</Label>
                    <Input
                      id="client"
                      value={newProject.client}
                      onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                      placeholder="输入客户名称"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="budget">预算</Label>
                    <Input
                      id="budget"
                      value={newProject.budget}
                      onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                      placeholder="¥100,000"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">项目类别</Label>
                    <Select value={newProject.category} onValueChange={(value) => setNewProject({...newProject, category: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择类别" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="美妆护肤">美妆护肤</SelectItem>
                        <SelectItem value="时尚服饰">时尚服饰</SelectItem>
                        <SelectItem value="游戏娱乐">游戏娱乐</SelectItem>
                        <SelectItem value="科技数码">科技数码</SelectItem>
                        <SelectItem value="食品饮料">食品饮料</SelectItem>
                        <SelectItem value="其他">其他</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">优先级</Label>
                    <Select value={newProject.priority} onValueChange={(value: '高' | '中' | '低') => setNewProject({...newProject, priority: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="高">高</SelectItem>
                        <SelectItem value="中">中</SelectItem>
                        <SelectItem value="低">低</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">开始日期</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={newProject.startDate}
                      onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">结束日期</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={newProject.endDate}
                      onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">项目描述</Label>
                  <Textarea
                    id="description"
                    value={newProject.description}
                    onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                    placeholder="描述项目的目标、策略和预期效果"
                    rows={3}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                  取消
                </Button>
                <Button onClick={handleCreateProject}>
                  创建项目
                </Button>
              </div>
            </DialogContent>
          </Dialog>
         )}

        {/* 编辑项目对话框 */}
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>编辑项目</DialogTitle>
              <DialogDescription>
                修改项目信息
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-name">项目名称</Label>
                  <Input
                    id="edit-name"
                    value={newProject.name}
                    onChange={(e) => setNewProject({...newProject, name: e.target.value})}
                    placeholder="输入项目名称"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-client">客户名称</Label>
                  <Input
                    id="edit-client"
                    value={newProject.client}
                    onChange={(e) => setNewProject({...newProject, client: e.target.value})}
                    placeholder="输入客户名称"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-budget">预算</Label>
                  <Input
                    id="edit-budget"
                    value={newProject.budget}
                    onChange={(e) => setNewProject({...newProject, budget: e.target.value})}
                    placeholder="¥100,000"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-category">项目类别</Label>
                  <Select value={newProject.category} onValueChange={(value) => setNewProject({...newProject, category: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择类别" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="美妆护肤">美妆护肤</SelectItem>
                      <SelectItem value="时尚服饰">时尚服饰</SelectItem>
                      <SelectItem value="游戏娱乐">游戏娱乐</SelectItem>
                      <SelectItem value="科技数码">科技数码</SelectItem>
                      <SelectItem value="食品饮料">食品饮料</SelectItem>
                      <SelectItem value="其他">其他</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-priority">优先级</Label>
                  <Select value={newProject.priority} onValueChange={(value: '高' | '中' | '低') => setNewProject({...newProject, priority: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="高">高</SelectItem>
                      <SelectItem value="中">中</SelectItem>
                      <SelectItem value="低">低</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-startDate">开始日期</Label>
                  <Input
                    id="edit-startDate"
                    type="date"
                    value={newProject.startDate}
                    onChange={(e) => setNewProject({...newProject, startDate: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-endDate">结束日期</Label>
                  <Input
                    id="edit-endDate"
                    type="date"
                    value={newProject.endDate}
                    onChange={(e) => setNewProject({...newProject, endDate: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-description">项目描述</Label>
                <Textarea
                  id="edit-description"
                  value={newProject.description}
                  onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                  placeholder="描述项目的目标、策略和预期效果"
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                取消
              </Button>
              <Button onClick={handleUpdateProject}>
                保存修改
              </Button>
            </div>
          </DialogContent>
        </Dialog>
        </div>

      {/* 项目统计 */}
      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <LoadingCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">总项目数</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.total}</div>
              <p className="text-xs text-muted-foreground">+2 本月新增</p>
            </CardContent>
          </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">进行中项目</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.active}</div>
            <p className="text-xs text-muted-foreground">需要关注</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总预算</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalBudget}</div>
            <p className="text-xs text-muted-foreground">本季度</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均ROI</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.avgROI}</div>
            <p className="text-xs text-muted-foreground">+0.4x 较上季</p>
          </CardContent>
          </Card>
        </div>
      )}

      {/* 搜索和筛选 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="搜索项目名称或客户..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择状态" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有状态</SelectItem>
                <SelectItem value="进行中">进行中</SelectItem>
                <SelectItem value="已完成">已完成</SelectItem>
                <SelectItem value="暂停">暂停</SelectItem>
                <SelectItem value="计划中">计划中</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="选择类别" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部类别</SelectItem>
                <SelectItem value="美妆护肤">美妆护肤</SelectItem>
                <SelectItem value="时尚服饰">时尚服饰</SelectItem>
                <SelectItem value="游戏娱乐">游戏娱乐</SelectItem>
                <SelectItem value="科技数码">科技数码</SelectItem>
                <SelectItem value="食品饮料">食品饮料</SelectItem>
                <SelectItem value="其他">其他</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 项目列表 */}
      <Tabs defaultValue="grid" className="space-y-4">
        <TabsList>
          <TabsTrigger value="grid">卡片视图</TabsTrigger>
          <TabsTrigger value="list">列表视图</TabsTrigger>
        </TabsList>
        
        <TabsContent value="grid" className="space-y-4">
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <LoadingCard key={i} className="h-80" />
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            projects.length === 0 ? (
              <NoProjectsFound 
                onCreateProject={canManageProjects ? () => setShowCreateDialog(true) : undefined}
              />
            ) : (
              <NoSearchResults 
                searchTerm={searchTerm}
                onClearSearch={() => {
                  setSearchTerm('')
                  setSelectedStatus('all')
                  setSelectedCategory('all')
                }}
              />
            )
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge className={statusColors[project.status]}>
                      {project.status}
                    </Badge>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm" onClick={() => handleViewProject(project.id)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      {canManageProjects && (
                        <Button variant="ghost" size="sm" onClick={() => handleEditProject(project)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Avatar className="h-5 w-5">
                      <AvatarImage src={project.clientAvatar} />
                      <AvatarFallback>{project.client.slice(0, 2)}</AvatarFallback>
                    </Avatar>
                    {project.client}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">预算</p>
                      <p className="font-medium">{project.budget}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">ROI</p>
                      <p className="font-medium">{project.roi}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">活动数</p>
                      <p className="font-medium">{project.campaigns}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">达人数</p>
                      <p className="font-medium">{project.influencers}</p>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">进度</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all" 
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    <p>{project.startDate} - {project.endDate}</p>
                  </div>
                </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="list">
          <Card>
            <CardHeader>
              <CardTitle>项目列表</CardTitle>
              <CardDescription>共 {isLoading ? 0 : filteredProjects.length} 个项目</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(5)].map((_, i) => (
                    <LoadingCard key={i} className="h-20" />
                  ))}
                </div>
              ) : filteredProjects.length === 0 ? (
                <div className="py-8">
                  {projects.length === 0 ? (
                    <NoProjectsFound 
                      onCreateProject={canManageProjects ? () => setShowCreateDialog(true) : undefined}
                    />
                  ) : (
                    <NoSearchResults 
                      searchTerm={searchTerm}
                      onClearSearch={() => {
                        setSearchTerm('')
                        setSelectedStatus('all')
                        setSelectedCategory('all')
                      }}
                    />
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={project.clientAvatar} />
                        <AvatarFallback>{project.client.slice(0, 2)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-medium">{project.name}</h3>
                        <p className="text-sm text-muted-foreground">{project.client}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={statusColors[project.status]}>
                        {project.status}
                      </Badge>
                      <div className="text-right">
                        <p className="font-medium">{project.budget}</p>
                        <p className="text-sm text-muted-foreground">ROI: {project.roi}</p>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm" onClick={() => handleViewProject(project.id)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                        {canManageProjects && (
                          <Button variant="ghost" size="sm" onClick={() => handleEditProject(project)}>
                            <Edit className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}