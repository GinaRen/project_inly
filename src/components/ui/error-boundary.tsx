import { AlertTriangle, RefreshCw, Home } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { cn } from '@/lib/utils'

interface ErrorDisplayProps {
  title?: string
  message?: string
  onRetry?: () => void
  onGoHome?: () => void
  className?: string
  showRetry?: boolean
  showGoHome?: boolean
}

export function ErrorDisplay({
  title = '出现错误',
  message = '抱歉，发生了一个错误。请稍后重试。',
  onRetry,
  onGoHome,
  className,
  showRetry = true,
  showGoHome = false
}: ErrorDisplayProps) {
  return (
    <div className={cn('flex items-center justify-center p-8', className)}>
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
            <AlertTriangle className="h-6 w-6 text-red-600" />
          </div>
          <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-center text-sm text-muted-foreground">{message}</p>
          <div className="flex gap-2 justify-center">
            {showRetry && onRetry && (
              <Button onClick={onRetry} variant="default">
                <RefreshCw className="mr-2 h-4 w-4" />
                重试
              </Button>
            )}
            {showGoHome && onGoHome && (
              <Button onClick={onGoHome} variant="outline">
                <Home className="mr-2 h-4 w-4" />
                返回首页
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function ErrorAlert({
  title = '错误',
  message,
  onRetry,
  className
}: {
  title?: string
  message: string
  onRetry?: () => void
  className?: string
}) {
  return (
    <Alert variant="destructive" className={className}>
      <AlertTriangle className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-sm">{message}</div>
        </div>
        {onRetry && (
          <Button size="sm" variant="outline" onClick={onRetry}>
            <RefreshCw className="mr-1 h-3 w-3" />
            重试
          </Button>
        )}
      </AlertDescription>
    </Alert>
  )
}

export function NetworkError({ onRetry }: { onRetry?: () => void }) {
  return (
    <ErrorDisplay
      title="网络连接错误"
      message="无法连接到服务器，请检查您的网络连接后重试。"
      onRetry={onRetry}
      showRetry={!!onRetry}
    />
  )
}

export function NotFoundError({ onGoHome }: { onGoHome?: () => void }) {
  return (
    <ErrorDisplay
      title="页面未找到"
      message="抱歉，您访问的页面不存在或已被移除。"
      onGoHome={onGoHome}
      showRetry={false}
      showGoHome={!!onGoHome}
    />
  )
}

export function PermissionError({ onGoHome }: { onGoHome?: () => void }) {
  return (
    <ErrorDisplay
      title="权限不足"
      message="您没有权限访问此页面或执行此操作。"
      onGoHome={onGoHome}
      showRetry={false}
      showGoHome={!!onGoHome}
    />
  )
}