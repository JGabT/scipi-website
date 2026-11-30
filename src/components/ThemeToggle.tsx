import { Button } from '@heroui/react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../lib/useTheme'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme()
  const isDark = theme === 'dark'

  return (
    <Button
      isIconOnly
      variant="ghost"
      size="sm"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      onPress={toggle}
      className={
        'size-9 rounded-full border border-border bg-surface/60 text-foreground ' +
        (className ?? '')
      }
    >
      {isDark ? (
        <Sun className="size-[15px]" strokeWidth={1.8} />
      ) : (
        <Moon className="size-[15px]" strokeWidth={1.8} />
      )}
    </Button>
  )
}
