import { useMemo } from 'react'
import { useCart } from '../cartContext'
import { useEcomRouter } from '../router'
import { NestedChaosIframe } from '../components/NestedChaosIframe'

export function ProductDetailPage() {
  const { state, goTo } = useEcomRouter()
  const { addLine } = useCart()
  const product = state.selectedProduct

  const pdpSalt = useMemo(
    () => Math.random().toString(36).slice(2, 9),
    [],
  )

  if (!product) {
    return (
      <section className="page pdp-page" data-page-kind="pdp">
        <p>No product selected. Go back to PLP.</p>
        <button type="button" onClick={() => goTo('plp')}>
          Back to products
        </button>
      </section>
    )
  }

  const galleryFrames = product.media.iframes

  return (
    <section
      className="page pdp-page"
      data-page-kind="pdp"
      data-pdp-frag={pdpSalt}
    >
      <div className="pdp-layout">
        <div className="pdp-media">
          <img
            src={product.media.primary}
            alt={product.name}
            className="pdp-image"
          />
          {galleryFrames.map((f) => (
            <NestedChaosIframe
              key={`${f.frameId}-${pdpSalt}`}
              frameId={f.frameId}
              trackingKey={f.trackingKey}
              depth={f.depth}
            />
          ))}
        </div>
        <div className="pdp-info">
          <h1>{product.name}</h1>
          <p className="pdp-price">${product.price.toFixed(2)}</p>

          <div className="pdp-attrs">
            <div>
              <strong>Colors:</strong>{' '}
              {product.colors.join(', ')}
            </div>
            <div>
              <strong>Sizes:</strong>{' '}
              {product.sizes.join(' / ')}
            </div>
          </div>

          <button
            type="button"
            className="primary"
            data-add-cart-frag={`${product.productId}-${pdpSalt}`}
            onClick={() => {
              addLine({
                productId: product.productId,
                name: product.name,
                quantity: 1,
                unitPrice: product.price,
              })
              goTo('cart')
            }}
          >
            Add to cart
          </button>
        </div>
      </div>
    </section>
  )
}

