import { useMemo } from 'react'
import type { ReactNode } from 'react'
import { useEcomRouter } from '../router'

export function LayoutShell({ children }: { children: ReactNode }) {
  const { session, goTo } = useEcomRouter()

  const headerSalt = useMemo(
    () => Math.random().toString(16).slice(2, 7),
    [],
  )

  return (
    <div className="app-shell">
      <header
        className="app-shell-header"
        data-qa-header-salt={headerSalt}
        data-tenant={session.tenantId}
      >
        <div
          className="app-logo-zone"
          data-random-logo-id={`logo-${headerSalt}-${Date.now() % 7}`}
        >
          <span className="app-logo-main">QA Chaos Commerce</span>
          <span className="app-logo-sub">tenant={session.sessionAlias}</span>
        </div>
        <nav className="app-nav">
          <button
            type="button"
            className="nav-link"
            data-nav-fragment={`login-${headerSalt}`}
            onClick={() => goTo('login')}
          >
            Login
          </button>
          <button
            type="button"
            className="nav-link"
            data-nav-fragment={`plp-${headerSalt}`}
            onClick={() => goTo('plp')}
          >
            Products
          </button>
          <button
            type="button"
            className="nav-link"
            data-nav-fragment={`cart-${headerSalt}`}
            onClick={() => goTo('cart')}
          >
            Cart
          </button>
        </nav>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">
        <small>Dynamic DOM chaos for QA automation experiments.</small>
      </footer>
    </div>
  )
}

