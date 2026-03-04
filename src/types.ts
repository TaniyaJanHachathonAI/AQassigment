export type Product = {
  productId: string
  variantSalt: string
  name: string
  price: number
  colors: string[]
  sizes: string[]
  tags: string[]
  media: {
    primary: string
    iframes: { frameId: string; trackingKey: string; depth: number }[]
  }
}

export type Category = {
  categoryId: string
  displayName: string
  products: Product[]
}

export type Session = {
  sessionAlias: string
  tenantId: string
  channels: string[]
  categories: Category[]
}

