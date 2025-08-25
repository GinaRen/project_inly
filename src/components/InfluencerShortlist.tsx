import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import {
  Search,
  Filter,
  Plus,
  Star,
  Users,
  TrendingUp,
  MessageCircle,
  Heart,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Send,
  Phone,
  Mail,
  Instagram,
  Youtube,
  Twitter,
  MoreHorizontal,
  Trash2,
  Edit
} from 'lucide-react'

interface InfluencerProfile {
  id: string
  name: string
  avatar: string
  platform: string[]
  category: string[]
  followers: number
  engagement: number
  avgViews: number
  location: string
  age: number
  gender: string
  bio: string
  tags: string[]
  contactInfo: {
    email?: string
    phone?: string
    wechat?: string
    manager?: string
  }
  rates: {
    post: number
    story: number
    video: number
    live: number
  }
  portfolio: {
    title: string
    url: string
    views: number
    engagement: number
  }[]
  collaborationHistory: {
    brand: string
    campaign: string
    date: string
    performance: string
  }[]
}

interface ShortlistInfluencer extends InfluencerProfile {
  status: 'pending' | 'contacted' | 'interested' | 'confirmed' | 'declined' | 'contracted'
  priority: 'high' | 'medium' | 'low'
  notes: string
  quotedRate?: number
  proposedContent: string
  contactedAt?: string
  respondedAt?: string
  contractStatus?: 'draft' | 'sent' | 'signed' | 'completed'
}

interface InfluencerShortlistProps {
  campaignId: string
  shortlist: ShortlistInfluencer[]
  onUpdateShortlist: (shortlist: ShortlistInfluencer[]) => void
  onAddInfluencer: (influencerId: string) => void
}

// 模拟达人数据
const mockInfluencers: InfluencerProfile[] = [
  {
    id: '1',
    name: '美妆小仙女',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20asian%20woman%20makeup%20artist%20portrait%20professional%20headshot&image_size=square',
    platform: ['小红书', '抖音'],
    category: ['美妆护肤', '时尚穿搭'],
    followers: 850000,
    engagement: 8.5,
    avgViews: 120000,
    location: '上海',
    age: 25,
    gender: '女',
    bio: '专业美妆博主，分享护肤心得和化妆技巧',
    tags: ['美妆', '护肤', '彩妆', '种草'],
    contactInfo: {
      email: 'beauty@example.com',
      wechat: 'beauty_fairy',
      manager: '李经纪人'
    },
    rates: {
      post: 8000,
      story: 3000,
      video: 15000,
      live: 25000
    },
    portfolio: [
      {
        title: '春季护肤routine分享',
        url: '#',
        views: 280000,
        engagement: 9.2
      }
    ],
    collaborationHistory: [
      {
        brand: '兰蔻',
        campaign: '春季新品推广',
        date: '2024-02-15',
        performance: '优秀'
      }
    ]
  },
  {
    id: '2',
    name: '时尚达人Lisa',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fashionable%20young%20woman%20stylish%20outfit%20portrait%20influencer&image_size=square',
    platform: ['小红书', 'B站'],
    category: ['时尚穿搭', '生活方式'],
    followers: 620000,
    engagement: 7.8,
    avgViews: 95000,
    location: '北京',
    age: 28,
    gender: '女',
    bio: '时尚博主，分享穿搭灵感和生活美学',
    tags: ['穿搭', '时尚', '生活', '美学'],
    contactInfo: {
      email: 'lisa@example.com',
      phone: '138****8888'
    },
    rates: {
      post: 6000,
      story: 2500,
      video: 12000,
      live: 20000
    },
    portfolio: [],
    collaborationHistory: []
  }
]

const statusConfig = {
  pending: { label: '待联系', color: 'bg-gray-100 text-gray-800', icon: Clock },
  contacted: { label: '已联系', color: 'bg-blue-100 text-blue-800', icon: Send },
  interested: { label: '有兴趣', color: 'bg-yellow-100 text-yellow-800', icon: Star },
  confirmed: { label: '已确认', color: 'bg-green-100 text-green-800', icon: CheckCircle },
  declined: { label: '已拒绝', color: 'bg-red-100 text-red-800', icon: XCircle },
  contracted: { label: '已签约', color: 'bg-purple-100 text-purple-800', icon: CheckCircle }
}

const priorityConfig = {
  high: { label: '高', color: 'bg-red-100 text-red-800' },
  medium: { label: '中', color: 'bg-yellow-100 text-yellow-800' },
  low: { label: '低', color: 'bg-green-100 text-green-800' }
}

export default function InfluencerShortlist({ campaignId, shortlist, onUpdateShortlist, onAddInfluencer }: InfluencerShortlistProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [selectedPriority, setSelectedPriority] = useState<string>('all')
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showDetailDialog, setShowDetailDialog] = useState(false)
  const [selectedInfluencer, setSelectedInfluencer] = useState<ShortlistInfluencer | null>(null)
  const [availableInfluencers, setAvailableInfluencers] = useState<InfluencerProfile[]>(mockInfluencers)

  // 筛选短名单
  const filteredShortlist = useMemo(() => {
    return shortlist.filter(influencer => {
      const matchesSearch = influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          influencer.category.some(cat => cat.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesStatus = selectedStatus === 'all' || influencer.status === selectedStatus
      const matchesPriority = selectedPriority === 'all' || influencer.priority === selectedPriority
      return matchesSearch && matchesStatus && matchesPriority
    })
  }, [shortlist, searchTerm, selectedStatus, selectedPriority])

  // 统计数据
  const stats = useMemo(() => {
    const total = shortlist.length
    const confirmed = shortlist.filter(i => i.status === 'confirmed').length
    const contracted = shortlist.filter(i => i.status === 'contracted').length
    const pending = shortlist.filter(i => i.status === 'pending').length
    
    return { total, confirmed, contracted, pending }
  }, [shortlist])

  const handleUpdateInfluencer = (influencerId: string, updates: Partial<ShortlistInfluencer>) => {
    const updatedShortlist = shortlist.map(influencer => 
      influencer.id === influencerId 
        ? { ...influencer, ...updates }
        : influencer
    )
    onUpdateShortlist(updatedShortlist)
  }

  const handleRemoveInfluencer = (influencerId: string) => {
    const updatedShortlist = shortlist.filter(influencer => influencer.id !== influencerId)
    onUpdateShortlist(updatedShortlist)
  }

  const handleAddToShortlist = (influencer: InfluencerProfile) => {
    const shortlistInfluencer: ShortlistInfluencer = {
      ...influencer,
      status: 'pending',
      priority: 'medium',
      notes: '',
      proposedContent: ''
    }
    onUpdateShortlist([...shortlist, shortlistInfluencer])
    setShowAddDialog(false)
  }

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`
    }
    return num.toString()
  }

  return (
    <div className="space-y-6">
      {/* 头部统计 */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">短名单总数</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">待联系</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pending}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">已确认</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.confirmed}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">已签约</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.contracted}</div>
          </CardContent>
        </Card>
      </div>

      {/* 搜索和筛选 */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="搜索达人姓名或类别..."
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
              {Object.entries(statusConfig).map(([key, config]) => (
                <SelectItem key={key} value={key}>{config.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={selectedPriority} onValueChange={setSelectedPriority}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="优先级" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部优先级</SelectItem>
              {Object.entries(priorityConfig).map(([key, config]) => (
                <SelectItem key={key} value={key}>{config.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              添加达人
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>添加达人到短名单</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid gap-4">
                {availableInfluencers
                  .filter(inf => !shortlist.some(s => s.id === inf.id))
                  .map((influencer) => (
                  <Card key={influencer.id} className="p-4">
                    <div className="flex items-start gap-4">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={influencer.avatar} alt={influencer.name} />
                        <AvatarFallback>{influencer.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{influencer.name}</h3>
                          <Button
                            size="sm"
                            onClick={() => handleAddToShortlist(influencer)}
                          >
                            添加到短名单
                          </Button>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">{influencer.bio}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {formatNumber(influencer.followers)}
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="h-4 w-4" />
                            {influencer.engagement}%
                          </span>
                          <span>{influencer.location}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-2">
                          {influencer.platform.map(platform => (
                            <Badge key={platform} variant="outline" className="text-xs">
                              {platform}
                            </Badge>
                          ))}
                          {influencer.category.map(category => (
                            <Badge key={category} variant="secondary" className="text-xs">
                              {category}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* 短名单列表 */}
      <div className="space-y-4">
        {filteredShortlist.map((influencer) => {
          const statusInfo = statusConfig[influencer.status]
          const priorityInfo = priorityConfig[influencer.priority]
          const StatusIcon = statusInfo.icon
          
          return (
            <Card key={influencer.id}>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={influencer.avatar} alt={influencer.name} />
                    <AvatarFallback>{influencer.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{influencer.name}</h3>
                        <Badge className={statusInfo.color}>
                          <StatusIcon className="h-3 w-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                        <Badge className={priorityInfo.color}>
                          {priorityInfo.label}优先级
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedInfluencer(influencer)
                            setShowDetailDialog(true)
                          }}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          详情
                        </Button>
                        <Select
                          value={influencer.status}
                          onValueChange={(value: ShortlistInfluencer['status']) => 
                            handleUpdateInfluencer(influencer.id, { status: value })
                          }
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(statusConfig).map(([key, config]) => (
                              <SelectItem key={key} value={key}>{config.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRemoveInfluencer(influencer.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{influencer.bio}</p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>{formatNumber(influencer.followers)} 粉丝</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4 text-muted-foreground" />
                        <span>{influencer.engagement}% 互动率</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4 text-muted-foreground" />
                        <span>{formatNumber(influencer.avgViews)} 平均观看</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">报价: </span>
                        <span className="font-medium">¥{influencer.rates.post.toLocaleString()}/篇</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-3">
                      {influencer.platform.map(platform => (
                        <Badge key={platform} variant="outline" className="text-xs">
                          {platform}
                        </Badge>
                      ))}
                      {influencer.category.slice(0, 3).map(category => (
                        <Badge key={category} variant="secondary" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                    </div>
                    {influencer.notes && (
                      <div className="mt-3 p-3 bg-muted rounded-lg">
                        <p className="text-sm">
                          <span className="font-medium">备注: </span>
                          {influencer.notes}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* 达人详情对话框 */}
      <Dialog open={showDetailDialog} onOpenChange={setShowDetailDialog}>
        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>达人详情</DialogTitle>
          </DialogHeader>
          {selectedInfluencer && (
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={selectedInfluencer.avatar} alt={selectedInfluencer.name} />
                  <AvatarFallback>{selectedInfluencer.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">{selectedInfluencer.name}</h3>
                  <p className="text-muted-foreground mb-3">{selectedInfluencer.bio}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">粉丝数: </span>
                      <span className="font-medium">{formatNumber(selectedInfluencer.followers)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">互动率: </span>
                      <span className="font-medium">{selectedInfluencer.engagement}%</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">地区: </span>
                      <span className="font-medium">{selectedInfluencer.location}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">年龄: </span>
                      <span className="font-medium">{selectedInfluencer.age}岁</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="space-y-4">
                <h4 className="font-medium">合作管理</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>合作状态</Label>
                    <Select
                      value={selectedInfluencer.status}
                      onValueChange={(value: ShortlistInfluencer['status']) => {
                        handleUpdateInfluencer(selectedInfluencer.id, { status: value })
                        setSelectedInfluencer({ ...selectedInfluencer, status: value })
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(statusConfig).map(([key, config]) => (
                          <SelectItem key={key} value={key}>{config.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>优先级</Label>
                    <Select
                      value={selectedInfluencer.priority}
                      onValueChange={(value: ShortlistInfluencer['priority']) => {
                        handleUpdateInfluencer(selectedInfluencer.id, { priority: value })
                        setSelectedInfluencer({ ...selectedInfluencer, priority: value })
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(priorityConfig).map(([key, config]) => (
                          <SelectItem key={key} value={key}>{config.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>备注</Label>
                  <Textarea
                    value={selectedInfluencer.notes}
                    onChange={(e) => {
                      handleUpdateInfluencer(selectedInfluencer.id, { notes: e.target.value })
                      setSelectedInfluencer({ ...selectedInfluencer, notes: e.target.value })
                    }}
                    placeholder="添加合作备注..."
                    rows={3}
                  />
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}