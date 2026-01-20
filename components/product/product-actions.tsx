'use client'

import { useState } from 'react'
import { ShoppingBag, Heart } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { Product } from '@/types/product'
import { clsx } from 'clsx'

export function ProductActions({ product }: { product: Product }) {
    const [selectedSize, setSelectedSize] = useState<string | null>(null)
    const { addItem } = useCart()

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
                    onClick={() => selectedSize && addItem(product, selectedSize)}
                    disabled={!selectedSize}
                    className={clsx(
                        "h-14 font-bold rounded-lg transition-all flex items-center justify-center gap-2 text-lg shadow-lg cursor-pointer",
                        selectedSize
                            ? "bg-primary text-primary-foreground shadow-primary/20 hover:opacity-90"
                            : "bg-secondary text-muted-foreground cursor-not-allowed opacity-50"
                    )}
                >
                    <ShoppingBag size={22} /> {selectedSize ? 'Add to Cart' : 'Select a size'}
                </button>
                <button className="h-14 w-14 border border-border rounded-lg flex items-center justify-center hover:bg-secondary transition-colors cursor-pointer">
                    <Heart size={22} />
                </button>
            </div>
        </div>
    )
}
