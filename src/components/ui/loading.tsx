import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoadingProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
  text?: string
}

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-8 w-8'
}

export function Loading({ size = 'md', className, text }: LoadingProps) {
  return (
    <div className={cn('flex items-center justify-center gap-2', className)}>
      <Loader2 className={cn('animate-spin', sizeClasses[size])} />
      {text && <span className="text-sm text-muted-foreground">{text}</span>}
    </div>
  )
}

export function LoadingSpinner({ size = 'md', className }: Omit<LoadingProps, 'text'>) {
  return (
    <Loader2 className={cn('animate-spin', sizeClasses[size], className)} />
  )
}

export function LoadingOverlay({ text = '加载中...' }: { text?: string }) {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center">
      <div className="bg-card p-6 rounded-lg shadow-lg border">
        <Loading size="lg" text={text} />
      </div>
    </div>
  )
}

export function LoadingCard({ text = '加载中...', className }: { text?: string; className?: string }) {
  return (
    <div className={cn('flex items-center justify-center p-8 border rounded-lg bg-card', className)}>
      <Loading text={text} />
    </div>
  )
}