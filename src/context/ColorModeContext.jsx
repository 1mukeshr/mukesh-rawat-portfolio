import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const ColorModeContext = createContext({
  mode: 'dark',
  toggleColorMode: () => {},
})

export function useColorMode() {
  return useContext(ColorModeContext)
}

export function ColorModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    const stored = localStorage.getItem('mr-theme-navy')
    return stored === 'dark' || stored === 'light' ? stored : 'dark'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode)
    localStorage.setItem('mr-theme-navy', mode)
  }, [mode])

  const value = useMemo(
    () => ({
      mode,
      toggleColorMode: () => setMode((prev) => (prev === 'dark' ? 'light' : 'dark')),
    }),
    [mode],
  )

  return <ColorModeContext.Provider value={value}>{children}</ColorModeContext.Provider>
}
