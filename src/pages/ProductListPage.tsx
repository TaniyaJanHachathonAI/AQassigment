import { useMemo } from 'react'
import { useEcomRouter } from '../router'
import { NestedChaosIframe } from '../components/NestedChaosIframe'

export function ProductListPage() {
  const { categories, goTo } = useEcomRouter()

  const shuffled = useMemo(
    () =>
      categories.map((c) => ({
        ...c,
        products: [...c.products].sort(() => 0.5 - Math.random()),
      })),
    [categories],
  )

  return (
    <section className="page plp-page" data-page-kind="plp">
      <h1>Product Listing (PLP)</h1>
      <p className="page-hint">
        Category and product cards have randomized order and attributes.
      </p>

      {shuffled.map((cat, catIdx) => (
        <div
          className="plp-category"
          key={cat.categoryId}
          data-category-frag={`${cat.categoryId}-${catIdx}`}
        >
          <header className="plp-category-header">
            <h2>{cat.displayName}</h2>
            <span className="pill pill-muted">
              {cat.products.length} items
            </span>
          </header>
          <div className="plp-grid">
            {cat.products.map((p, idx) => {
              const randomDomSeed = Math.random().toString(36).slice(2, 7)
              const mainFrame = p.media.iframes[0]
              return (
                <article
                  key={`${p.productId}-${randomDomSeed}`}
                  className="plp-card"
                  data-random-card-id={`card-${idx}-${randomDomSeed}`}
                >
                  <img
                    src={p.media.primary}
                    alt={p.name}
                    className="plp-image"
                    data-img-frag={p.productId}
                  />
                  <h3 className="plp-title">{p.name}</h3>
                  <div className="plp-meta">
                    <span className="price">
                      ${p.price.toFixed(2)}
                    </span>
                    <span className="tags">
                      {p.tags.map((t) => (
                        <span key={t} className="pill">
                          {t}
                        </span>
                      ))}
                    </span>
                  </div>
                  {mainFrame && (
                    <NestedChaosIframe
                      frameId={mainFrame.frameId}
                      trackingKey={mainFrame.trackingKey}
                      depth={mainFrame.depth}
                    />
                  )}
                  <button
                    type="button"
                    className="primary plp-view-btn"
                    data-dynamic-target={`view-${p.productId}-${randomDomSeed}`}
                    onClick={() => goTo('pdp', { product: p })}
                  >
                    View details
                  </button>
                </article>
              )
            })}
          </div>
        </div>
      ))}
    </section>
  )
}

