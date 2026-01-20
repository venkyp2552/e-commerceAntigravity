'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/types/product'
import { Heart, ShoppingBag } from 'lucide-react'
import { useCart } from '@/context/cart-context'

export function ProductCard({ product }: { product: Product }) {
    const { addItem } = useCart()
    const discount = product.sale_price
        ? Math.round(((product.price - product.sale_price) / product.price) * 100)
        : 0

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="group relative bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300"
        >
            {/* Image Container */}
            <div className="relative aspect-[3/4] overflow-hidden bg-secondary">
                <Link href={`/products/${product.id}`}>
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 768px) 50vw, 25vw"
                    />
                </Link>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                    {discount > 0 && (
                        <span className="bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-wider">
                            -{discount}%
                        </span>
                    )}
                    {product.stock_quantity < 5 && product.stock_quantity > 0 && (
                        <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-wider">
                            Low Stock
                        </span>
                    )}
                </div>

                {/* Quick Actions Overlay (Appears on Hover) */}
                <div className="absolute right-3 top-3 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 ease-out">
                    <button className="bg-white/90 dark:bg-black/80 p-2 rounded-full shadow-lg hover:bg-white dark:hover:bg-black hover:scale-110 transition-all text-foreground">
                        <Heart size={20} />
                    </button>
                    <button className="bg-white/90 dark:bg-black/80 p-2 rounded-full shadow-lg hover:bg-white dark:hover:bg-black hover:scale-110 transition-all text-foreground">
                        <ShoppingBag size={20} />
                    </button>
                </div>

                {/* Quick Add Size Overlay - Bottom Slide Up */}
                <div className="absolute bottom-0 left-0 w-full bg-white/90 dark:bg-zinc-900/95 backdrop-blur-md p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out border-t border-border">
                    <p className="text-xs font-semibold uppercase text-muted-foreground mb-2 text-center">Select Size</p>
                    <div className="flex justify-center gap-2">
                        {product.sizes.map(size => (
                            <button
                                key={size}
                                onClick={() => addItem(product, size)}
                                className="w-8 h-8 flex items-center justify-center text-xs border border-muted hover:border-primary hover:bg-primary hover:text-white rounded-md transition-colors cursor-pointer"
                                title={`Add Size ${size}`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Info */}
            <div className="p-4">
                <div className="flex justify-between items-start mb-1">
                    <h3 className="font-semibold text-foreground truncate pr-2" title={product.name}>{product.name}</h3>
                    <p className="text-muted-foreground text-xs">{product.brand}</p>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1 mb-3">{product.category} • {product.fit}</p>

                <div className="flex items-center gap-2">
                    {product.sale_price ? (
                        <>
                            <span className="font-bold text-lg text-foreground">₹{product.sale_price}</span>
                            <span className="text-sm text-muted-foreground line-through">₹{product.price}</span>
                        </>
                    ) : (
                        <span className="font-bold text-lg text-foreground">₹{product.price}</span>
                    )}
                </div>
            </div>
        </motion.div>
    )
}
