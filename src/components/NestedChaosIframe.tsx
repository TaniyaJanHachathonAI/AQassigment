import { useMemo } from 'react'
import type { ReactNode } from 'react'
import catalogJson from '../data/catalog.json'
import type { Product, Session } from '../types'

type NestedChaosIframeProps = {
  frameId: string
  depth: number
  trackingKey: string
}

// This component intentionally generates unstable / deeply nested iframes
// to create challenges for QA automation engineers.
export function NestedChaosIframe({
  frameId,
  depth,
  trackingKey,
}: NestedChaosIframeProps) {
  const randomSeed = useMemo(
    () => Math.random().toString(36).slice(2, 8),
    [],
  )

  const randomCatalogProduct = useMemo(() => {
    const sessions = (catalogJson as { sessions: Session[] }).sessions
    const pool: {
      product: Product
      categoryId: string
      sessionAlias: string
    }[] = []

    sessions.forEach((s) => {
      s.categories.forEach((c) => {
        c.products.forEach((p) => {
          pool.push({
            product: p,
            categoryId: c.categoryId,
            sessionAlias: s.sessionAlias,
          })
        })
      })
    })

    const index = Math.floor(Math.random() * pool.length)
    return pool[index]
  }, [])

  const deepFrames = useMemo(() => {
    const layers = Math.max(1, 1 + Math.floor(Math.random() * Math.max(1, depth)))
    const frames: ReactNode[] = []
    let currentContent = `
      <div
        style="font-family: system-ui; padding: 8px; font-size: 11px;"
      >
        <div
          data-block-product-id="${randomCatalogProduct.product.productId}"
          data-block-product-session="${randomCatalogProduct.sessionAlias}"
          data-block-product-category="${randomCatalogProduct.categoryId}"
          data-block-role="product"
          style="margin-top:4px;"
        >
          <div style="font-size:12px;">
            <strong>${randomCatalogProduct.product.name}</strong>
          </div>
          <div style="font-size:11px;">
            From category: <code>${randomCatalogProduct.categoryId}</code>
          </div>
          <div style="font-size:11px;margin:3px 0;">
            Price:
            <strong>
              $${randomCatalogProduct.product.price.toFixed(2)}
            </strong>
          </div>
          <div style="font-size:10px;color:#9ca3af;margin-bottom:4px;">
            Tags: ${(randomCatalogProduct.product.tags || []).join(', ')}
          </div>
          <button
            type="button"
            data-block-action="add-cart"
            style="margin-top:2px;padding:2px 6px;border-radius:999px;border:1px solid #6b7280;background:#020617;color:#e5e7eb;font-size:10px;cursor:pointer;"
          >
            Add to cart
          </button>
        </div>
        <div style="margin-top:4px;color:#6b7280;">
          blockRef=${frameId}, key=${trackingKey}, seed=${randomSeed}
        </div>
      </div>`

    for (let i = 0; i < layers; i++) {
      const nextContent = `
        <html>
          <body style="margin:0;padding:0;border:0;">
            <iframe
              srcdoc="${currentContent.replace(/"/g, '&quot;')}"
              data-chaos-layer="${i}"
              name="qaChaosLayer-${frameId}-${randomSeed}-${i}"
              style="border:1px dashed #999;width:100%;height:100%;"
            ></iframe>
          </body>
        </html>
      `
      currentContent = nextContent
    }

    frames.push(
      <iframe
        key={frameId}
        title={`${frameId}-${randomSeed}`}
        srcDoc={currentContent}
        data-chaos-root={frameId}
        data-chaos-random={randomSeed}
        style={{
          width: '100%',
          height: 160 + depth * 10,
          border: '2px solid #555',
          borderRadius: 8,
        }}
      />,
    )

    return frames
  }, [
    depth,
    frameId,
    randomSeed,
    randomCatalogProduct.categoryId,
    randomCatalogProduct.product.name,
    randomCatalogProduct.product.price,
    randomCatalogProduct.product.productId,
    randomCatalogProduct.product.tags,
    randomCatalogProduct.sessionAlias,
    trackingKey,
  ])

  return <>{deepFrames}</>
}

