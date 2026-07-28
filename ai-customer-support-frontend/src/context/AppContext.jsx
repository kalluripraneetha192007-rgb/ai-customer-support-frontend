import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AppContext = createContext(null)

function getInitialAuthState() {
  if (typeof window === 'undefined') {
    return false
  }

  return window.localStorage.getItem('support-ai-auth') === 'true'
}

export function AppProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(getInitialAuthState)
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

export function useAppContext() {
  const context = useContext(AppContext)

  if (!context) {
    throw new Error('useAppContext must be used inside AppProvider')
  }

  return context
}
