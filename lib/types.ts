export interface Product {
  id: string
  name: string
  slug: string
  description: string
  price: number
  originalPrice?: number
  images: string[]
  category: string
  brand: string
  sizes: string[]
  certifications: string[]
  inStock: boolean
  featured?: boolean
  specifications: Record<string, string>
  variants?: ProductVariant[]
}

export interface ProductVariant {
  id: string
  name: string
  price: number
  image?: string
  inStock: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productCount: number
}

export interface CartItem {
  productId: string
  variantId?: string
  quantity: number
  price: number
  name: string
  image: string
  size?: string
}

export interface CheckoutForm {
  name: string
  phone: string
  city: string
  address: string
  notes?: string
}

export interface FilterOptions {
  priceRange: [number, number]
  brands: string[]
  sizes: string[]
  certifications: string[]
}
