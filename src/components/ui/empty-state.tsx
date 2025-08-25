import { Plus, Search, Users, FileText, Calendar, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  icon?: React.ComponentType<{ className?: string }>
  title: string
  description?: string
  action?: {
    label: string
    onClick: () => void
    variant?: 'default' | 'outline' | 'secondary'
  }
  className?: string
}

export function EmptyState({
  icon: Icon = FileText,
  title,
  description,
  action,
  className
}: EmptyStateProps) {
  return (
    <div className={cn('flex items-center justify-center p-8', className)}>
      <Card className="w-full max-w-md">
        <CardContent className="flex flex-col items-center text-center p-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <Icon className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium mb-2">{title}</h3>
          {description && (
            <p className="text-sm text-muted-foreground mb-4">{description}</p>
          )}
          {action && (
            <Button 
              onClick={action.onClick} 
              variant={action.variant || 'default'}
            >
              {action.label}
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

// 预定义的空状态组件
export function NoProjectsFound({ onCreateProject }: { onCreateProject?: () => void }) {
  return (
    <EmptyState
      icon={FileText}
      title="暂无项目"
      description="您还没有创建任何项目，立即创建第一个项目开始管理您的营销活动。"
      action={onCreateProject ? {
        label: '创建项目',
        onClick: onCreateProject
      } : undefined}
    />
  )
}

export function NoCampaignsFound({ onCreateCampaign }: { onCreateCampaign?: () => void }) {
  return (
    <EmptyState
      icon={TrendingUp}
      title="暂无营销活动"
      description="您还没有创建任何营销活动，立即创建第一个活动开始您的营销之旅。"
      action={onCreateCampaign ? {
        label: '创建活动',
        onClick: onCreateCampaign
      } : undefined}
    />
  )
}

export function NoInfluencersFound({ onAddInfluencer }: { onAddInfluencer?: () => void }) {
  return (
    <EmptyState
      icon={Users}
      title="暂无达人"
      description="您的达人库中还没有任何达人，添加达人开始建立您的合作网络。"
      action={onAddInfluencer ? {
        label: '添加达人',
        onClick: onAddInfluencer
      } : undefined}
    />
  )
}

export function NoSearchResults({ searchTerm, onClearSearch }: { 
  searchTerm: string
  onClearSearch?: () => void 
}) {
  return (
    <EmptyState
      icon={Search}
      title="未找到相关结果"
      description={`没有找到与 "${searchTerm}" 相关的内容，请尝试其他关键词。`}
      action={onClearSearch ? {
        label: '清除搜索',
        onClick: onClearSearch,
        variant: 'outline'
      } : undefined}
    />
  )
}

export function NoEventsFound({ onCreateEvent }: { onCreateEvent?: () => void }) {
  return (
    <EmptyState
      icon={Calendar}
      title="暂无活动安排"
      description="您的日程中还没有任何活动安排，添加活动开始规划您的工作。"
      action={onCreateEvent ? {
        label: '添加活动',
        onClick: onCreateEvent
      } : undefined}
    />
  )
}