import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { ProductGrid } from '@/components/product/product-grid'
import { Product } from '@/types/product'

const mockProducts: Product[] = [
    {
        id: '1',
        name: 'Test Shirt',
        description: 'A test shirt',
        price: 1000,
        sale_price: 800,
        category: 'Shirts',
        brand: 'Test Brand',
        stock_quantity: 10,
        images: ['https://example.com/image.jpg'],
        sizes: ['M', 'L'],
        colors: ['Red'],
        fabric: 'Cotton',
        fit: 'Regular',
        created_at: new Date().toISOString()
    }
]

describe('ProductGrid', () => {
    it('renders a list of products', () => {
        render(<ProductGrid products={mockProducts} />)
        expect(screen.getByText('Test Shirt')).toBeInTheDocument()
        expect(screen.getByText('Test Brand')).toBeInTheDocument()
        expect(screen.getByText('₹800')).toBeInTheDocument()
    })

    it('shows empty state when no products', () => {
        render(<ProductGrid products={[]} />)
        expect(screen.getByText('No products found.')).toBeInTheDocument()
    })
})
