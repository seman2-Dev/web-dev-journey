"use client"

import * as React from "react"

function ThemeProvider({
  children,
}: React.PropsWithChildren) {
  const [theme, setTheme] = React.useState<Theme>(getInitialTheme)
  const [resolvedTheme, setResolvedTheme] = React.useState<ResolvedTheme>(() =>
    typeof window === "undefined" ? "light" : resolveTheme(theme),
  )

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
    const applyTheme = (nextResolvedTheme: "light" | "dark") => {
      document.documentElement.classList.toggle("dark", nextResolvedTheme === "dark")
      document.documentElement.style.colorScheme = nextResolvedTheme
      setResolvedTheme(nextResolvedTheme)
    }

    applyTheme(theme === "system" ? getSystemTheme() : theme)

    if (theme !== "system") {
      return
    }

    const onSystemThemeChange = (event: MediaQueryListEvent) => {
      applyTheme(event.matches ? "dark" : "light")
    }

    mediaQuery.addEventListener("change", onSystemThemeChange)
    return () => mediaQuery.removeEventListener("change", onSystemThemeChange)
  }, [theme])

  const updateTheme = React.useCallback((nextTheme: Theme) => {
    window.localStorage.setItem("theme", nextTheme)
    setTheme(nextTheme)
  }, [])

  return (
    <ThemeContext.Provider value={{ resolvedTheme, setTheme: updateTheme }}>
      <ThemeHotkey />
      {children}
    </ThemeContext.Provider>
  )
}

type Theme = "light" | "dark" | "system"
type ResolvedTheme = Exclude<Theme, "system">

function getSystemTheme(): ResolvedTheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function getInitialTheme(): Theme {
  if (typeof window === "undefined") {
    return "system"
  }

  const storedTheme = window.localStorage.getItem("theme")
  return storedTheme === "light" || storedTheme === "dark" ? storedTheme : "system"
}

function resolveTheme(theme: Theme): ResolvedTheme {
  return theme === "system" ? getSystemTheme() : theme
}

const ThemeContext = React.createContext<{
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
}>({
  resolvedTheme: "light",
  setTheme: () => undefined,
})

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) {
    return false
  }

  return (
    target.isContentEditable ||
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT"
  )
}

function ThemeHotkey() {
  const { resolvedTheme, setTheme } = React.useContext(ThemeContext)

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.repeat) {
        return
      }

      if (event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      if (event.key.toLowerCase() !== "d") {
        return
      }

      if (isTypingTarget(event.target)) {
        return
      }

      setTheme(resolvedTheme === "dark" ? "light" : "dark")
    }

    window.addEventListener("keydown", onKeyDown)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
    }
  }, [resolvedTheme, setTheme])

  return null
}

export { ThemeProvider }
