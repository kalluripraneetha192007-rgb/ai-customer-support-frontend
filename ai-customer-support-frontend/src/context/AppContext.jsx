import { useEffect, useMemo, useState } from 'react'
import { AppContext } from './AppContextValue.jsx'

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return window.localStorage.getItem('support-ai-auth') === 'true'
  })
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  useEffect(() => {
    window.localStorage.setItem('support-ai-auth', String(isAuthenticated))
  }, [isAuthenticated])

  const login = () => setIsAuthenticated(true)
  const logout = () => setIsAuthenticated(false)

  const value = useMemo(
    () => ({
      isAuthenticated,
      login,
      logout,
      isSidebarOpen,
      setIsSidebarOpen,
    }),
    [isAuthenticated, isSidebarOpen],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
