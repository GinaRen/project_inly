import React, { useState, useEffect } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Plus,
  Search,
  Edit,
  Trash2,
  MoreHorizontal,
  Tag,
  Filter,
  X
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

// 标签接口
interface Tag {
  id: string
  name: string
  category: string
  color: string
  description?: string
  createdAt: string
  createdBy?: string
  usageCount: number
}

// 标签类别
const tagCategories = [
  { value: 'platform', label: '平台' },
  { value: 'content', label: '内容类型' },
  { value: 'industry', label: '行业' },
  { value: 'style', label: '风格' },
  { value: 'audience', label: '受众' },
  { value: 'location', label: '地区' },
  { value: 'collaboration', label: '合作类型' },
  { value: 'other', label: '其他' }
]

// 预设颜色
const tagColors = [
  { value: 'blue', label: '蓝色', class: 'bg-blue-100 text-blue-800' },
  { value: 'green', label: '绿色', class: 'bg-green-100 text-green-800' },
  { value: 'yellow', label: '黄色', class: 'bg-yellow-100 text-yellow-800' },
  { value: 'red', label: '红色', class: 'bg-red-100 text-red-800' },
  { value: 'purple', label: '紫色', class: 'bg-purple-100 text-purple-800' },
  { value: 'pink', label: '粉色', class: 'bg-pink-100 text-pink-800' },
  { value: 'indigo', label: '靛蓝', class: 'bg-indigo-100 text-indigo-800' },
  { value: 'gray', label: '灰色', class: 'bg-gray-100 text-gray-800' }
]

// 模拟标签数据
const mockTags: Tag[] = [
  {
    id: '1',
    name: '时尚',
    category: 'content',
    color: 'pink',
    description: '时尚相关内容',
    usageCount: 45,
    createdAt: '2024-01-15',
    createdBy: 'admin'
  },
  {
    id: '2',
    name: '美妆',
    category: 'content',
    color: 'purple',
    description: '美妆护肤相关',
    usageCount: 38,
    createdAt: '2024-01-10',
    createdBy: 'admin'
  },
  {
    id: '3',
    name: '生活方式',
    category: 'style',
    color: 'green',
    description: '生活方式类内容',
    usageCount: 52,
    createdAt: '2024-01-08',
    createdBy: 'admin'
  },
  {
    id: '4',
    name: 'Instagram',
    category: 'platform',
    color: 'blue',
    description: 'Instagram平台',
    usageCount: 120,
    createdAt: '2024-01-01',
    createdBy: 'system'
  },
  {
    id: '5',
    name: '小红书',
    category: 'platform',
    color: 'red',
    description: '小红书平台',
    usageCount: 89,
    createdAt: '2024-01-01',
    createdBy: 'system'
  },
  {
    id: '6',
    name: '旅行',
    category: 'content',
    color: 'yellow',
    description: '旅行相关内容',
    usageCount: 23,
    createdAt: '2024-01-12',
    createdBy: 'admin'
  },
  {
    id: '7',
    name: '摄影',
    category: 'style',
    color: 'indigo',
    description: '摄影风格',
    usageCount: 31,
    createdAt: '2024-01-14',
    createdBy: 'admin'
  },
  {
    id: '8',
    name: '年轻女性',
    category: 'audience',
    color: 'pink',
    description: '18-35岁女性受众',
    usageCount: 67,
    createdAt: '2024-01-05',
    createdBy: 'admin'
  }
]



interface TagManagerProps {
  trigger?: React.ReactNode
  mode?: 'manage' | 'select'
  onTagSelect?: (tag: Tag) => void
  selectedTags?: string[]
}

const TagManager: React.FC<TagManagerProps> = ({ 
  trigger, 
  mode = 'manage', 
  onTagSelect,
  selectedTags = []
}) => {
  const { usePermission } = useAuth()
  const [tags, setTags] = useState<Tag[]>(mockTags)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [showEditDialog, setShowEditDialog] = useState(false)
  const [editingTag, setEditingTag] = useState<Tag | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  const canManageTags = usePermission('标签管理')

  // 新标签表单状态
  const [newTag, setNewTag] = useState({
    name: '',
    category: '',
    color: 'blue',
    description: ''
  })

  // 筛选标签
  const filteredTags = tags.filter(tag => {
    const matchesSearch = tag.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tag.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === 'all' || tag.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  // 获取标签颜色类名
  const getTagColorClass = (color: string) => {
    return tagColors.find(c => c.value === color)?.class || 'bg-gray-100 text-gray-800'
  }

  // 获取类别标签
  const getCategoryLabel = (category: string) => {
    return tagCategories.find(c => c.value === category)?.label || category
  }

  // 添加标签
  const handleAddTag = () => {
    if (!newTag.name.trim() || !newTag.category) return

    const tag: Tag = {
      id: Date.now().toString(),
      name: newTag.name.trim(),
      category: newTag.category,
      color: newTag.color,
      description: newTag.description.trim(),
      usageCount: 0,
      createdAt: new Date().toISOString().split('T')[0],
      createdBy: 'current_user'
    }

    setTags([...tags, tag])
    setNewTag({ name: '', category: '', color: 'blue', description: '' })
    setShowAddDialog(false)
  }

  // 编辑标签
  const handleEditTag = (tag: Tag) => {
    setEditingTag(tag)
    setNewTag({
      name: tag.name,
      category: tag.category,
      color: tag.color,
      description: tag.description
    })
    setShowEditDialog(true)
  }

  // 保存编辑
  const handleSaveEdit = () => {
    if (!editingTag || !newTag.name.trim() || !newTag.category) return

    setTags(tags.map(tag => 
      tag.id === editingTag.id 
        ? { ...tag, ...newTag, name: newTag.name.trim(), description: newTag.description.trim() }
        : tag
    ))
    setEditingTag(null)
    setNewTag({ name: '', category: '', color: 'blue', description: '' })
    setShowEditDialog(false)
  }

  // 删除标签
  const handleDeleteTag = (tagId: string) => {
    setTags(tags.filter(tag => tag.id !== tagId))
  }

  // 选择标签（选择模式）
  const handleSelectTag = (tag: Tag) => {
    if (mode === 'select' && onTagSelect) {
      onTagSelect(tag)
    }
  }

  const defaultTrigger = (
    <Button variant="outline">
      <Tag className="h-4 w-4 mr-2" />
      标签管理
    </Button>
  )

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        {trigger || defaultTrigger}
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>
            {mode === 'select' ? '选择标签' : '标签管理'}
          </DialogTitle>
          <DialogDescription>
            {mode === 'select' 
              ? '从现有标签中选择或创建新标签'
              : '管理系统中的所有标签，包括创建、编辑和删除标签'
            }
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* 搜索和筛选 */}
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="搜索标签..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-40">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">所有类别</SelectItem>
                {tagCategories.map(category => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {canManageTags && mode === 'manage' && (
              <Button onClick={() => setShowAddDialog(true)}>
                <Plus className="h-4 w-4 mr-2" />
                添加标签
              </Button>
            )}
          </div>

          {/* 标签列表 */}
          <div className="border rounded-lg overflow-hidden">
            <div className="max-h-96 overflow-y-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>标签名称</TableHead>
                    <TableHead>类别</TableHead>
                    <TableHead>使用次数</TableHead>
                    <TableHead>创建时间</TableHead>
                    <TableHead>创建者</TableHead>
                    {canManageTags && <TableHead className="w-20">操作</TableHead>}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTags.map(tag => (
                    <TableRow 
                      key={tag.id} 
                      className={mode === 'select' ? 'cursor-pointer hover:bg-muted/50' : ''}
                      onClick={() => handleSelectTag(tag)}
                    >
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Badge className={getTagColorClass(tag.color)}>
                            {tag.name}
                          </Badge>
                          {selectedTags.includes(tag.id) && (
                            <Badge variant="outline" className="text-xs">
                              已选
                            </Badge>
                          )}
                        </div>
                        {tag.description && (
                          <div className="text-xs text-muted-foreground mt-1">
                            {tag.description}
                          </div>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">
                          {getCategoryLabel(tag.category)}
                        </Badge>
                      </TableCell>
                      <TableCell>{tag.usageCount}</TableCell>
                      <TableCell>{tag.createdAt}</TableCell>
                      <TableCell>{tag.createdBy}</TableCell>
                      {mode === 'select' ? (
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => onTagSelect?.(tag)}
                          >
                            选择
                          </Button>
                        </TableCell>
                      ) : canManageTags ? (
                        <TableCell>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="sm">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => handleEditTag(tag)}>
                                <Edit className="h-4 w-4 mr-2" />
                                编辑
                              </DropdownMenuItem>
                              <DropdownMenuItem 
                                onClick={() => handleDeleteTag(tag.id)}
                                className="text-destructive"
                              >
                                <Trash2 className="h-4 w-4 mr-2" />
                                删除
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      ) : null}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {filteredTags.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              没有找到匹配的标签
            </div>
          )}
        </div>
      </DialogContent>

      {/* 添加标签对话框 */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>添加新标签</DialogTitle>
            <DialogDescription>
              创建一个新的标签用于分类和管理达人
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="tag-name">标签名称</Label>
              <Input
                id="tag-name"
                value={newTag.name}
                onChange={(e) => setNewTag({ ...newTag, name: e.target.value })}
                placeholder="输入标签名称"
              />
            </div>
            <div>
              <Label htmlFor="tag-category">类别</Label>
              <Select value={newTag.category} onValueChange={(value) => setNewTag({ ...newTag, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="选择类别" />
                </SelectTrigger>
                <SelectContent>
                  {tagCategories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="tag-color">颜色</Label>
              <Select value={newTag.color} onValueChange={(value) => setNewTag({ ...newTag, color: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tagColors.map(color => (
                    <SelectItem key={color.value} value={color.value}>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${color.class.split(' ')[0]}`} />
                        {color.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="tag-description">描述（可选）</Label>
              <Textarea
                id="tag-description"
                value={newTag.description}
                onChange={(e) => setNewTag({ ...newTag, description: e.target.value })}
                placeholder="输入标签描述"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowAddDialog(false)}>
                取消
              </Button>
              <Button onClick={handleAddTag}>
                添加
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 编辑标签对话框 */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>编辑标签</DialogTitle>
            <DialogDescription>
              修改标签的信息
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="edit-tag-name">标签名称</Label>
              <Input
                id="edit-tag-name"
                value={newTag.name}
                onChange={(e) => setNewTag({ ...newTag, name: e.target.value })}
                placeholder="输入标签名称"
              />
            </div>
            <div>
              <Label htmlFor="edit-tag-category">类别</Label>
              <Select value={newTag.category} onValueChange={(value) => setNewTag({ ...newTag, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="选择类别" />
                </SelectTrigger>
                <SelectContent>
                  {tagCategories.map(category => (
                    <SelectItem key={category.value} value={category.value}>
                      {category.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="edit-tag-color">颜色</Label>
              <Select value={newTag.color} onValueChange={(value) => setNewTag({ ...newTag, color: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {tagColors.map(color => (
                    <SelectItem key={color.value} value={color.value}>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${color.class.split(' ')[0]}`} />
                        {color.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="edit-tag-description">描述（可选）</Label>
              <Textarea
                id="edit-tag-description"
                value={newTag.description}
                onChange={(e) => setNewTag({ ...newTag, description: e.target.value })}
                placeholder="输入标签描述"
                rows={3}
              />
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                取消
              </Button>
              <Button onClick={handleSaveEdit}>
                保存
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </Dialog>
  )
}

export default TagManager