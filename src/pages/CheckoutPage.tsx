import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useCart } from '../cartContext'
import { useEcomRouter } from '../router'
import { NestedChaosIframe } from '../components/NestedChaosIframe'

export function CheckoutPage() {
  const { total } = useCart()
  const { goTo } = useEcomRouter()
  const [address, setAddress] = useState('')
  const [postal, setPostal] = useState('')

  const checkoutSalt = useMemo(
    () => Math.random().toString(36).slice(2, 8),
    [],
  )

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (address && postal) {
      goTo('payment')
    }
  }

  return (
    <section
      className="page checkout-page"
      data-page-kind="checkout"
      data-checkout-frag={checkoutSalt}
    >
      <h1>Checkout</h1>
      <p className="page-hint">
        Fill fake shipping details, then continue to payment.
      </p>
      <p>
        Order total: <strong>${total.toFixed(2)}</strong>
      </p>

      <form
        onSubmit={onSubmit}
        className="checkout-form"
        data-form-salt={`${checkoutSalt}-${Date.now() % 10}`}
      >
        <label className="field">
          <span>Address</span>
          <textarea
            name={`addr-${checkoutSalt}`}
            rows={3}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Postal code</span>
          <input
            type="text"
            value={postal}
            onChange={(e) => setPostal(e.target.value)}
          />
        </label>
        <button type="submit" className="primary">
          Continue to payment
        </button>
      </form>
      <div style={{ marginTop: '1.25rem' }}>
        <h2 style={{ fontSize: '0.9rem' }}>Special checkout offer</h2>
        <NestedChaosIframe
          frameId="checkout-offer"
          trackingKey={`checkout-${checkoutSalt}`}
          depth={5}
        />
      </div>
    </section>
  )
}

