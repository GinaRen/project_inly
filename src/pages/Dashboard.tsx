import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useAuth } from "@/contexts/AuthContext"
import { useNavigate } from "react-router-dom"
import { Users, UserCheck, TrendingUp, Activity, Calendar, Target, DollarSign, Eye } from "lucide-react"
import { useEffect, useState } from "react"
import { Loading, LoadingCard } from "@/components/ui/loading"

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(true)
  const [stats, setStats] = useState<any[]>([])
  const [recentProjects, setRecentProjects] = useState<any[]>([])
  const [topInfluencers, setTopInfluencers] = useState<any[]>([])

  // 模拟数据加载
  useEffect(() => {
    const loadDashboardData = async () => {
      setIsLoading(true)
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // 设置统计数据
      setStats([
        {
          title: "总达人数量",
          value: "2,847",
          change: "+12%",
          icon: Users,
          color: "text-blue-600",
          description: "平台注册达人总数"
        },
        {
          title: "活跃项目",
          value: "23",
          change: "+5%",
          icon: Activity,
          color: "text-green-600",
          description: "正在进行的项目"
        },
        {
          title: "合作达人",
          value: "156",
          change: "+8%",
          icon: UserCheck,
          color: "text-purple-600",
          description: "本月合作达人数"
        },
        {
          title: "本月ROI",
          value: "3.2x",
          change: "+15%",
          icon: TrendingUp,
          color: "text-orange-600",
          description: "投资回报率"
        }
      ])
      
      // 设置最近项目数据
      setRecentProjects([
        {
          id: "1",
          name: "春季美妆推广",
          client: "美丽集团",
          status: "进行中",
          progress: 75,
          budget: "50万",
          startDate: "2024-03-01"
        },
        {
          id: "2",
          name: "夏日服装营销",
          client: "时尚品牌",
          status: "筹备中",
          progress: 25,
          budget: "80万",
          startDate: "2024-04-15"
        },
        {
          id: "3",
          name: "健康食品推广",
          client: "健康生活",
          status: "已完成",
          progress: 100,
          budget: "30万",
          startDate: "2024-02-01"
        }
      ])
      
      // 设置热门达人数据
      setTopInfluencers([
        {
          id: "1",
          name: "小美生活",
          avatar: "",
          followers: "125万",
          category: "美妆",
          engagement: "8.5%",
          projects: 12
        },
        {
          id: "2",
          name: "时尚达人",
          avatar: "",
          followers: "89万",
          category: "时尚",
          engagement: "7.2%",
          projects: 8
        },
        {
          id: "3",
          name: "健康专家",
          avatar: "",
          followers: "156万",
          category: "健康",
          engagement: "9.1%",
          projects: 15
        }
      ])
      
      setIsLoading(false)
    }
    
    loadDashboardData()
  }, [])



  const getStatusColor = (status: string) => {
    switch (status) {
      case "进行中":
        return "bg-green-100 text-green-800"
      case "筹备中":
        return "bg-yellow-100 text-yellow-800"
      case "已完成":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">仪表盘</h1>
          <p className="text-muted-foreground">
            欢迎回来，{user?.name || "用户"}！今天是 {new Date().toLocaleDateString('zh-CN', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              weekday: 'long'
            })}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/influencers')}>
            <Users className="w-4 h-4 mr-2" />
            达人库
          </Button>
          <Button onClick={() => navigate('/projects')}>
            <Target className="w-4 h-4 mr-2" />
            创建项目
          </Button>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <LoadingCard key={index} />
          ))
        ) : (
          stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {stat.description}
                  </p>
                  <div className="flex items-center">
                    <Badge variant="secondary" className="text-green-600">
                      {stat.change}
                    </Badge>
                    <span className="text-xs text-muted-foreground ml-1">较上月</span>
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>

      {/* 主要内容区域 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* 最近项目 */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                最近项目
              </CardTitle>
              <CardDescription>查看最新的营销项目进展</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <LoadingCard key={index} />
                  ))}
                </div>
              ) : (
                <>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>项目名称</TableHead>
                        <TableHead>客户</TableHead>
                        <TableHead>状态</TableHead>
                        <TableHead>进度</TableHead>
                        <TableHead>预算</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentProjects.map((project) => (
                        <TableRow key={project.id}>
                          <TableCell className="font-medium">{project.name}</TableCell>
                          <TableCell>{project.client}</TableCell>
                          <TableCell>
                            <Badge className={getStatusColor(project.status)}>
                              {project.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={project.progress} className="w-16" />
                              <span className="text-sm text-muted-foreground">
                                {project.progress}%
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>{project.budget}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                  <div className="mt-4">
                    <Button variant="outline" onClick={() => navigate('/projects')} className="w-full">
                      查看所有项目
                    </Button>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* 热门达人 */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                热门达人
              </CardTitle>
              <CardDescription>表现优秀的合作达人</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, index) => (
                  <LoadingCard key={index} />
                ))
              ) : (
                <>
                  {topInfluencers.map((influencer) => (
                    <div key={influencer.id} className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src={influencer.avatar} />
                        <AvatarFallback>{influencer.name[0]}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{influencer.name}</p>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{influencer.followers} 粉丝</span>
                          <span>•</span>
                          <span>{influencer.engagement} 互动率</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">{influencer.category}</Badge>
                        <p className="text-xs text-muted-foreground mt-1">
                          {influencer.projects} 个项目
                        </p>
                      </div>
                    </div>
                  ))}
                  <Button variant="outline" onClick={() => navigate('/influencers')} className="w-full mt-4">
                    查看达人库
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* 快速操作 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/influencers')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="w-5 h-5 text-blue-600" />
              达人资源库
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">管理和搜索达人资源</p>
            <div className="flex items-center gap-2 mt-2">
              <Eye className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">2,847 个达人</span>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/projects')}>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="w-5 h-5 text-green-600" />
              项目管理
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">创建和管理营销项目</p>
            <div className="flex items-center gap-2 mt-2">
              <Activity className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">23 个活跃项目</span>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <DollarSign className="w-5 h-5 text-orange-600" />
              财务管理
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">预算和费用管理</p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">3.2x ROI</span>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Calendar className="w-5 h-5 text-purple-600" />
              日程管理
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">查看项目时间线</p>
            <div className="flex items-center gap-2 mt-2">
              <Activity className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">5 个待办事项</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}