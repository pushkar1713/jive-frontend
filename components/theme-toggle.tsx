"use client"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const isDark = resolvedTheme === "dark"
  const toggle = () => setTheme(isDark ? "light" : "dark")

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      aria-pressed={isDark}
      className="rounded-sm border border-border px-3 py-1.5 text-sm font-medium text-foreground bg-transparent hover:bg-primary hover:text-primary-foreground transition-colors"
    >
      {isDark ? "Light" : "Dark"}
    </button>
  )
}

export { ThemeToggle }
