import { createContext, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import rawCatalog from './data/catalog.json'
import type { Category, Product, Session } from './types'

type Catalog = {
  sessions: Session[]
}

type RouteId = 'login' | 'plp' | 'pdp' | 'cart' | 'checkout' | 'payment'

type RouterState = {
  route: RouteId
  selectedProduct?: Product
}

type RouterContextValue = {
  state: RouterState
  goTo: (route: RouteId, options?: { product?: Product }) => void
  session: Session
  categories: Category[]
  isAuthed: boolean
  completeLogin: () => void
  logout: () => void
}

const RouterContext = createContext<RouterContextValue | null>(null)

function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)]
}

export function useEcomRouter() {
  const ctx = useContext(RouterContext)
  if (!ctx) throw new Error('useEcomRouter must be used inside EcomRouterProvider')
  return ctx
}

export function EcomRouterProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<RouterState>({ route: 'login' })
   const [isAuthed, setIsAuthed] = useState(false)

  const { session, categories } = useMemo(() => {
    const parsed = rawCatalog as Catalog
    const chosenSession = pickRandom(parsed.sessions)
    const shuffledCategories = [...chosenSession.categories].sort(
      () => 0.5 - Math.random(),
    )
    return {
      session: chosenSession,
      categories: shuffledCategories,
    }
  }, [])

  const goTo = (route: RouteId, options?: { product?: Product }) => {
    // prevent navigation to protected routes when not logged in
    if (!isAuthed && route !== 'login') {
      setState((prev) => ({
        ...prev,
        route: 'login',
        selectedProduct: undefined,
      }))
      return
    }

    setState((prev) => ({
      ...prev,
      route,
      selectedProduct: options?.product ?? prev.selectedProduct,
    }))
  }

  const completeLogin = () => {
    setIsAuthed(true)
    setState((prev) => ({
      ...prev,
      route: 'plp',
    }))
  }

  const logout = () => {
    setIsAuthed(false)
    setState({ route: 'login' })
  }

  const value: RouterContextValue = {
    state,
    goTo,
    session,
    categories,
    isAuthed,
    completeLogin,
    logout,
  }

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

