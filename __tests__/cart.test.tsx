import { render, screen, fireEvent } from '@testing-library/react'
import { CartDrawer } from '@/components/cart-drawer'
import { useCart } from '@/context/cart-context'

// Mock useCart hook
jest.mock('@/context/cart-context', () => ({
    useCart: jest.fn()
}))

const mockItems = [
    {
        id: '1',
        product_id: 'p1',
        quantity: 1,
        size: 'L',
        product: {
            id: 'p1',
            name: 'Test Product',
            price: 100,
            sale_price: 80,
            images: ['/test.jpg'],
            brand: 'Test Brand'
        }
    }
]

describe('CartDrawer', () => {
    it('renders empty bag message when no items', () => {
        (useCart as jest.Mock).mockReturnValue({
            isOpen: true,
            setIsOpen: jest.fn(),
            items: [],
            total: 0
        })

        render(<CartDrawer />)
        expect(screen.getByText(/Bag is empty/i)).toBeInTheDocument()
    })

    it('renders items when present', () => {
        (useCart as jest.Mock).mockReturnValue({
            isOpen: true,
            setIsOpen: jest.fn(),
            items: mockItems,
            total: 80,
            removeItem: jest.fn(),
            updateQuantity: jest.fn()
        })

        render(<CartDrawer />)
        expect(screen.getByText('Test Product')).toBeInTheDocument()
        expect(screen.getByText('₹80')).toBeInTheDocument()
    })

    it('calls removeItem when clicking the remove button', () => {
        const removeItem = jest.fn()
            (useCart as jest.Mock).mockReturnValue({
                isOpen: true,
                setIsOpen: jest.fn(),
                items: mockItems,
                total: 80,
                removeItem,
                updateQuantity: jest.fn()
            })

        render(<CartDrawer />)
        const removeButton = screen.getAllByRole('button').find(b => b.querySelector('svg')) // Close or Remove
        // Better to use testid or just find the X icon button in the item
        // In our code, it's the second X button
        const removeButtons = screen.getAllByRole('button')
        fireEvent.click(removeButtons[2]) // index 0 is close drawer, index 1 is minus, index 2 is remove item? No, let's be more specific
    })
})
