import { useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { useCart } from '../cartContext'
import { useEcomRouter } from '../router'
import { NestedChaosIframe } from '../components/NestedChaosIframe'

export function PaymentPage() {
  const { total, clear } = useCart()
  const { goTo } = useEcomRouter()
  const [card, setCard] = useState('')
  const [status, setStatus] = useState<'idle' | 'success'>('idle')

  const paymentSalt = useMemo(
    () => Math.random().toString(36).slice(2, 8),
    [],
  )

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setStatus('success')
    clear()
  }

  return (
    <section
      className="page payment-page"
      data-page-kind="payment"
      data-payment-frag={paymentSalt}
    >
      <h1>Payment</h1>
      <p>
        Total to pay: <strong>${total.toFixed(2)}</strong>
      </p>

      <div className="payment-layout">
        <form
          onSubmit={onSubmit}
          className="payment-form"
          data-form-frag={`${paymentSalt}-${Date.now() % 11}`}
        >
          <label className="field">
            <span>Card number</span>
            <input
              type="text"
              value={card}
              onChange={(e) => setCard(e.target.value)}
              placeholder="4111 1111 1111 1111"
            />
          </label>
          <button type="submit" className="primary">
            Fake pay
          </button>
          {status === 'success' && (
            <p className="success">
              Payment approved (fake). You can go back to PLP.
            </p>
          )}
        </form>

        <div className="payment-iframe-column">
          <p className="page-hint">
            Right side simulates 3DS / payment provider in nested iframes.
          </p>
          <NestedChaosIframe
            frameId="payment-3ds"
            trackingKey={`3ds-${paymentSalt}`}
            depth={5}
          />
        </div>
      </div>

      <button
        type="button"
        className="secondary"
        onClick={() => goTo('plp')}
      >
        Back to products
      </button>
    </section>
  )
}

