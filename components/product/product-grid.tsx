'use client'

import { motion } from 'framer-motion'
import { ProductCard } from './product-card'
import { Product } from '@/types/product'

export function ProductGrid({ products }: { products: Product[] }) {
    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20">
                <p className="text-xl text-muted-foreground">No products found.</p>
            </div>
        )
    }

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
            {products.map(product => (
                <ProductCard key={product.id} product={product} />
            ))}
        </motion.div>
    )
}
