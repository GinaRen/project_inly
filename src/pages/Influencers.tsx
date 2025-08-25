import { useState, useMemo, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAuth } from "@/contexts/AuthContext"
import { useNavigate } from "react-router-dom"
import { Search, Filter, Plus, Upload, Users, Eye, Star, MessageCircle, Mail, Phone, MapPin, Calendar, TrendingUp, Heart, Share2, MoreHorizontal } from "lucide-react"
import { Loading, LoadingCard } from "@/components/ui/loading"
import { NoInfluencersFound, NoSearchResults } from "@/components/ui/empty-state"

interface Influencer {
  id: string
  name: string
  avatar: string
  platform: string
  followers: string
  engagement: string
  category: string
  status: "优质" | "已合作" | "有意向" | "有回复" | "待联系"
  country: string
  language: string
  email?: string
  phone?: string
  bio?: string
  tags: string[]
  rating: number
  lastContact?: string
  collaborationCount: number
  avgCPM: string
  verified: boolean
}

const mockInfluencers: Influencer[] = [
  {
    id: "1",
    name: "@beauty_guru_sarah",
    avatar: "",
    platform: "Instagram",
    followers: "125K",
    engagement: "4.2%",
    category: "美妆",
    status: "优质",
    country: "美国",
    language: "英语",
    email: "sarah@example.com",
    phone: "+1-555-0123",
    bio: "美妆博主，专注护肤和彩妆教程，拥有5年内容创作经验",
    tags: ["护肤", "彩妆", "美妆教程", "产品测评"],
    rating: 4.8,
    lastContact: "2024-01-15",
    collaborationCount: 12,
    avgCPM: "$25",
    verified: true
  },
  {
    id: "2",
    name: "@gaming_master_alex",
    avatar: "",
    platform: "TikTok",
    followers: "89K",
    engagement: "6.8%",
    category: "游戏",
    status: "已合作",
    country: "加拿大",
    language: "英语",
    email: "alex@example.com",
    bio: "游戏主播，专注手游和PC游戏内容",
    tags: ["手游", "PC游戏", "游戏评测", "直播"],
    rating: 4.5,
    lastContact: "2024-01-20",
    collaborationCount: 8,
    avgCPM: "$18",
    verified: true
  },
  {
    id: "3",
    name: "@fashion_forward_emma",
    avatar: "",
    platform: "YouTube",
    followers: "234K",
    engagement: "3.5%",
    category: "时尚",
    status: "有意向",
    country: "英国",
    language: "英语",
    email: "emma@example.com",
    bio: "时尚博主，分享穿搭灵感和时尚趋势",
    tags: ["穿搭", "时尚", "街拍", "品牌合作"],
    rating: 4.3,
    lastContact: "2024-01-10",
    collaborationCount: 15,
    avgCPM: "$32",
    verified: false
  },
  {
    id: "4",
    name: "@fitness_coach_mike",
    avatar: "",
    platform: "Instagram",
    followers: "156K",
    engagement: "5.1%",
    category: "健身",
    status: "待联系",
    country: "澳大利亚",
    language: "英语",
    email: "mike@example.com",
    bio: "健身教练，分享健身知识和营养建议",
    tags: ["健身", "营养", "减脂", "增肌"],
    rating: 4.6,
    collaborationCount: 6,
    avgCPM: "$28",
    verified: true
  },
  {
    id: "5",
    name: "@foodie_adventures",
    avatar: "",
    platform: "TikTok",
    followers: "78K",
    engagement: "7.2%",
    category: "美食",
    status: "有回复",
    country: "日本",
    language: "日语",
    email: "foodie@example.com",
    bio: "美食探索者，分享各地特色美食",
    tags: ["美食", "探店", "料理", "旅行"],
    rating: 4.4,
    lastContact: "2024-01-18",
    collaborationCount: 10,
    avgCPM: "$22",
    verified: true
  }
]

const statusColors = {
  "优质": "bg-green-100 text-green-800",
  "已合作": "bg-blue-100 text-blue-800",
  "有意向": "bg-yellow-100 text-yellow-800",
  "有回复": "bg-purple-100 text-purple-800",
  "待联系": "bg-gray-100 text-gray-800"
}

export default function Influencers() {
  const { user, usePermission } = useAuth()
  const navigate = useNavigate()
  const [influencers, setInfluencers] = useState<Influencer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedPlatform, setSelectedPlatform] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [selectedInfluencers, setSelectedInfluencers] = useState<string[]>([])
  const [viewMode, setViewMode] = useState<"table" | "grid">("table")
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showContactDialog, setShowContactDialog] = useState(false)
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null)

  // 模拟数据加载
  useEffect(() => {
    const loadInfluencers = async () => {
      setIsLoading(true)
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1500))
      setInfluencers(mockInfluencers)
      setIsLoading(false)
    }
    
    loadInfluencers()
  }, [])

  // 筛选逻辑
  const filteredInfluencers = useMemo(() => {
    return influencers.filter(influencer => {
      const matchesSearch = influencer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           influencer.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      const matchesCategory = selectedCategory === "all" || influencer.category === selectedCategory
      const matchesPlatform = selectedPlatform === "all" || influencer.platform.toLowerCase() === selectedPlatform
      const matchesStatus = selectedStatus === "all" || influencer.status === selectedStatus
      
      return matchesSearch && matchesCategory && matchesPlatform && matchesStatus
    })
  }, [influencers, searchTerm, selectedCategory, selectedPlatform, selectedStatus])

  // 统计数据
  const stats = useMemo(() => {
    const total = influencers.length
    const premium = influencers.filter(i => i.status === "优质").length
    const collaborated = influencers.filter(i => i.status === "已合作").length
    const avgEngagement = total > 0 ? (influencers.reduce((sum, i) => sum + parseFloat(i.engagement), 0) / total).toFixed(1) : '0.0'
    
    return { total, premium, collaborated, avgEngagement }
  }, [influencers])

  const handleSelectInfluencer = (id: string, checked: boolean) => {
    if (checked) {
      setSelectedInfluencers(prev => [...prev, id])
    } else {
      setSelectedInfluencers(prev => prev.filter(item => item !== id))
    }
  }

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedInfluencers(filteredInfluencers.map(i => i.id))
    } else {
      setSelectedInfluencers([])
    }
  }

  const handleContactInfluencer = (influencer: Influencer) => {
    setSelectedInfluencer(influencer)
    setShowContactDialog(true)
  }

  const canManageInfluencers = usePermission("达人管理")

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">达人资源库</h1>
          <p className="text-muted-foreground">管理和搜索达人资源，构建您的营销网络</p>
        </div>
        {/* 操作栏 */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">
              已选择 {selectedInfluencers.length} 个达人
            </span>
            {selectedInfluencers.length > 0 && (
              <>
                <Button variant="outline" size="sm">
                  <Mail className="h-4 w-4 mr-2" />
                  批量联系
                </Button>
                <Button variant="outline" size="sm">
                  <Heart className="h-4 w-4 mr-2" />
                  添加到收藏
                </Button>
              </>
            )}
            {canManageInfluencers && (
              <>
                <Button variant="outline" size="sm">
                  <Upload className="h-4 w-4 mr-2" />
                  批量导入
                </Button>
                <Button variant="outline" size="sm">
                  <Users className="h-4 w-4 mr-2" />
                  导出数据
                </Button>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex border rounded-md">
              <Button
                variant={viewMode === "table" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("table")}
                className="rounded-r-none"
              >
                表格视图
              </Button>
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="rounded-l-none"
              >
                卡片视图
              </Button>
            </div>
            {canManageInfluencers && (
              <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="h-4 w-4 mr-2" />
                    添加达人
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-md">
                  <DialogHeader>
                    <DialogTitle>添加新达人</DialogTitle>
                    <DialogDescription>
                      手动添加达人信息或从社交平台导入
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">达人名称</Label>
                      <Input id="name" placeholder="@username" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="platform">平台</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="选择平台" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="instagram">Instagram</SelectItem>
                          <SelectItem value="tiktok">TikTok</SelectItem>
                          <SelectItem value="youtube">YouTube</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="category">类别</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="选择类别" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="美妆">美妆</SelectItem>
                          <SelectItem value="游戏">游戏</SelectItem>
                          <SelectItem value="时尚">时尚</SelectItem>
                          <SelectItem value="健身">健身</SelectItem>
                          <SelectItem value="美食">美食</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bio">简介</Label>
                      <Textarea id="bio" placeholder="达人简介..." />
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                        取消
                      </Button>
                      <Button onClick={() => setShowAddDialog(false)}>
                        添加
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )}
          </div>
        </div>
      </div>

      {/* 统计概览 */}
      <div className="grid gap-4 md:grid-cols-4">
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
                <CardTitle className="text-sm font-medium">总达人数</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.total.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">+12% 较上月</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">优质达人</CardTitle>
                <Badge className="h-4 w-4 bg-green-100 text-green-800" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.premium}</div>
                <p className="text-xs text-muted-foreground">{((stats.premium / stats.total) * 100).toFixed(1)}% 占比</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">已合作</CardTitle>
                <Badge className="h-4 w-4 bg-blue-100 text-blue-800" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.collaborated}</div>
                <p className="text-xs text-muted-foreground">{((stats.collaborated / stats.total) * 100).toFixed(1)}% 占比</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">平均互动率</CardTitle>
                <Eye className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.avgEngagement}%</div>
                <p className="text-xs text-muted-foreground">+0.3% 较上月</p>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* 搜索和筛选 */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="搜索达人名称或标签..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="类别" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类别</SelectItem>
                  <SelectItem value="美妆">美妆</SelectItem>
                  <SelectItem value="游戏">游戏</SelectItem>
                  <SelectItem value="时尚">时尚</SelectItem>
                  <SelectItem value="健身">健身</SelectItem>
                  <SelectItem value="美食">美食</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedPlatform} onValueChange={setSelectedPlatform}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="平台" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部平台</SelectItem>
                  <SelectItem value="instagram">Instagram</SelectItem>
                  <SelectItem value="tiktok">TikTok</SelectItem>
                  <SelectItem value="youtube">YouTube</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部状态</SelectItem>
                  <SelectItem value="优质">优质</SelectItem>
                  <SelectItem value="已合作">已合作</SelectItem>
                  <SelectItem value="有意向">有意向</SelectItem>
                  <SelectItem value="有回复">有回复</SelectItem>
                  <SelectItem value="待联系">待联系</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* 达人列表 */}
      {viewMode === "table" ? (
        <Card>
          <CardHeader>
            <CardTitle>达人列表</CardTitle>
            <CardDescription>共找到 {filteredInfluencers.length} 位达人</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="space-y-4">
                <LoadingCard />
                <LoadingCard />
                <LoadingCard />
                <LoadingCard />
                <LoadingCard />
              </div>
            ) : filteredInfluencers.length === 0 ? (
              influencers.length === 0 ? (
                <NoInfluencersFound />
              ) : (
                <NoSearchResults searchTerm={searchTerm} onClearSearch={() => setSearchTerm('')} />
              )
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">
                      <Checkbox
                        checked={selectedInfluencers.length === filteredInfluencers.length && filteredInfluencers.length > 0}
                        onCheckedChange={handleSelectAll}
                      />
                    </TableHead>
                    <TableHead>达人</TableHead>
                    <TableHead>平台</TableHead>
                    <TableHead>粉丝数</TableHead>
                    <TableHead>互动率</TableHead>
                    <TableHead>类别</TableHead>
                    <TableHead>状态</TableHead>
                    <TableHead>评分</TableHead>
                    <TableHead>合作次数</TableHead>
                    <TableHead>操作</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInfluencers.map((influencer) => (
                    <TableRow key={influencer.id}>
                      <TableCell>
                        <Checkbox
                          checked={selectedInfluencers.includes(influencer.id)}
                          onCheckedChange={(checked) => handleSelectInfluencer(influencer.id, checked as boolean)}
                        />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={influencer.avatar} />
                            <AvatarFallback>{influencer.name.slice(1, 3).toUpperCase()}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">{influencer.name}</span>
                              {influencer.verified && (
                                <Badge variant="secondary" className="text-xs px-1 py-0">
                                  ✓
                                </Badge>
                              )}
                            </div>
                            <div className="text-sm text-muted-foreground">{influencer.country}</div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{influencer.platform}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{influencer.followers}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-3 w-3 text-green-500" />
                          {influencer.engagement}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{influencer.category}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[influencer.status]}>
                          {influencer.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm">{influencer.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="text-sm text-muted-foreground">{influencer.collaborationCount}次</span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <Button
                             variant="ghost"
                             size="sm"
                             onClick={() => navigate(`/influencers/${influencer.id}`)}
                           >
                             <Eye className="h-4 w-4" />
                           </Button>
                           <Button
                             variant="ghost"
                             size="sm"
                             onClick={() => handleContactInfluencer(influencer)}
                           >
                             <MessageCircle className="h-4 w-4" />
                           </Button>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <>
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
              <LoadingCard />
            </>
          ) : filteredInfluencers.length === 0 ? (
            <div className="col-span-full">
              {influencers.length === 0 ? (
                <NoInfluencersFound />
              ) : (
                <NoSearchResults searchTerm={searchTerm} onClearSearch={() => setSearchTerm('')} />
              )}
            </div>
          ) : (
            filteredInfluencers.map((influencer) => (
            <Card key={influencer.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={influencer.avatar} />
                      <AvatarFallback>{influencer.name.slice(1, 3).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{influencer.name}</h3>
                        {influencer.verified && (
                          <Badge variant="secondary" className="text-xs px-1 py-0">
                            ✓
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{influencer.country}</p>
                    </div>
                  </div>
                  <Checkbox
                    checked={selectedInfluencers.includes(influencer.id)}
                    onCheckedChange={(checked) => handleSelectInfluencer(influencer.id, checked as boolean)}
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="outline">{influencer.platform}</Badge>
                  <Badge className={statusColors[influencer.status]}>
                    {influencer.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">粉丝数</p>
                    <p className="font-medium">{influencer.followers}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">互动率</p>
                    <p className="font-medium text-green-600">{influencer.engagement}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">评分</p>
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{influencer.rating}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-muted-foreground">合作次数</p>
                    <p className="font-medium">{influencer.collaborationCount}次</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-muted-foreground text-sm">标签</p>
                  <div className="flex flex-wrap gap-1">
                    {influencer.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                    {influencer.tags.length > 3 && (
                      <Badge variant="secondary" className="text-xs">
                        +{influencer.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {influencer.bio && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {influencer.bio}
                  </p>
                )}

                <div className="flex gap-2 pt-2">
                  <Button
                     variant="outline"
                     size="sm"
                     className="flex-1"
                     onClick={() => navigate(`/influencers/${influencer.id}`)}
                   >
                     <Eye className="h-4 w-4 mr-1" />
                     查看
                   </Button>
                   <Button
                     variant="outline"
                     size="sm"
                     className="flex-1"
                     onClick={() => handleContactInfluencer(influencer)}
                   >
                     <MessageCircle className="h-4 w-4 mr-1" />
                     联系
                   </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
        </div>
      )}

      {/* 添加达人对话框 */}
       <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
         <DialogContent className="max-w-md">
           <DialogHeader>
             <DialogTitle>添加达人</DialogTitle>
             <DialogDescription>
               手动添加新的达人信息
             </DialogDescription>
           </DialogHeader>
           <div className="space-y-4">
             <div className="space-y-2">
               <Label htmlFor="name">达人姓名</Label>
               <Input id="name" placeholder="请输入达人姓名" />
             </div>
             <div className="space-y-2">
               <Label htmlFor="platform">平台</Label>
               <Select>
                 <SelectTrigger>
                   <SelectValue placeholder="选择平台" />
                 </SelectTrigger>
                 <SelectContent>
                   <SelectItem value="instagram">Instagram</SelectItem>
                   <SelectItem value="tiktok">TikTok</SelectItem>
                   <SelectItem value="youtube">YouTube</SelectItem>
                   <SelectItem value="xiaohongshu">小红书</SelectItem>
                   <SelectItem value="weibo">微博</SelectItem>
                   <SelectItem value="douyin">抖音</SelectItem>
                 </SelectContent>
               </Select>
             </div>
             <div className="space-y-2">
               <Label htmlFor="category">类别</Label>
               <Select>
                 <SelectTrigger>
                   <SelectValue placeholder="选择类别" />
                 </SelectTrigger>
                 <SelectContent>
                   <SelectItem value="时尚">时尚</SelectItem>
                   <SelectItem value="美妆">美妆</SelectItem>
                   <SelectItem value="生活方式">生活方式</SelectItem>
                   <SelectItem value="科技">科技</SelectItem>
                   <SelectItem value="旅行">旅行</SelectItem>
                   <SelectItem value="健身">健身</SelectItem>
                   <SelectItem value="美食">美食</SelectItem>
                   <SelectItem value="游戏">游戏</SelectItem>
                 </SelectContent>
               </Select>
             </div>
             <div className="space-y-2">
               <Label htmlFor="bio">简介</Label>
               <Textarea id="bio" placeholder="请输入达人简介..." rows={3} />
             </div>
             <div className="flex justify-end gap-2">
               <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                 取消
               </Button>
               <Button onClick={() => setShowAddDialog(false)}>
                 添加
               </Button>
             </div>
           </div>
         </DialogContent>
       </Dialog>

       {/* 联系达人对话框 */}
       <Dialog open={showContactDialog} onOpenChange={setShowContactDialog}>
         <DialogContent className="max-w-md">
           <DialogHeader>
             <DialogTitle>联系达人</DialogTitle>
             <DialogDescription>
               向 {selectedInfluencer?.name} 发送合作邀请
             </DialogDescription>
           </DialogHeader>
           <div className="space-y-4">
             <div className="space-y-2">
               <Label htmlFor="subject">主题</Label>
               <Input id="subject" placeholder="合作邀请主题" />
             </div>
             <div className="space-y-2">
               <Label htmlFor="message">消息内容</Label>
               <Textarea id="message" placeholder="请输入您的合作邀请内容..." rows={4} />
             </div>
             <div className="flex justify-end gap-2">
               <Button variant="outline" onClick={() => setShowContactDialog(false)}>
                 取消
               </Button>
               <Button onClick={() => setShowContactDialog(false)}>
                 发送
               </Button>
             </div>
           </div>
         </DialogContent>
       </Dialog>
    </div>
  )
}