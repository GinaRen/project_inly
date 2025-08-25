import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import {
  FileText,
  Plus,
  Edit,
  Trash2,
  Download,
  Upload,
  Target,
  Users,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'

interface BriefRequirement {
  id: string
  title: string
  description: string
  type: 'mandatory' | 'optional' | 'preferred'
  category: 'content' | 'format' | 'timeline' | 'budget' | 'audience'
}

interface CampaignBrief {
  id: string
  campaignId: string
  title: string
  overview: string
  objectives: string[]
  targetAudience: {
    demographics: string
    interests: string[]
    behaviors: string[]
    painPoints: string[]
  }
  keyMessages: string[]
  contentRequirements: BriefRequirement[]
  deliverables: {
    type: string
    quantity: number
    specifications: string
    deadline: string
  }[]
  budget: {
    total: string
    breakdown: { item: string; amount: string }[]
  }
  timeline: {
    phase: string
    startDate: string
    endDate: string
    milestones: string[]
  }[]
  brandGuidelines: {
    logo: string
    colors: string[]
    fonts: string[]
    tone: string
    doNots: string[]
  }
  kpis: {
    metric: string
    target: string
    measurement: string
  }[]
  status: 'draft' | 'review' | 'approved' | 'rejected'
  createdAt: string
  updatedAt: string
  createdBy: string
  approvedBy?: string
}

interface BriefManagementProps {
  campaignId: string
  brief?: CampaignBrief
  onSave: (brief: CampaignBrief) => void
  onApprove?: (briefId: string) => void
  onReject?: (briefId: string, reason: string) => void
}

const defaultBrief: Partial<CampaignBrief> = {
  title: '',
  overview: '',
  objectives: [],
  targetAudience: {
    demographics: '',
    interests: [],
    behaviors: [],
    painPoints: []
  },
  keyMessages: [],
  contentRequirements: [],
  deliverables: [],
  budget: {
    total: '',
    breakdown: []
  },
  timeline: [],
  brandGuidelines: {
    logo: '',
    colors: [],
    fonts: [],
    tone: '',
    doNots: []
  },
  kpis: [],
  status: 'draft'
}

const requirementTypes = [
  { value: 'mandatory', label: '必须', color: 'bg-red-100 text-red-800' },
  { value: 'optional', label: '可选', color: 'bg-gray-100 text-gray-800' },
  { value: 'preferred', label: '优先', color: 'bg-yellow-100 text-yellow-800' }
]

const requirementCategories = [
  { value: 'content', label: '内容要求' },
  { value: 'format', label: '格式要求' },
  { value: 'timeline', label: '时间要求' },
  { value: 'budget', label: '预算要求' },
  { value: 'audience', label: '受众要求' }
]

export default function BriefManagement({ campaignId, brief, onSave, onApprove, onReject }: BriefManagementProps) {
  const [currentBrief, setCurrentBrief] = useState<Partial<CampaignBrief>>(brief || defaultBrief)
  const [activeTab, setActiveTab] = useState('overview')
  const [showRequirementDialog, setShowRequirementDialog] = useState(false)
  const [editingRequirement, setEditingRequirement] = useState<BriefRequirement | null>(null)
  const [newRequirement, setNewRequirement] = useState<Partial<BriefRequirement>>({
    title: '',
    description: '',
    type: 'mandatory',
    category: 'content'
  })

  const handleSave = () => {
    const briefToSave: CampaignBrief = {
      id: brief?.id || Date.now().toString(),
      campaignId,
      ...currentBrief,
      updatedAt: new Date().toISOString(),
      createdAt: brief?.createdAt || new Date().toISOString(),
      createdBy: brief?.createdBy || 'current-user'
    } as CampaignBrief
    
    onSave(briefToSave)
  }

  const handleAddRequirement = () => {
    if (!newRequirement.title || !newRequirement.description) return
    
    const requirement: BriefRequirement = {
      id: Date.now().toString(),
      title: newRequirement.title!,
      description: newRequirement.description!,
      type: newRequirement.type!,
      category: newRequirement.category!
    }
    
    setCurrentBrief({
      ...currentBrief,
      contentRequirements: [...(currentBrief.contentRequirements || []), requirement]
    })
    
    setNewRequirement({
      title: '',
      description: '',
      type: 'mandatory',
      category: 'content'
    })
    setShowRequirementDialog(false)
  }

  const handleRemoveRequirement = (requirementId: string) => {
    setCurrentBrief({
      ...currentBrief,
      contentRequirements: currentBrief.contentRequirements?.filter(r => r.id !== requirementId) || []
    })
  }

  const addObjective = () => {
    setCurrentBrief({
      ...currentBrief,
      objectives: [...(currentBrief.objectives || []), '']
    })
  }

  const updateObjective = (index: number, value: string) => {
    const objectives = [...(currentBrief.objectives || [])]
    objectives[index] = value
    setCurrentBrief({ ...currentBrief, objectives })
  }

  const removeObjective = (index: number) => {
    const objectives = currentBrief.objectives?.filter((_, i) => i !== index) || []
    setCurrentBrief({ ...currentBrief, objectives })
  }

  const addKeyMessage = () => {
    setCurrentBrief({
      ...currentBrief,
      keyMessages: [...(currentBrief.keyMessages || []), '']
    })
  }

  const updateKeyMessage = (index: number, value: string) => {
    const keyMessages = [...(currentBrief.keyMessages || [])]
    keyMessages[index] = value
    setCurrentBrief({ ...currentBrief, keyMessages })
  }

  const removeKeyMessage = (index: number) => {
    const keyMessages = currentBrief.keyMessages?.filter((_, i) => i !== index) || []
    setCurrentBrief({ ...currentBrief, keyMessages })
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'draft':
        return <Clock className="h-4 w-4" />
      case 'review':
        return <AlertCircle className="h-4 w-4" />
      case 'approved':
        return <CheckCircle className="h-4 w-4" />
      case 'rejected':
        return <AlertCircle className="h-4 w-4" />
      default:
        return <FileText className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'draft':
        return 'bg-gray-100 text-gray-800'
      case 'review':
        return 'bg-yellow-100 text-yellow-800'
      case 'approved':
        return 'bg-green-100 text-green-800'
      case 'rejected':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Brief 头部 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div>
            <h2 className="text-xl font-semibold">活动Brief</h2>
            <p className="text-sm text-muted-foreground">
              {currentBrief.title || '未命名Brief'}
            </p>
          </div>
          <Badge className={getStatusColor(currentBrief.status || 'draft')}>
            {getStatusIcon(currentBrief.status || 'draft')}
            <span className="ml-1">
              {currentBrief.status === 'draft' && '草稿'}
              {currentBrief.status === 'review' && '审核中'}
              {currentBrief.status === 'approved' && '已批准'}
              {currentBrief.status === 'rejected' && '已拒绝'}
            </span>
          </Badge>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            导出PDF
          </Button>
          <Button onClick={handleSave}>
            保存Brief
          </Button>
        </div>
      </div>

      {/* Brief 内容 */}
      <Card>
        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="overview">概览</TabsTrigger>
              <TabsTrigger value="audience">受众</TabsTrigger>
              <TabsTrigger value="content">内容</TabsTrigger>
              <TabsTrigger value="deliverables">交付物</TabsTrigger>
              <TabsTrigger value="timeline">时间线</TabsTrigger>
              <TabsTrigger value="guidelines">品牌指南</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6 mt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Brief标题</Label>
                  <Input
                    id="title"
                    value={currentBrief.title}
                    onChange={(e) => setCurrentBrief({ ...currentBrief, title: e.target.value })}
                    placeholder="输入Brief标题"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="overview">项目概述</Label>
                  <Textarea
                    id="overview"
                    value={currentBrief.overview}
                    onChange={(e) => setCurrentBrief({ ...currentBrief, overview: e.target.value })}
                    placeholder="描述项目背景、目标和期望结果"
                    rows={4}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>项目目标</Label>
                    <Button variant="outline" size="sm" onClick={addObjective}>
                      <Plus className="h-4 w-4 mr-2" />
                      添加目标
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {currentBrief.objectives?.map((objective, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Input
                          value={objective}
                          onChange={(e) => updateObjective(index, e.target.value)}
                          placeholder={`目标 ${index + 1}`}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeObjective(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>核心信息</Label>
                    <Button variant="outline" size="sm" onClick={addKeyMessage}>
                      <Plus className="h-4 w-4 mr-2" />
                      添加信息
                    </Button>
                  </div>
                  <div className="space-y-2">
                    {currentBrief.keyMessages?.map((message, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Input
                          value={message}
                          onChange={(e) => updateKeyMessage(index, e.target.value)}
                          placeholder={`核心信息 ${index + 1}`}
                        />
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => removeKeyMessage(index)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="audience" className="space-y-6 mt-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="demographics">人口统计</Label>
                  <Textarea
                    id="demographics"
                    value={currentBrief.targetAudience?.demographics}
                    onChange={(e) => setCurrentBrief({
                      ...currentBrief,
                      targetAudience: {
                        ...currentBrief.targetAudience!,
                        demographics: e.target.value
                      }
                    })}
                    placeholder="年龄、性别、地域、收入等"
                    rows={3}
                  />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="content" className="space-y-6 mt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-medium">内容要求</h3>
                  <Dialog open={showRequirementDialog} onOpenChange={setShowRequirementDialog}>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <Plus className="h-4 w-4 mr-2" />
                        添加要求
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>添加内容要求</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="req-title">要求标题</Label>
                          <Input
                            id="req-title"
                            value={newRequirement.title}
                            onChange={(e) => setNewRequirement({ ...newRequirement, title: e.target.value })}
                            placeholder="输入要求标题"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="req-desc">要求描述</Label>
                          <Textarea
                            id="req-desc"
                            value={newRequirement.description}
                            onChange={(e) => setNewRequirement({ ...newRequirement, description: e.target.value })}
                            placeholder="详细描述要求内容"
                            rows={3}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>要求类型</Label>
                            <Select
                              value={newRequirement.type}
                              onValueChange={(value: 'mandatory' | 'optional' | 'preferred') => 
                                setNewRequirement({ ...newRequirement, type: value })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {requirementTypes.map(type => (
                                  <SelectItem key={type.value} value={type.value}>
                                    {type.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label>要求分类</Label>
                            <Select
                              value={newRequirement.category}
                              onValueChange={(value: BriefRequirement['category']) => 
                                setNewRequirement({ ...newRequirement, category: value })
                              }
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {requirementCategories.map(category => (
                                  <SelectItem key={category.value} value={category.value}>
                                    {category.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="flex justify-end gap-2">
                          <Button variant="outline" onClick={() => setShowRequirementDialog(false)}>
                            取消
                          </Button>
                          <Button onClick={handleAddRequirement}>
                            添加要求
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="space-y-3">
                  {currentBrief.contentRequirements?.map((requirement) => {
                    const typeConfig = requirementTypes.find(t => t.value === requirement.type)
                    return (
                      <Card key={requirement.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-medium">{requirement.title}</h4>
                                <Badge className={typeConfig?.color}>
                                  {typeConfig?.label}
                                </Badge>
                                <Badge variant="outline">
                                  {requirementCategories.find(c => c.value === requirement.category)?.label}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {requirement.description}
                              </p>
                            </div>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRemoveRequirement(requirement.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="deliverables" className="space-y-6 mt-6">
              <div className="text-center py-8 text-muted-foreground">
                交付物管理功能开发中...
              </div>
            </TabsContent>

            <TabsContent value="timeline" className="space-y-6 mt-6">
              <div className="text-center py-8 text-muted-foreground">
                时间线管理功能开发中...
              </div>
            </TabsContent>

            <TabsContent value="guidelines" className="space-y-6 mt-6">
              <div className="text-center py-8 text-muted-foreground">
                品牌指南管理功能开发中...
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}