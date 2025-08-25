import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/hooks/useAuth'
import BriefManagement from '@/components/BriefManagement'
import InfluencerShortlist from '@/components/InfluencerShortlist'
import {
  ArrowLeft,
  Edit,
  Calendar,
  DollarSign,
  Users,
  Target,
  TrendingUp,
  BarChart3,
  FileText,
  Upload,
  Download,
  Eye,
  MessageSquare,
  Heart,
  Share2,
  Play,
  Image as ImageIcon,
  Video,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
  Plus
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

interface Influencer {
  id: string
  name: string
  avatar: string
  platform: string
  followers: string
  engagement: string
  category: string
  price: string
  status: '待确认' | '已确认' | '制作中' | '已完成' | '已拒绝'
}

interface ShortlistInfluencer {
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
  status: 'pending' | 'contacted' | 'interested' | 'confirmed' | 'declined' | 'contracted'
  priority: 'high' | 'medium' | 'low'
  notes: string
  quotedRate?: number
  proposedContent: string
  contactedAt?: string
  respondedAt?: string
  contractStatus?: 'draft' | 'sent' | 'signed' | 'completed'
}

interface Content {
  id: string
  influencer: string
  type: '图文' | '视频' | '直播'
  title: string
  platform: string
  status: '待发布' | '已发布' | '审核中' | '已拒绝'
  publishDate: string
  views: string
  likes: string
  comments: string
  shares: string
}

interface Timeline {
  id: string
  date: string
  title: string
  description: string
  status: 'completed' | 'current' | 'upcoming'
  type: 'milestone' | 'content' | 'review'
}

// 模拟数据
const mockCampaign: Campaign = {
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
}

const mockInfluencers: Influencer[] = [
  {
    id: '1',
    name: '美妆小仙女',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20asian%20woman%20makeup%20blogger%20portrait%20professional%20headshot&image_size=square',
    platform: '小红书',
    followers: '50.2K',
    engagement: '8.5%',
    category: '美妆护肤',
    price: '¥8,000',
    status: '已完成'
  },
  {
    id: '2',
    name: '护肤达人Lisa',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20woman%20skincare%20influencer%20clean%20natural%20beauty%20portrait&image_size=square',
    platform: '小红书',
    followers: '32.8K',
    engagement: '9.2%',
    category: '美妆护肤',
    price: '¥6,500',
    status: '制作中'
  },
  {
    id: '3',
    name: '时尚博主Anna',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=fashion%20blogger%20woman%20stylish%20portrait%20professional%20photo&image_size=square',
    platform: '小红书',
    followers: '78.5K',
    engagement: '7.8%',
    category: '时尚美妆',
    price: '¥12,000',
    status: '已确认'
  }
]

const mockContents: Content[] = [
  {
    id: '1',
    influencer: '美妆小仙女',
    type: '图文',
    title: '春季必备口红色号推荐',
    platform: '小红书',
    status: '已发布',
    publishDate: '2024-03-15',
    views: '25.6K',
    likes: '2.1K',
    comments: '186',
    shares: '89'
  },
  {
    id: '2',
    influencer: '护肤达人Lisa',
    type: '视频',
    title: '新品口红试色测评',
    platform: '小红书',
    status: '审核中',
    publishDate: '2024-03-20',
    views: '-',
    likes: '-',
    comments: '-',
    shares: '-'
  },
  {
    id: '3',
    influencer: '时尚博主Anna',
    type: '直播',
    title: '春季美妆直播带货',
    platform: '小红书',
    status: '待发布',
    publishDate: '2024-03-25',
    views: '-',
    likes: '-',
    comments: '-',
    shares: '-'
  }
]

const mockTimeline: Timeline[] = [
  {
    id: '1',
    date: '2024-02-15',
    title: '活动策划完成',
    description: '完成活动策划方案和达人筛选',
    status: 'completed',
    type: 'milestone'
  },
  {
    id: '2',
    date: '2024-03-01',
    title: '活动正式启动',
    description: '与达人签约，开始内容制作',
    status: 'completed',
    type: 'milestone'
  },
  {
    id: '3',
    date: '2024-03-15',
    title: '首批内容发布',
    description: '美妆小仙女发布种草笔记',
    status: 'completed',
    type: 'content'
  },
  {
    id: '4',
    date: '2024-03-20',
    title: '测评视频制作',
    description: '护肤达人Lisa制作产品测评视频',
    status: 'current',
    type: 'content'
  },
  {
    id: '5',
    date: '2024-03-25',
    title: '直播带货活动',
    description: '时尚博主Anna进行直播带货',
    status: 'upcoming',
    type: 'content'
  },
  {
    id: '6',
    date: '2024-04-30',
    title: '活动结束总结',
    description: '活动数据统计和效果评估',
    status: 'upcoming',
    type: 'milestone'
  }
]

const statusColors = {
  '草稿': 'bg-gray-100 text-gray-800',
  '审核中': 'bg-yellow-100 text-yellow-800',
  '进行中': 'bg-green-100 text-green-800',
  '已完成': 'bg-blue-100 text-blue-800',
  '已暂停': 'bg-red-100 text-red-800'
}

const influencerStatusColors = {
  '待确认': 'bg-yellow-100 text-yellow-800',
  '已确认': 'bg-green-100 text-green-800',
  '制作中': 'bg-blue-100 text-blue-800',
  '已完成': 'bg-purple-100 text-purple-800',
  '已拒绝': 'bg-red-100 text-red-800'
}

const contentStatusColors = {
  '待发布': 'bg-yellow-100 text-yellow-800',
  '已发布': 'bg-green-100 text-green-800',
  '审核中': 'bg-blue-100 text-blue-800',
  '已拒绝': 'bg-red-100 text-red-800'
}

export default function CampaignDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { usePermission } = useAuth()
  const [campaign, setCampaign] = useState<Campaign | null>(null)
  const [influencers, setInfluencers] = useState<Influencer[]>(mockInfluencers)
  const [contents, setContents] = useState<Content[]>(mockContents)
  const [timeline, setTimeline] = useState<Timeline[]>(mockTimeline)
  const [shortlist, setShortlist] = useState<ShortlistInfluencer[]>([])
  const [briefData, setBriefData] = useState(null)

  const canManageCampaigns = usePermission('营销活动管理')

  useEffect(() => {
    // 模拟获取活动详情
    setCampaign(mockCampaign)
  }, [id])

  if (!campaign) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-lg font-medium">加载中...</div>
          <div className="text-sm text-muted-foreground">正在获取活动详情</div>
        </div>
      </div>
    )
  }

  const progress = (() => {
    const total = timeline.length
    const completed = timeline.filter(t => t.status === 'completed').length
    return Math.round((completed / total) * 100)
  })()

  return (
    <div className="space-y-6">
      {/* 页面头部 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/campaigns')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回活动列表
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold">{campaign.name}</h1>
              <Badge className={statusColors[campaign.status]}>
                {campaign.status}
              </Badge>
            </div>
            <p className="text-muted-foreground">{campaign.project} · {campaign.client}</p>
          </div>
        </div>
        {canManageCampaigns && (
          <Button>
            <Edit className="mr-2 h-4 w-4" />
            编辑活动
          </Button>
        )}
      </div>

      {/* 活动概览 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">活动预算</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.budget}</div>
            <p className="text-xs text-muted-foreground">
              已使用 ¥{Math.round(parseFloat(campaign.budget.replace(/[¥,]/g, '')) * 0.6).toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">活动进度</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{progress}%</div>
            <Progress value={progress} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">合作达人</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.influencers}</div>
            <p className="text-xs text-muted-foreground">
              已确认 {influencers.filter(i => i.status === '已确认' || i.status === '制作中' || i.status === '已完成').length} 人
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">预期ROI</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{campaign.roi}</div>
            <p className="text-xs text-muted-foreground">
              触达 {campaign.reach} 用户
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 详细信息标签页 */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">活动概览</TabsTrigger>
          <TabsTrigger value="brief">活动Brief</TabsTrigger>
          <TabsTrigger value="shortlist">达人短名单</TabsTrigger>
          <TabsTrigger value="influencers">合作达人</TabsTrigger>
          <TabsTrigger value="content">内容管理</TabsTrigger>
          <TabsTrigger value="timeline">活动时间线</TabsTrigger>
          <TabsTrigger value="analytics">数据分析</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* 活动信息 */}
            <Card>
              <CardHeader>
                <CardTitle>活动信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">开始日期</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4" />
                      {campaign.startDate}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">结束日期</div>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-4 w-4" />
                      {campaign.endDate}
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground">活动类别</div>
                  <div className="mt-1">{campaign.category}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground">目标受众</div>
                  <div className="mt-1">{campaign.targetAudience}</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-muted-foreground">活动描述</div>
                  <div className="mt-1 text-sm">{campaign.description}</div>
                </div>
              </CardContent>
            </Card>

            {/* 活动目标 */}
            <Card>
              <CardHeader>
                <CardTitle>活动目标</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-2">营销目标</div>
                  <div className="space-y-2">
                    {campaign.objectives.map((objective, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-green-600" />
                        <span className="text-sm">{objective}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <Separator />
                <div>
                  <div className="text-sm font-medium text-muted-foreground mb-2">交付物</div>
                  <div className="space-y-2">
                    {campaign.deliverables.map((deliverable, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="brief" className="space-y-4">
          <BriefManagement 
            campaignId={id || ''}
            brief={briefData}
            onSave={setBriefData}
          />
        </TabsContent>

        <TabsContent value="shortlist" className="space-y-4">
          <InfluencerShortlist 
            campaignId={id || ''}
            shortlist={shortlist}
            onUpdateShortlist={setShortlist}
            onAddInfluencer={(influencerId) => {
              // TODO: 实现添加达人到短名单的逻辑
              console.log('Add influencer:', influencerId)
            }}
          />
        </TabsContent>

        <TabsContent value="influencers" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">合作达人列表</h3>
            {canManageCampaigns && (
              <Button>
                <Users className="mr-2 h-4 w-4" />
                添加达人
              </Button>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {influencers.map((influencer) => (
              <Card key={influencer.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={influencer.avatar} />
                        <AvatarFallback>{influencer.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{influencer.name}</div>
                        <div className="text-sm text-muted-foreground">{influencer.platform}</div>
                      </div>
                    </div>
                    <Badge className={influencerStatusColors[influencer.status]}>
                      {influencer.status}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="font-medium">{influencer.followers}</div>
                      <div className="text-muted-foreground">粉丝数</div>
                    </div>
                    <div>
                      <div className="font-medium">{influencer.engagement}</div>
                      <div className="text-muted-foreground">互动率</div>
                    </div>
                    <div>
                      <div className="font-medium">{influencer.category}</div>
                      <div className="text-muted-foreground">类别</div>
                    </div>
                    <div>
                      <div className="font-medium">{influencer.price}</div>
                      <div className="text-muted-foreground">报价</div>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <Button size="sm" variant="outline">
                      <Eye className="mr-1 h-3 w-3" />
                      查看
                    </Button>
                    {canManageCampaigns && (
                      <Button size="sm" variant="outline">
                        <MessageSquare className="mr-1 h-3 w-3" />
                        沟通
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="content" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">内容管理</h3>
            {canManageCampaigns && (
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                添加内容
              </Button>
            )}
          </div>
          <div className="space-y-4">
            {contents.map((content) => (
              <Card key={content.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-muted">
                        {content.type === '图文' && <ImageIcon className="h-5 w-5" />}
                        {content.type === '视频' && <Video className="h-5 w-5" />}
                        {content.type === '直播' && <Play className="h-5 w-5" />}
                      </div>
                      <div>
                        <div className="font-medium">{content.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {content.influencer} · {content.platform} · {content.type}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge className={contentStatusColors[content.status]}>
                        {content.status}
                      </Badge>
                      <div className="text-sm text-muted-foreground">
                        {content.publishDate}
                      </div>
                    </div>
                  </div>
                  {content.status === '已发布' && (
                    <div className="grid grid-cols-4 gap-4 mt-4 pt-4 border-t">
                      <div className="text-center">
                        <div className="font-medium">{content.views}</div>
                        <div className="text-xs text-muted-foreground">观看</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{content.likes}</div>
                        <div className="text-xs text-muted-foreground">点赞</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{content.comments}</div>
                        <div className="text-xs text-muted-foreground">评论</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{content.shares}</div>
                        <div className="text-xs text-muted-foreground">分享</div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <h3 className="text-lg font-medium">活动时间线</h3>
          <div className="space-y-4">
            {timeline.map((item, index) => (
              <div key={item.id} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    item.status === 'completed' ? 'bg-green-100 text-green-600' :
                    item.status === 'current' ? 'bg-blue-100 text-blue-600' :
                    'bg-gray-100 text-gray-400'
                  }`}>
                    {item.status === 'completed' && <CheckCircle className="h-4 w-4" />}
                    {item.status === 'current' && <Clock className="h-4 w-4" />}
                    {item.status === 'upcoming' && <AlertCircle className="h-4 w-4" />}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className={`w-0.5 h-12 ${
                      item.status === 'completed' ? 'bg-green-200' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="font-medium">{item.title}</div>
                    <div className="text-sm text-muted-foreground">{item.date}</div>
                  </div>
                  <div className="text-sm text-muted-foreground">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <h3 className="text-lg font-medium">数据分析</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">总曝光量</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">280K</div>
                <p className="text-xs text-muted-foreground">
                  +12% 较上周
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">总互动量</CardTitle>
                <Heart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">23.8K</div>
                <p className="text-xs text-muted-foreground">
                  +8.5% 互动率
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">平均互动率</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8.5%</div>
                <p className="text-xs text-muted-foreground">
                  高于行业平均
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">转化率</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3.2%</div>
                <p className="text-xs text-muted-foreground">
                  预估ROI 3.2x
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 平台分布 */}
          <Card>
            <CardHeader>
              <CardTitle>平台数据分布</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>小红书</span>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">280K</div>
                    <div className="text-sm text-muted-foreground">100%</div>
                  </div>
                </div>
                <Progress value={100} className="h-2" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}