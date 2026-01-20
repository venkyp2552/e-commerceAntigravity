export type Product = {
    id: string
    name: string
    description: string
    price: number
    sale_price: number | null
    category: string
    brand: string
    stock_quantity: number
    images: string[]
    sizes: string[]
    colors: string[]
    fabric: string
    fit: string
    created_at: string
}
