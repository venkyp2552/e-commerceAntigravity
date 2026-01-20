'use client'

import { useState } from 'react'
import { ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { Product } from '@/types/product'
import { clsx } from 'clsx'

export function ProductActions({ product }: { product: Product }) {
    const [status, setStatus] = useState<'idle' | 'adding' | 'success'>('idle')
    const [selectedSize, setSelectedSize] = useState<string | null>(null)
    const { addItem } = useCart()

    const handleAdd = async () => {
        if (!selectedSize) return

        setStatus('adding')
        await addItem(product, selectedSize)
        setStatus('success')

        setTimeout(() => setStatus('idle'), 2000)
    }

    return (
        <div className="space-y-8">
            {/* Size Selector */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                    <span className="font-semibold text-sm uppercase tracking-wide">Select Size</span>
                    <button className="text-xs text-muted-foreground underline cursor-pointer">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-3">
                    {product.sizes.map(size => (
                        <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={clsx(
                                "w-12 h-12 flex items-center justify-center border rounded-lg text-sm font-medium transition-all cursor-pointer",
                                selectedSize === size
                                    ? "border-foreground bg-foreground text-background"
                                    : "border-border hover:border-foreground"
                            )}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-[1fr_auto] gap-4 mb-8">
                <button
                    onClick={handleAdd}
                    disabled={!selectedSize || status !== 'idle'}
                    className={clsx(
                        "h-14 font-bold rounded-lg transition-all flex items-center justify-center gap-2 text-lg shadow-lg cursor-pointer min-w-[200px]",
                        selectedSize && status === 'idle'
                            ? "bg-primary text-primary-foreground shadow-primary/20 hover:opacity-90 active:scale-95"
                            : status === 'success'
                                ? "bg-green-600 text-white"
                                : "bg-secondary text-muted-foreground opacity-50 cursor-not-allowed"
                    )}
                >
                    {status === 'idle' && (
                        <>
                            <ShoppingBag size={22} /> {selectedSize ? 'Add to Cart' : 'Select a size'}
                        </>
                    )}
                    {status === 'adding' && <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                    {status === 'success' && 'Product Added!'}
                </button>
                <button className="h-14 w-14 border border-border rounded-lg flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer group">
                    <Heart size={22} className="group-hover:fill-red-500 group-hover:text-red-500 transition-colors" />
                </button>
            </div>
        </div>
    )
}
