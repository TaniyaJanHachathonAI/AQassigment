import { useMemo } from 'react'
import { useCart } from '../cartContext'
import { useEcomRouter } from '../router'
import { NestedChaosIframe } from '../components/NestedChaosIframe'

export function CartPage() {
  const { lines, total, clear } = useCart()
  const { goTo } = useEcomRouter()

  const cartSalt = useMemo(
    () => Math.random().toString(36).slice(2, 8),
    [],
  )

  return (
    <section
      className="page cart-page"
      data-page-kind="cart"
      data-cart-frag={cartSalt}
    >
      <h1>Your Cart</h1>
      {lines.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Qty</th>
                <th>Unit price</th>
                <th>Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((l, idx) => (
                <tr
                  key={l.id}
                  data-row-frag={`${idx}-${cartSalt}`}
                >
                  <td>{l.name}</td>
                  <td>{l.quantity}</td>
                  <td>${l.unitPrice.toFixed(2)}</td>
                  <td>${(l.quantity * l.unitPrice).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="cart-summary">
            <div className="cart-total">
              Total: <strong>${total.toFixed(2)}</strong>
            </div>
            <div className="cart-actions">
              <button type="button" onClick={() => goTo('plp')}>
                Continue shopping
              </button>
              <button
                type="button"
                className="secondary"
                onClick={() => clear()}
              >
                Clear cart
              </button>
              <button
                type="button"
                className="primary"
                data-checkout-frag={cartSalt}
                onClick={() => goTo('checkout')}
              >
                Checkout
              </button>
            </div>
          </div>
          <div style={{ marginTop: '1rem' }}>
            <h2 style={{ fontSize: '0.9rem' }}>You might also like</h2>
            <NestedChaosIframe
              frameId="cart-suggestion"
              trackingKey={`cart-${cartSalt}`}
              depth={4}
            />
          </div>
        </>
      )}
    </section>
  )
}

