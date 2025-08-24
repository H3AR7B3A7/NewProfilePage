'use client'

import { useTheme } from "@/app/providers/ThemeProvider"

export function ThemeSelector() {
  const { themes, theme, setTheme } = useTheme()

  return (
    <div className="fixed bottom-4 right-4 flex gap-2">
      {themes.map((t) => (
        <button
          key={t}
          onClick={() => setTheme(t)}
          className={`px-3 py-1 rounded border ${
            theme === t ? 'bg-primary text-white' : ''
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  )
}
