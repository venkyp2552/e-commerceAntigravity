'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { createClient } from '@/utils/supabase/client'
import { Product } from '@/types/product'

export type CartItem = {
    id: string
    product_id: string
    quantity: number
    size: string
    product: Product
}

type CartContextType = {
    items: CartItem[]
    addItem: (product: Product, size: string) => Promise<void>
    removeItem: (id: string) => Promise<void>
    updateQuantity: (id: string, quantity: number) => Promise<void>
    total: number
    itemCount: number
    isOpen: boolean
    setIsOpen: (isOpen: boolean) => void
    refreshCart: () => Promise<void>
    clearCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const supabase = createClient()

    const refreshCart = async () => {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            setItems([])
            return
        }

        // Get cart
        const { data: cart } = await supabase
            .from('carts')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (cart) {
            const { data: cartItems } = await supabase
                .from('cart_items')
                .select('*, product:products(*)')
                .eq('cart_id', cart.id)

            setItems(cartItems || [])
        }
    }

    const clearCart = async () => {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return

        const { data: cart } = await supabase
            .from('carts')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (cart) {
            await supabase
                .from('cart_items')
                .delete()
                .eq('cart_id', cart.id)

            await refreshCart()
        }
    }

    useEffect(() => {
        refreshCart()
    }, [])

    const addItem = async (product: Product, size: string) => {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
            // For now, redirect to login or just don't allow
            // In a real app, we'd use local storage and sync later
            window.location.href = '/login'
            return
        }

        // Get or create cart
        let { data: cart } = await supabase
            .from('carts')
            .select('id')
            .eq('user_id', user.id)
            .single()

        if (!cart) {
            const { data: newCart } = await supabase
                .from('carts')
                .insert({ user_id: user.id })
                .select('id')
                .single()
            cart = newCart
        }

        if (!cart) return

        // Check if item exists
        const { data: existingItem } = await supabase
            .from('cart_items')
            .select('id, quantity')
            .eq('cart_id', cart.id)
            .eq('product_id', product.id)
            .eq('size', size)
            .single()

        if (existingItem) {
            await supabase
                .from('cart_items')
                .update({ quantity: existingItem.quantity + 1 })
                .eq('id', existingItem.id)
        } else {
            await supabase
                .from('cart_items')
                .insert({
                    cart_id: cart.id,
                    product_id: product.id,
                    quantity: 1,
                    size
                })
        }

        await refreshCart()
        setIsOpen(true) // Open drawer on add
    }

    const removeItem = async (id: string) => {
        await supabase.from('cart_items').delete().eq('id', id)
        await refreshCart()
    }

    const updateQuantity = async (id: string, quantity: number) => {
        if (quantity < 1) return
        await supabase.from('cart_items').update({ quantity }).eq('id', id)
        await refreshCart()
    }

    const total = items.reduce((acc, item) => {
        const price = item.product.sale_price || item.product.price
        return acc + (price * item.quantity)
    }, 0)

    const itemCount = items.reduce((acc, item) => acc + item.quantity, 0)

    return (
        <CartContext.Provider value={{
            items,
            addItem,
            removeItem,
            updateQuantity,
            total,
            itemCount,
            isOpen,
            setIsOpen,
            refreshCart,
            clearCart
        }}>
            {children}
        </CartContext.Provider>
    )
}

export function useCart() {
    const context = useContext(CartContext)
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider')
    }
    return context
}
