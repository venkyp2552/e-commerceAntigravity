import { createClient } from '@/utils/supabase/server'
import { ProductGrid } from '@/components/product/product-grid'
import { Product } from '@/types/product'
import Link from 'next/link'

// Revalidate every hour
export const revalidate = 3600

export default async function ProductsPage() {
    const supabase = await createClient()

    const { data: products, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching products', error)
        return <div>Error loading products.</div>
    }

    return (
        <main className="min-h-screen bg-background p-6 md:p-12">
            <div className="max-w-7xl mx-auto space-y-8">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-6">
                    <div>
                        <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">The Collection</h1>
                        <p className="text-muted-foreground max-w-md">
                            Explore our latest arrivals in men's fashion, crafted for the modern gentleman.
                        </p>
                    </div>

                    <div className="flex gap-2 text-sm overflow-x-auto pb-2 md:pb-0">
                        {['All', 'Shirts', 'T-Shirts', 'Hoodies', 'Jackets', 'Jeans', 'Trousers'].map(cat => (
                            <Link
                                href={`/products?category=${cat.toLowerCase()}`}
                                key={cat}
                                className="px-4 py-2 rounded-full border border-border hover:bg-white hover:text-black dark:hover:bg-white dark:hover:text-black transition-colors whitespace-nowrap"
                            >
                                {cat}
                            </Link>
                        ))}
                    </div>
                </header>

                <ProductGrid products={products as Product[]} />
            </div>
        </main>
    )
}
