import './App.css'
import { CartProvider } from './cartContext'
import { LayoutShell } from './components/LayoutShell'
import { LoginPage } from './pages/LoginPage'
import { ProductListPage } from './pages/ProductListPage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { CartPage } from './pages/CartPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { PaymentPage } from './pages/PaymentPage'
import { EcomRouterProvider, useEcomRouter } from './router'

function ActiveRoute() {
  const { state } = useEcomRouter()

  if (state.route === 'login') return <LoginPage />
  if (state.route === 'plp') return <ProductListPage />
  if (state.route === 'pdp') return <ProductDetailPage />
  if (state.route === 'cart') return <CartPage />
  if (state.route === 'checkout') return <CheckoutPage />
  if (state.route === 'payment') return <PaymentPage />

  return <LoginPage />
}

function AppInner() {
  return (
    <LayoutShell>
      <ActiveRoute />
    </LayoutShell>
  )
}

function App() {
  return (
    <EcomRouterProvider>
      <CartProvider>
        <AppInner />
      </CartProvider>
    </EcomRouterProvider>
  )
}

export default App
