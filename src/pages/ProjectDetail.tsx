import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { useAuth } from '@/hooks/useAuth'
import {
  ArrowLeft,
  Calendar,
  DollarSign,
  Users,
  Target,
  TrendingUp,
  Edit,
  Plus,
  MoreHorizontal,
  Eye,
  MessageSquare,
  FileText,
  BarChart3
} from 'lucide-react'

interface Project {
  id: string
  name: string
  client: string
  status: '进行中' | '已完成' | '暂停' | '计划中'
  budget: string
  startDate: string
  endDate: string
  progress: number
  roi: string
  campaigns: number
  influencers: number
  description: string
  category: string
  priority: '高' | '中' | '低'
  createdAt: string
  updatedAt: string
}

interface Campaign {
  id: string
  name: string
  platform: string
  status: string
  budget: string
  influencers: number
  reach: string
  engagement: string
}

interface ProjectInfluencer {
  id: string
  name: string
  platform: string
  followers: string
  engagement: string
  status: string
  fee: string
  avatar: string
}

// 模拟项目数据
const mockProject: Project = {
  id: '1',
  name: '春季美妆新品推广',
  client: '美丽佳人化妆品',
  status: '进行中',
  budget: '¥500,000',
  startDate: '2024-03-01',
  endDate: '2024-05-31',
  progress: 65,
  roi: '3.2x',
  campaigns: 5,
  influencers: 12,
  description: '针对春季美妆市场，通过多平台达人合作推广新品口红系列，目标提升品牌知名度和销售转化。',
  category: '美妆护肤',
  priority: '高',
  createdAt: '2024-02-15T10:00:00Z',
  updatedAt: '2024-03-15T14:30:00Z'
}

const mockCampaigns: Campaign[] = [
  {
    id: '1',
    name: '小红书种草活动',
    platform: '小红书',
    status: '进行中',
    budget: '¥150,000',
    influencers: 5,
    reach: '280K',
    engagement: '8.5%'
  },
  {
    id: '2',
    name: '抖音挑战赛',
    platform: '抖音',
    status: '已完成',
    budget: '¥200,000',
    influencers: 4,
    reach: '1.2M',
    engagement: '12.3%'
  },
  {
    id: '3',
    name: 'B站测评视频',
    platform: 'B站',
    status: '计划中',
    budget: '¥100,000',
    influencers: 3,
    reach: '-',
    engagement: '-'
  }
]

const mockInfluencers: ProjectInfluencer[] = [
  {
    id: '1',
    name: '美妆小仙女',
    platform: '小红书',
    followers: '85.2K',
    engagement: '8.5%',
    status: '已合作',
    fee: '¥15,000',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20asian%20girl%20makeup%20influencer%20portrait&image_size=square'
  },
  {
    id: '2',
    name: '口红试色达人',
    platform: '抖音',
    followers: '156K',
    engagement: '12.3%',
    status: '进行中',
    fee: '¥25,000',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=young%20woman%20beauty%20blogger%20lipstick%20testing&image_size=square'
  },
  {
    id: '3',
    name: '护肤科普博主',
    platform: 'B站',
    followers: '92.5K',
    engagement: '15.2%',
    status: '待联系',
    fee: '¥18,000',
    avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=skincare%20expert%20woman%20professional%20portrait&image_size=square'
  }
]

const statusColors = {
  '计划中': 'bg-blue-100 text-blue-800',
  '进行中': 'bg-green-100 text-green-800',
  '已完成': 'bg-gray-100 text-gray-800',
  '暂停': 'bg-red-100 text-red-800',
  '待联系': 'bg-yellow-100 text-yellow-800'
}

const priorityColors = {
  '高': 'bg-red-100 text-red-800',
  '中': 'bg-yellow-100 text-yellow-800',
  '低': 'bg-green-100 text-green-800'
}

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { usePermission } = useAuth()
  const [project, setProject] = useState<Project | null>(null)
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns)
  const [influencers, setInfluencers] = useState<ProjectInfluencer[]>(mockInfluencers)

  const canManageProjects = usePermission('项目管理')

  useEffect(() => {
    // 模拟获取项目数据
    setProject(mockProject)
  }, [id])

  if (!project) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="text-lg font-medium">加载中...</div>
          <div className="text-sm text-muted-foreground">正在获取项目信息</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 页面头部 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => navigate('/projects')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回项目列表
          </Button>
          <div>
            <h1 className="text-2xl font-bold">{project.name}</h1>
            <p className="text-muted-foreground">{project.client}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={priorityColors[project.priority]}>
            {project.priority}优先级
          </Badge>
          <Badge className={statusColors[project.status]}>
            {project.status}
          </Badge>
          {canManageProjects && (
            <Button>
              <Edit className="mr-2 h-4 w-4" />
              编辑项目
            </Button>
          )}
        </div>
      </div>

      {/* 项目概览 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">项目预算</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{project.budget}</div>
            <p className="text-xs text-muted-foreground">
              已使用 65%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">项目进度</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{project.progress}%</div>
            <Progress value={project.progress} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">合作达人</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{project.influencers}</div>
            <p className="text-xs text-muted-foreground">
              5个平台
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">预期ROI</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{project.roi}</div>
            <p className="text-xs text-muted-foreground">
              超出预期 20%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 项目详情标签页 */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">项目概览</TabsTrigger>
          <TabsTrigger value="campaigns">营销活动</TabsTrigger>
          <TabsTrigger value="influencers">合作达人</TabsTrigger>
          <TabsTrigger value="analytics">数据分析</TabsTrigger>
          <TabsTrigger value="files">项目文件</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>项目信息</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">开始日期：{project.startDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">结束日期：{project.endDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">项目类别：{project.category}</span>
                </div>
                <Separator />
                <div>
                  <h4 className="text-sm font-medium mb-2">项目描述</h4>
                  <p className="text-sm text-muted-foreground">{project.description}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>项目时间线</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">项目启动</div>
                      <div className="text-xs text-muted-foreground">2024-03-01</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">达人招募完成</div>
                      <div className="text-xs text-muted-foreground">2024-03-15</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">内容制作中</div>
                      <div className="text-xs text-muted-foreground">进行中</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gray-300 rounded-full" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">效果评估</div>
                      <div className="text-xs text-muted-foreground">2024-05-31</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="campaigns" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">营销活动</h3>
            {canManageProjects && (
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                创建活动
              </Button>
            )}
          </div>
          <div className="grid gap-4">
            {campaigns.map((campaign) => (
              <Card key={campaign.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div>
                        <h4 className="font-medium">{campaign.name}</h4>
                        <p className="text-sm text-muted-foreground">{campaign.platform}</p>
                      </div>
                      <Badge className={statusColors[campaign.status as keyof typeof statusColors]}>
                        {campaign.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-center">
                        <div className="font-medium">{campaign.budget}</div>
                        <div className="text-muted-foreground">预算</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{campaign.influencers}</div>
                        <div className="text-muted-foreground">达人数</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{campaign.reach}</div>
                        <div className="text-muted-foreground">触达</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{campaign.engagement}</div>
                        <div className="text-muted-foreground">互动率</div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="influencers" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">合作达人</h3>
            {canManageProjects && (
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                添加达人
              </Button>
            )}
          </div>
          <div className="grid gap-4">
            {influencers.map((influencer) => (
              <Card key={influencer.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarImage src={influencer.avatar} />
                        <AvatarFallback>{influencer.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-medium">{influencer.name}</h4>
                        <p className="text-sm text-muted-foreground">{influencer.platform}</p>
                      </div>
                      <Badge className={statusColors[influencer.status as keyof typeof statusColors]}>
                        {influencer.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="text-center">
                        <div className="font-medium">{influencer.followers}</div>
                        <div className="text-muted-foreground">粉丝数</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{influencer.engagement}</div>
                        <div className="text-muted-foreground">互动率</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{influencer.fee}</div>
                        <div className="text-muted-foreground">合作费用</div>
                      </div>
                      <div className="flex gap-1">
                        <Button variant="ghost" size="sm">
                          <MessageSquare className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  数据概览
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm">总曝光量</span>
                    <span className="font-medium">2.8M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">总互动量</span>
                    <span className="font-medium">156K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">平均互动率</span>
                    <span className="font-medium">5.6%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">转化率</span>
                    <span className="font-medium">2.3%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>平台分布</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">小红书</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div className="w-3/5 h-full bg-red-500 rounded-full" />
                      </div>
                      <span className="text-sm font-medium">60%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">抖音</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div className="w-1/3 h-full bg-blue-500 rounded-full" />
                      </div>
                      <span className="text-sm font-medium">30%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">B站</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-200 rounded-full">
                        <div className="w-1/12 h-full bg-pink-500 rounded-full" />
                      </div>
                      <span className="text-sm font-medium">10%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="files" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium">项目文件</h3>
            {canManageProjects && (
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                上传文件
              </Button>
            )}
          </div>
          <div className="grid gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <FileText className="h-8 w-8 text-blue-500" />
                  <div className="flex-1">
                    <h4 className="font-medium">项目Brief.pdf</h4>
                    <p className="text-sm text-muted-foreground">上传于 2024-03-01 · 2.3 MB</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <FileText className="h-8 w-8 text-green-500" />
                  <div className="flex-1">
                    <h4 className="font-medium">达人名单.xlsx</h4>
                    <p className="text-sm text-muted-foreground">上传于 2024-03-05 · 1.8 MB</p>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}