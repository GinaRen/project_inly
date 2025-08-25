import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  ArrowLeft,
  Star,
  MapPin,
  Calendar,
  Users,
  TrendingUp,
  MessageCircle,
  Heart,
  Share2,
  Eye,
  DollarSign,
  Mail,
  Phone,
  Instagram,
  Youtube,
  Twitter,
  Globe,
  Edit,
  Plus,
  X
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import TagManager from '@/components/TagManager'

// 扩展的达人接口
interface InfluencerDetail {
  id: string
  name: string
  avatar: string
  platform: string
  followers: string
  engagement: string
  category: string
  status: string
  country: string
  language: string
  email: string
  phone: string
  bio: string
  tags: string[]
  rating: number
  lastContact: string
  collaborationCount: number
  avgCPM: string
  verified: boolean
  joinDate: string
  socialLinks: {
    instagram?: string
    youtube?: string
    twitter?: string
    website?: string
  }
  demographics: {
    ageRange: string
    genderSplit: { male: number; female: number }
    topCountries: { country: string; percentage: number }[]
  }
  contentMetrics: {
    avgViews: string
    avgLikes: string
    avgComments: string
    avgShares: string
    postFrequency: string
  }
  collaborationHistory: {
    id: string
    brand: string
    campaign: string
    date: string
    performance: string
    status: string
  }[]
  mediaKit: {
    rates: {
      post: string
      story: string
      reel: string
      video: string
    }
    deliverables: string[]
    exclusivity: string
  }
}

// 模拟达人详情数据
const mockInfluencerDetail: InfluencerDetail = {
  id: '1',
  name: 'Emma Chen',
  avatar: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=professional%20portrait%20of%20asian%20female%20influencer%20with%20modern%20style&image_size=square',
  platform: 'Instagram',
  followers: '2.5M',
  engagement: '4.2%',
  category: '时尚',
  status: '已合作',
  country: '中国',
  language: '中文',
  email: 'emma.chen@example.com',
  phone: '+86 138 0013 8000',
  bio: '时尚博主 | 生活方式达人 | 与你分享美好生活的每一刻 ✨',
  tags: ['时尚', '美妆', '生活方式', '旅行', '摄影'],
  rating: 4.8,
  lastContact: '2024-01-15',
  collaborationCount: 12,
  avgCPM: '$2.5',
  verified: true,
  joinDate: '2022-03-15',
  socialLinks: {
    instagram: 'https://instagram.com/emmachen',
    youtube: 'https://youtube.com/emmachen',
    twitter: 'https://twitter.com/emmachen',
    website: 'https://emmachen.com'
  },
  demographics: {
    ageRange: '18-34',
    genderSplit: { male: 25, female: 75 },
    topCountries: [
      { country: '中国', percentage: 45 },
      { country: '美国', percentage: 20 },
      { country: '日本', percentage: 15 },
      { country: '韩国', percentage: 10 },
      { country: '其他', percentage: 10 }
    ]
  },
  contentMetrics: {
    avgViews: '150K',
    avgLikes: '8.5K',
    avgComments: '320',
    avgShares: '180',
    postFrequency: '每周3-4次'
  },
  collaborationHistory: [
    {
      id: '1',
      brand: 'Chanel',
      campaign: '春季新品推广',
      date: '2024-01-10',
      performance: '优秀',
      status: '已完成'
    },
    {
      id: '2',
      brand: 'Dior',
      campaign: '香水系列',
      date: '2023-12-15',
      performance: '良好',
      status: '已完成'
    },
    {
      id: '3',
      brand: 'Louis Vuitton',
      campaign: '手袋推广',
      date: '2023-11-20',
      performance: '优秀',
      status: '已完成'
    }
  ],
  mediaKit: {
    rates: {
      post: '$1,500',
      story: '$800',
      reel: '$2,000',
      video: '$3,500'
    },
    deliverables: ['高质量图片', '视频内容', '故事分享', '直播互动'],
    exclusivity: '同类别品牌30天排他期'
  }
}

const statusColors: Record<string, string> = {
  '已合作': 'bg-green-100 text-green-800',
  '待联系': 'bg-blue-100 text-blue-800',
  '洽谈中': 'bg-yellow-100 text-yellow-800',
  '已拒绝': 'bg-red-100 text-red-800',
  '黑名单': 'bg-gray-100 text-gray-800'
}

const performanceColors: Record<string, string> = {
  '优秀': 'bg-green-100 text-green-800',
  '良好': 'bg-blue-100 text-blue-800',
  '一般': 'bg-yellow-100 text-yellow-800',
  '较差': 'bg-red-100 text-red-800'
}

export default function InfluencerDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { usePermission } = useAuth()
  const [influencer, setInfluencer] = useState<InfluencerDetail | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [newTag, setNewTag] = useState('')

  const canManageInfluencers = usePermission('达人管理')

  useEffect(() => {
    // 模拟获取达人详情数据
    setInfluencer(mockInfluencerDetail)
  }, [id])

  const handleAddTag = () => {
    if (newTag.trim() && influencer) {
      setInfluencer({
        ...influencer,
        tags: [...influencer.tags, newTag.trim()]
      })
      setNewTag('')
    }
  }

  const handleRemoveTag = (tagToRemove: string) => {
    if (influencer) {
      setInfluencer({
        ...influencer,
        tags: influencer.tags.filter(tag => tag !== tagToRemove)
      })
    }
  }

  if (!influencer) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">加载中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 头部导航 */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate('/influencers')}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          返回列表
        </Button>
        <div className="flex-1" />
        {canManageInfluencers && (
          <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
            <Edit className="h-4 w-4 mr-2" />
            {isEditing ? '保存' : '编辑'}
          </Button>
        )}
        <Button>
          <MessageCircle className="h-4 w-4 mr-2" />
          联系达人
        </Button>
      </div>

      {/* 达人基本信息 */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex flex-col items-center md:items-start">
              <Avatar className="h-32 w-32 mb-4">
                <AvatarImage src={influencer.avatar} />
                <AvatarFallback className="text-2xl">
                  {influencer.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-2xl font-bold">{influencer.name}</h1>
                {influencer.verified && (
                  <Badge variant="secondary" className="text-xs px-2 py-1">
                    ✓ 已认证
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {influencer.country}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  加入于 {influencer.joinDate}
                </div>
              </div>
              <div className="flex gap-2">
                {influencer.socialLinks.instagram && (
                  <Button variant="outline" size="sm">
                    <Instagram className="h-4 w-4" />
                  </Button>
                )}
                {influencer.socialLinks.youtube && (
                  <Button variant="outline" size="sm">
                    <Youtube className="h-4 w-4" />
                  </Button>
                )}
                {influencer.socialLinks.twitter && (
                  <Button variant="outline" size="sm">
                    <Twitter className="h-4 w-4" />
                  </Button>
                )}
                {influencer.socialLinks.website && (
                  <Button variant="outline" size="sm">
                    <Globe className="h-4 w-4" />
                  </Button>
                )}
              </div>
            </div>

            <div className="flex-1 space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{influencer.followers}</div>
                  <div className="text-sm text-muted-foreground">粉丝数</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{influencer.engagement}</div>
                  <div className="text-sm text-muted-foreground">互动率</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span className="text-2xl font-bold">{influencer.rating}</span>
                  </div>
                  <div className="text-sm text-muted-foreground">评分</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold">{influencer.collaborationCount}</div>
                  <div className="text-sm text-muted-foreground">合作次数</div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">平台:</span>
                  <Badge variant="outline">{influencer.platform}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">类别:</span>
                  <Badge variant="secondary">{influencer.category}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">状态:</span>
                  <Badge className={statusColors[influencer.status]}>
                    {influencer.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">平均CPM:</span>
                  <span className="font-medium">{influencer.avgCPM}</span>
                </div>
              </div>

              <Separator />

              <div>
                <h3 className="font-medium mb-2">简介</h3>
                <p className="text-sm text-muted-foreground">{influencer.bio}</p>
              </div>

              <div>
                <h3 className="font-medium mb-2">联系方式</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{influencer.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{influencer.phone}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 标签管理 */}
      <Card>
        <CardHeader>
          <CardTitle>标签管理</CardTitle>
          <CardDescription>管理达人的标签，便于分类和搜索</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {influencer.tags.map((tag, index) => (
                <div key={index} className="flex items-center gap-1">
                  <Badge variant="secondary">{tag}</Badge>
                  {isEditing && canManageInfluencers && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={() => handleRemoveTag(tag)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
            {isEditing && canManageInfluencers && (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="添加新标签"
                    className="flex-1 px-3 py-2 border border-input rounded-md text-sm"
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTag()}
                  />
                  <Button size="sm" onClick={handleAddTag}>
                    <Plus className="h-4 w-4" />
                  </Button>
                  <TagManager 
                    trigger={
                      <Button variant="outline" size="sm">
                        从标签库选择
                      </Button>
                    }
                    mode="select"
                    onTagSelect={(tag) => {
                      if (influencer && !influencer.tags.includes(tag.name)) {
                        setInfluencer({
                          ...influencer,
                          tags: [...influencer.tags, tag.name]
                        })
                      }
                    }}
                  />
                </div>
              )}
          </div>
        </CardContent>
      </Card>

      {/* 详细信息标签页 */}
      <Tabs defaultValue="analytics" className="space-y-4">
        <TabsList>
          <TabsTrigger value="analytics">数据分析</TabsTrigger>
          <TabsTrigger value="demographics">受众画像</TabsTrigger>
          <TabsTrigger value="history">合作历史</TabsTrigger>
          <TabsTrigger value="mediakit">媒体资料</TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>内容表现</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">平均观看量</span>
                    <span className="font-medium">{influencer.contentMetrics.avgViews}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">平均点赞数</span>
                    <span className="font-medium">{influencer.contentMetrics.avgLikes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">平均评论数</span>
                    <span className="font-medium">{influencer.contentMetrics.avgComments}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">平均分享数</span>
                    <span className="font-medium">{influencer.contentMetrics.avgShares}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">发布频率</span>
                    <span className="font-medium">{influencer.contentMetrics.postFrequency}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>互动趋势</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-48 flex items-center justify-center text-muted-foreground">
                  图表占位符 - 互动趋势图
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="demographics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>性别分布</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>女性</span>
                      <span>{influencer.demographics.genderSplit.female}%</span>
                    </div>
                    <Progress value={influencer.demographics.genderSplit.female} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>男性</span>
                      <span>{influencer.demographics.genderSplit.male}%</span>
                    </div>
                    <Progress value={influencer.demographics.genderSplit.male} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>地区分布</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {influencer.demographics.topCountries.map((country, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{country.country}</span>
                        <span>{country.percentage}%</span>
                      </div>
                      <Progress value={country.percentage} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>年龄分布</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <div className="text-2xl font-bold mb-2">{influencer.demographics.ageRange}</div>
                <div className="text-muted-foreground">主要年龄段</div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>合作历史</CardTitle>
              <CardDescription>与该达人的历史合作记录</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {influencer.collaborationHistory.map((collaboration) => (
                  <div key={collaboration.id} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-medium">{collaboration.brand}</h4>
                        <p className="text-sm text-muted-foreground">{collaboration.campaign}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">{collaboration.date}</div>
                        <Badge className={performanceColors[collaboration.performance]}>
                          {collaboration.performance}
                        </Badge>
                      </div>
                    </div>
                    <Badge variant="outline">{collaboration.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mediakit" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>报价信息</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">单条帖子</span>
                    <span className="font-medium">{influencer.mediaKit.rates.post}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">故事分享</span>
                    <span className="font-medium">{influencer.mediaKit.rates.story}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">短视频</span>
                    <span className="font-medium">{influencer.mediaKit.rates.reel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">长视频</span>
                    <span className="font-medium">{influencer.mediaKit.rates.video}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>交付内容</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {influencer.mediaKit.deliverables.map((deliverable, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="h-2 w-2 bg-primary rounded-full" />
                      <span className="text-sm">{deliverable}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>合作条款</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{influencer.mediaKit.exclusivity}</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}