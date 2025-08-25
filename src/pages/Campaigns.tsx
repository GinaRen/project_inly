import { useState, useMemo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Loading, LoadingCard } from '@/components/ui/loading'
import { NoCampaignsFound, NoSearchResults } from '@/components/ui/empty-state'
import { useAuth } from '@/hooks/useAuth'
import {
  Search,
  Filter,
  Plus,
  Eye,
  Edit,
  Calendar,
  DollarSign,
  Users,
  Target,
  TrendingUp,
  BarChart3,
  Grid3X3,
  List,
  MoreHorizontal,
  Trash2
} from 'lucide-react'

interface Campaign {
  id: string
  name: string
  project: string
  client: string
  platform: string[]
  status: '草稿' | '审核中' | '进行中' | '已完成' | '已暂停'
  budget: string
  startDate: string
  endDate: string
  targetAudience: string
  objectives: string[]
  deliverables: string[]
  influencers: number
  reach: string
  engagement: string
  roi: string
  description: string
  category: string
  priority: '高' | '中' | '低'
  createdAt: string
  updatedAt: string
}

// 模拟营销活动数据
const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: '小红书种草活动',
    project: '春季美妆新品推广',
    client: '美丽佳人化妆品',
    platform: ['小红书'],
    status: '进行中',
    budget: '¥150,000',
    startDate: '2024-03-01',
    endDate: '2024-04-30',
    targetAudience: '18-35岁女性，关注美妆护肤',
    objectives: ['提升品牌知名度', '增加产品销量', '建立用户口碑'],
    deliverables: ['种草笔记 10篇', '产品测评 5篇', '直播带货 2场'],
    influencers: 5,
    reach: '280K',
    engagement: '8.5%',
    roi: '3.2x',
    description: '通过小红书达人种草，提升新品口红系列的知名度和购买转化。',
    category: '美妆护肤',
    priority: '高',
    createdAt: '2024-02-15T10:00:00Z',
    updatedAt: '2024-03-10T14:30:00Z'
  },
  {
    id: '2',
    name: '抖音挑战赛',
    project: '春季美妆新品推广',
    client: '美丽佳人化妆品',
    platform: ['抖音'],
    status: '已完成',
    budget: '¥200,000',
    startDate: '2024-02-01',
    endDate: '2024-02-29',
    targetAudience: '16-30岁女性，喜欢时尚美妆',
    objectives: ['病毒式传播', '用户参与互动', '品牌曝光'],
    deliverables: ['挑战赛视频 20个', '品牌植入内容', '用户UGC收集'],
    influencers: 4,
    reach: '1.2M',
    engagement: '12.3%',
    roi: '4.1x',
    description: '发起美妆挑战赛，鼓励用户参与创作，扩大品牌影响力。',
    category: '美妆护肤',
    priority: '高',
    createdAt: '2024-01-20T09:00:00Z',
    updatedAt: '2024-03-01T16:00:00Z'
  },
  {
    id: '3',
    name: 'B站测评视频',
    project: '春季美妆新品推广',
    client: '美丽佳人化妆品',
    platform: ['B站'],
    status: '草稿',
    budget: '¥100,000',
    startDate: '2024-04-01',
    endDate: '2024-05-31',
    targetAudience: '18-28岁女性，重视产品质量',
    objectives: ['专业测评', '建立信任度', '深度种草'],
    deliverables: ['测评视频 8个', '成分分析', '使用教程'],
    influencers: 3,
    reach: '-',
    engagement: '-',
    roi: '-',
    description: '邀请B站美妆UP主进行专业测评，提供详细的产品分析。',
    category: '美妆护肤',
    priority: '中',
    createdAt: '2024-03-15T11:00:00Z',
    updatedAt: '2024-03-15T11:00:00Z'
  },
  {
    id: '4',
    name: '微博话题营销',
    project: '夏季服装新品发布',
    client: '时尚前线服饰',
    platform: ['微博'],
    status: '审核中',
    budget: '¥80,000',
    startDate: '2024-04-15',
    endDate: '2024-06-15',
    targetAudience: '20-35岁都市女性',
    objectives: ['话题热度', '品牌讨论', '新品曝光'],
    deliverables: ['话题发起', '达人参与 15人', '用户互动'],
    influencers: 8,
    reach: '-',
    engagement: '-',
    roi: '-',
    description: '通过微博话题营销，推广夏季新品服装系列。',
    category: '时尚服饰',
    priority: '中',
    createdAt: '2024-03-20T14:00:00Z',
    updatedAt: '2024-03-22T10:30:00Z'
  }
]

const statusColors = {
  '草稿': 'bg-gray-100 text-gray-800',
  '审核中': 'bg-yellow-100 text-yellow-800',
  '进行中': 'bg-green-100 text-green-800',
  '已完成': 'bg-blue-100 text-blue-800',
  '已暂停': 'bg-red-100 text-red-800'
}

const priorityColors = {
  '高': 'bg-red-100 text-red-800',
  '中': 'bg-yellow-100 text-yellow-800',
  '低': 'bg-green-100 text-green-800'
}

const platformColors = {
  '小红书': 'bg-red-50 text-red-700',
  '抖音': 'bg-black text-white',
  'B站': 'bg-pink-50 text-pink-700',
  '微博': 'bg-orange-50 text-orange-700',
  '快手': 'bg-yellow-50 text-yellow-700'
}

export default function Campaigns() {
  const navigate = useNavigate()
  const { usePermission } = useAuth()
  const [campaigns, setCampaigns] = useState<Campaign[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all')
  const [selectedPriority, setSelectedPriority] = useState<string>('all')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [editingCampaign, setEditingCampaign] = useState<Campaign | null>(null)
  const [newCampaign, setNewCampaign] = useState<Partial<Campaign>>({
    name: '',
    project: '',
    client: '',
    platform: [],
    budget: '',
    startDate: '',
    endDate: '',
    targetAudience: '',
    objectives: [],
    deliverables: [],
    description: '',
    category: '',
    priority: '中'
  })

  const canManageCampaigns = usePermission('营销活动管理')

  // 模拟数据加载
  useEffect(() => {
    const loadCampaigns = async () => {
      setIsLoading(true)
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1500))
      setCampaigns(mockCampaigns)
      setIsLoading(false)
    }
    
    loadCampaigns()
  }, [])

  // 筛选活动
  const filteredCampaigns = useMemo(() => {
    return campaigns.filter(campaign => {
      const matchesSearch = campaign.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          campaign.project.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          campaign.client.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = selectedStatus === 'all' || campaign.status === selectedStatus
      const matchesPlatform = selectedPlatform === 'all' || campaign.platform.includes(selectedPlatform)
      return matchesSearch && matchesStatus && matchesPlatform
    })
  }, [campaigns, searchTerm, selectedStatus, selectedPlatform])

  // 统计数据
  const stats = useMemo(() => {
    const totalCampaigns = campaigns.length
    const activeCampaigns = campaigns.filter(c => c.status === '进行中').length
    const totalBudget = campaigns.reduce((sum, c) => {
      const budget = parseFloat(c.budget.replace(/[¥,]/g, ''))
      return sum + (isNaN(budget) ? 0 : budget)
    }, 0)
    const completedCampaigns = campaigns.filter(c => c.status === '已完成')
    const avgROI = completedCampaigns.length > 0 
      ? completedCampaigns.reduce((sum, c) => {
          const roi = parseFloat(c.roi.replace('x', ''))
          return sum + (isNaN(roi) ? 0 : roi)
        }, 0) / completedCampaigns.length
      : 0

    return {
      totalCampaigns,
      activeCampaigns,
      totalBudget: `¥${totalBudget.toLocaleString()}`,
      avgROI: avgROI > 0 ? `${avgROI.toFixed(1)}x` : '-'
    }
  }, [campaigns])

  const handleCreateCampaign = () => {
    if (!newCampaign.name || !newCampaign.client || !newCampaign.budget) return
    
    const campaign: Campaign = {
      id: Date.now().toString(),
      name: newCampaign.name!,
      project: newCampaign.project || '',
      client: newCampaign.client!,
      platform: newCampaign.platform || [],
      status: '草稿',
      budget: newCampaign.budget!,
      startDate: newCampaign.startDate || '',
      endDate: newCampaign.endDate || '',
      targetAudience: newCampaign.targetAudience || '',
      objectives: newCampaign.objectives || [],
      deliverables: newCampaign.deliverables || [],
      influencers: 0,
      reach: '0',
      engagement: '0%',
      roi: '0x',
      description: newCampaign.description || '',
      category: newCampaign.category || '',
      priority: newCampaign.priority || '中',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    
    setCampaigns([...campaigns, campaign])
    setNewCampaign({
      name: '',
      project: '',
      client: '',
      platform: [],
      budget: '',
      startDate: '',
      endDate: '',
      targetAudience: '',
      objectives: [],
      deliverables: [],
      description: '',
      category: '',
      priority: '中'
    })
    setShowCreateDialog(false)
  }

  const handleEditCampaign = (campaign: Campaign) => {
    setEditingCampaign(campaign)
    setNewCampaign(campaign)
    setShowEditDialog(true)
  }

  const handleUpdateCampaign = () => {
    if (!editingCampaign || !newCampaign.name || !newCampaign.client || !newCampaign.budget) return
    
    const updatedCampaign: Campaign = {
      ...editingCampaign,
      name: newCampaign.name!,
      project: newCampaign.project || '',
      client: newCampaign.client!,
      platform: newCampaign.platform || [],
      budget: newCampaign.budget!,
      startDate: newCampaign.startDate || '',
      endDate: newCampaign.endDate || '',
      targetAudience: newCampaign.targetAudience || '',
      objectives: newCampaign.objectives || [],
      deliverables: newCampaign.deliverables || [],
      description: newCampaign.description || '',
      category: newCampaign.category || '',
      priority: newCampaign.priority || '中',
      updatedAt: new Date().toISOString()
    }
    
    setCampaigns(campaigns.map(c => c.id === editingCampaign.id ? updatedCampaign : c))
    setEditingCampaign(null)
    setNewCampaign({
      name: '',
      project: '',
      client: '',
      platform: [],
      budget: '',
      startDate: '',
      endDate: '',
      targetAudience: '',
      objectives: [],
      deliverables: [],
      description: '',
      category: '',
      priority: '中'
    })
    setShowEditDialog(false)
  }

  const handleViewCampaign = (campaignId: string) => {
    navigate(`/campaigns/${campaignId}`)
  }

  const handleDeleteCampaign = (campaignId: string) => {
    setCampaigns(campaigns.filter(c => c.id !== campaignId))
  }

  return (
    <div className="space-y-6">
      {/* 页面头部 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">营销活动</h1>
          <p className="text-muted-foreground">管理和创建营销活动Brief</p>
        </div>
        {canManageCampaigns && (
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                创建活动
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>创建营销活动</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">活动名称</Label>
                    <Input
                      id="name"
                      value={newCampaign.name}
                      onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                      placeholder="输入活动名称"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="project">所属项目</Label>
                    <Input
                      id="project"
                      value={newCampaign.project}
                      onChange={(e) => setNewCampaign({ ...newCampaign, project: e.target.value })}
                      placeholder="输入项目名称"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="client">客户名称</Label>
                    <Input
                      id="client"
                      value={newCampaign.client}
                      onChange={(e) => setNewCampaign({ ...newCampaign, client: e.target.value })}
                      placeholder="输入客户名称"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">活动预算</Label>
                    <Input
                      id="budget"
                      value={newCampaign.budget}
                      onChange={(e) => setNewCampaign({ ...newCampaign, budget: e.target.value })}
                      placeholder="¥100,000"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="category">活动类别</Label>
                    <Select value={newCampaign.category} onValueChange={(value) => setNewCampaign({ ...newCampaign, category: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择类别" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="美妆护肤">美妆护肤</SelectItem>
                        <SelectItem value="时尚服饰">时尚服饰</SelectItem>
                        <SelectItem value="数码科技">数码科技</SelectItem>
                        <SelectItem value="生活家居">生活家居</SelectItem>
                        <SelectItem value="美食餐饮">美食餐饮</SelectItem>
                        <SelectItem value="旅游出行">旅游出行</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="priority">优先级</Label>
                    <Select value={newCampaign.priority} onValueChange={(value: '高' | '中' | '低') => setNewCampaign({ ...newCampaign, priority: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择优先级" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="高">高</SelectItem>
                        <SelectItem value="中">中</SelectItem>
                        <SelectItem value="低">低</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="status">活动状态</Label>
                    <Select value={newCampaign.status} onValueChange={(value: Campaign['status']) => setNewCampaign({ ...newCampaign, status: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="选择状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="草稿">草稿</SelectItem>
                        <SelectItem value="审核中">审核中</SelectItem>
                        <SelectItem value="进行中">进行中</SelectItem>
                        <SelectItem value="已完成">已完成</SelectItem>
                        <SelectItem value="已暂停">已暂停</SelectItem>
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
                      value={newCampaign.startDate}
                      onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">结束日期</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={newCampaign.endDate}
                      onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetAudience">目标受众</Label>
                  <Input
                    id="targetAudience"
                    value={newCampaign.targetAudience}
                    onChange={(e) => setNewCampaign({ ...newCampaign, targetAudience: e.target.value })}
                    placeholder="描述目标受众群体"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">活动描述</Label>
                  <Textarea
                    id="description"
                    value={newCampaign.description}
                    onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                    placeholder="详细描述活动内容和目标"
                    rows={3}
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setShowCreateDialog(false)}>
                    取消
                  </Button>
                  <Button onClick={handleCreateCampaign}>
                    创建活动
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* 统计概览 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          <>
            <LoadingCard />
            <LoadingCard />
            <LoadingCard />
            <LoadingCard />
          </>
        ) : (
          <>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">总活动数</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalCampaigns}</div>
                <p className="text-xs text-muted-foreground">
                  活跃活动 {stats.activeCampaigns} 个
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">进行中活动</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.activeCampaigns}</div>
                <p className="text-xs text-muted-foreground">
                  占总数 {((stats.activeCampaigns / stats.totalCampaigns) * 100).toFixed(0)}%
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">总预算</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalBudget}</div>
                <p className="text-xs text-muted-foreground">
                  平均每活动 ¥{Math.round(parseFloat(stats.totalBudget.replace(/[¥,]/g, '')) / stats.totalCampaigns).toLocaleString()}
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">平均ROI</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.avgROI}</div>
                <p className="text-xs text-muted-foreground">
                  基于已完成活动
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* 搜索和筛选 */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="搜索活动名称、项目或客户..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={selectedStatus} onValueChange={setSelectedStatus}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="状态" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              <SelectItem value="草稿">草稿</SelectItem>
              <SelectItem value="审核中">审核中</SelectItem>
              <SelectItem value="进行中">进行中</SelectItem>
              <SelectItem value="已完成">已完成</SelectItem>
              <SelectItem value="已暂停">已暂停</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="平台" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部平台</SelectItem>
              <SelectItem value="小红书">小红书</SelectItem>
              <SelectItem value="抖音">抖音</SelectItem>
              <SelectItem value="B站">B站</SelectItem>
              <SelectItem value="微博">微博</SelectItem>
              <SelectItem value="快手">快手</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* 活动列表 */}
      <Tabs value={viewMode} className="space-y-4">
        <TabsContent value="grid" className="space-y-4">
          {isLoading ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
            </div>
          ) : filteredCampaigns.length === 0 ? (
            campaigns.length === 0 ? (
              <NoCampaignsFound />
            ) : (
              <NoSearchResults searchTerm={searchTerm} onClearSearch={() => setSearchTerm('')} />
            )
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredCampaigns.map((campaign) => (
                <Card key={campaign.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <Badge className={statusColors[campaign.status]}>
                          {campaign.status}
                        </Badge>
                        <Badge className={priorityColors[campaign.priority]} variant="outline">
                          {campaign.priority}优先级
                        </Badge>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                    <div>
                      <CardTitle className="text-lg">{campaign.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{campaign.project}</p>
                      <p className="text-xs text-muted-foreground">{campaign.client}</p>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-1">
                      {campaign.platform.map((platform) => (
                        <Badge key={platform} className={platformColors[platform as keyof typeof platformColors]} variant="secondary">
                          {platform}
                        </Badge>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="font-medium">{campaign.budget}</div>
                        <div className="text-muted-foreground">预算</div>
                      </div>
                      <div>
                        <div className="font-medium">{campaign.roi}</div>
                        <div className="text-muted-foreground">ROI</div>
                      </div>
                      <div>
                        <div className="font-medium">{campaign.influencers}</div>
                        <div className="text-muted-foreground">达人数</div>
                      </div>
                      <div>
                        <div className="font-medium">{campaign.reach}</div>
                        <div className="text-muted-foreground">触达</div>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3 w-3" />
                        {campaign.startDate} - {campaign.endDate}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => handleViewCampaign(campaign.id)}>
                        <Eye className="mr-1 h-3 w-3" />
                        查看
                      </Button>
                      {canManageCampaigns && (
                        <Button size="sm" variant="outline" onClick={() => handleEditCampaign(campaign)}>
                          <Edit className="mr-1 h-3 w-3" />
                          编辑
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="list" className="space-y-4">
          {isLoading ? (
            <div className="space-y-2">
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
            </div>
          ) : filteredCampaigns.length === 0 ? (
            campaigns.length === 0 ? (
              <NoCampaignsFound />
            ) : (
              <NoSearchResults searchTerm={searchTerm} onClearSearch={() => setSearchTerm('')} />
            )
          ) : (
            <div className="space-y-2">
              {filteredCampaigns.map((campaign) => (
                <Card key={campaign.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-medium">{campaign.name}</h3>
                            <Badge className={statusColors[campaign.status]}>
                              {campaign.status}
                            </Badge>
                            <Badge className={priorityColors[campaign.priority]} variant="outline">
                              {campaign.priority}
                            </Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span>{campaign.project}</span>
                            <span>·</span>
                            <span>{campaign.client}</span>
                            <span>·</span>
                            <div className="flex gap-1">
                              {campaign.platform.map((platform) => (
                                <Badge key={platform} className={platformColors[platform as keyof typeof platformColors]} variant="secondary">
                                  {platform}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <div className="font-medium">{campaign.budget}</div>
                          <div className="text-muted-foreground">预算</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium">{campaign.roi}</div>
                          <div className="text-muted-foreground">ROI</div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => handleViewCampaign(campaign.id)}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          {canManageCampaigns && (
                            <Button size="sm" variant="outline" onClick={() => handleEditCampaign(campaign)}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* 编辑活动对话框 */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>编辑营销活动</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">活动名称</Label>
                <Input
                  id="edit-name"
                  value={newCampaign.name}
                  onChange={(e) => setNewCampaign({ ...newCampaign, name: e.target.value })}
                  placeholder="输入活动名称"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-project">所属项目</Label>
                <Input
                  id="edit-project"
                  value={newCampaign.project}
                  onChange={(e) => setNewCampaign({ ...newCampaign, project: e.target.value })}
                  placeholder="输入项目名称"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-client">客户名称</Label>
                <Input
                  id="edit-client"
                  value={newCampaign.client}
                  onChange={(e) => setNewCampaign({ ...newCampaign, client: e.target.value })}
                  placeholder="输入客户名称"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-budget">活动预算</Label>
                <Input
                  id="edit-budget"
                  value={newCampaign.budget}
                  onChange={(e) => setNewCampaign({ ...newCampaign, budget: e.target.value })}
                  placeholder="¥100,000"
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-category">活动类别</Label>
                <Select value={newCampaign.category} onValueChange={(value) => setNewCampaign({ ...newCampaign, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择类别" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="美妆护肤">美妆护肤</SelectItem>
                    <SelectItem value="时尚服饰">时尚服饰</SelectItem>
                    <SelectItem value="数码科技">数码科技</SelectItem>
                    <SelectItem value="生活家居">生活家居</SelectItem>
                    <SelectItem value="美食餐饮">美食餐饮</SelectItem>
                    <SelectItem value="旅游出行">旅游出行</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-priority">优先级</Label>
                <Select value={newCampaign.priority} onValueChange={(value: '高' | '中' | '低') => setNewCampaign({ ...newCampaign, priority: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择优先级" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="高">高</SelectItem>
                    <SelectItem value="中">中</SelectItem>
                    <SelectItem value="低">低</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-status">活动状态</Label>
                <Select value={newCampaign.status} onValueChange={(value: Campaign['status']) => setNewCampaign({ ...newCampaign, status: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="选择状态" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="草稿">草稿</SelectItem>
                    <SelectItem value="审核中">审核中</SelectItem>
                    <SelectItem value="进行中">进行中</SelectItem>
                    <SelectItem value="已完成">已完成</SelectItem>
                    <SelectItem value="已暂停">已暂停</SelectItem>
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
                  value={newCampaign.startDate}
                  onChange={(e) => setNewCampaign({ ...newCampaign, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-endDate">结束日期</Label>
                <Input
                  id="edit-endDate"
                  type="date"
                  value={newCampaign.endDate}
                  onChange={(e) => setNewCampaign({ ...newCampaign, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-targetAudience">目标受众</Label>
              <Input
                id="edit-targetAudience"
                value={newCampaign.targetAudience}
                onChange={(e) => setNewCampaign({ ...newCampaign, targetAudience: e.target.value })}
                placeholder="描述目标受众群体"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-description">活动描述</Label>
              <Textarea
                id="edit-description"
                value={newCampaign.description}
                onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                placeholder="详细描述活动内容和目标"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                取消
              </Button>
              <Button onClick={handleUpdateCampaign}>
                保存修改
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}