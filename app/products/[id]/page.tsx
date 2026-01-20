import { createClient as createServerClient } from '@/utils/supabase/server'
import { createClient as createStaticClient } from '@/utils/supabase/static'
import { Product } from '@/types/product'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import * as motion from 'framer-motion/client'
import { ArrowLeft, Check, Heart, Share2, ShoppingBag, Star, Truck } from 'lucide-react'
import { ProductActions } from '@/components/product/product-actions'

// Allow static generation for some paths, but dynamic for others
export const dynamicParams = true

export async function generateStaticParams() {
    const supabase = createStaticClient()
    const { data: products } = await supabase.from('products').select('id')
    return products?.map(({ id }) => ({ id })) || []
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createServerClient()

    const { data: product, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()

    if (error || !product) {
        notFound()
    }

    const p = product as Product
    const discount = p.sale_price
        ? Math.round(((p.price - p.sale_price) / p.price) * 100)
        : 0

    return (
        <div className="min-h-screen bg-background">
            {/* Breadcrumb / Back */}
            <div className="max-w-7xl mx-auto px-6 py-4">
                <Link href="/products" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-fit">
                    <ArrowLeft size={16} /> Back to Collection
                </Link>
            </div>

            <main className="max-w-7xl mx-auto px-6 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                {/* Left: Gallery */}
                <div className="space-y-4">
                    <div className="relative aspect-[3/4] bg-secondary rounded-xl overflow-hidden shadow-lg border border-border">
                        <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            className="object-cover"
                            priority
                        />
                        {discount > 0 && (
                            <span className="absolute top-4 left-4 bg-red-600 text-white font-bold px-3 py-1 rounded text-sm uppercase tracking-wider shadow-xl">
                                -{discount}% Sale
                            </span>
                        )}
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {p.images.slice(0, 4).map((img, i) => (
                            <div key={i} className="relative aspect-square bg-secondary rounded-lg overflow-hidden border border-border cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                                <Image src={img} alt={`View ${i}`} fill className="object-cover" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Details */}
                <div className="flex flex-col h-full pt-4">
                    <div className="mb-auto">
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight mb-2 text-foreground">{p.name}</h1>
                        <div className="flex items-center gap-4 mb-6">
                            <p className="font-medium text-lg text-muted-foreground">{p.brand}</p>
                            {/* Fake Ratings for now */}
                            <div className="flex items-center gap-1 text-yellow-500">
                                <Star fill="currentColor" size={16} />
                                <span className="text-foreground font-bold text-sm">4.8</span>
                                <span className="text-muted-foreground text-sm">(124 reviews)</span>
                            </div>
                        </div>

                        <div className="flex items-end gap-3 mb-8">
                            {p.sale_price ? (
                                <>
                                    <span className="text-4xl font-bold">₹{p.sale_price}</span>
                                    <span className="text-xl text-muted-foreground line-through mb-1">₹{p.price}</span>
                                </>
                            ) : (
                                <span className="text-4xl font-bold">₹{p.price}</span>
                            )}
                        </div>

                        <ProductActions product={p} />

                        {/* USP / Features */}
                        <div className="grid grid-cols-2 gap-4 text-sm text-foreground/80 mb-8 p-4 bg-secondary/50 rounded-xl border border-border/50">
                            <div className="flex items-center gap-2">
                                <Truck size={18} className="text-muted-foreground" />
                                Free Shipping over ₹999
                            </div>
                            <div className="flex items-center gap-2">
                                <Check size={18} className="text-muted-foreground" />
                                Authenticity Guaranteed
                            </div>
                            <div className="flex items-center gap-2">
                                <Share2 size={18} className="text-muted-foreground" />
                                Share Product
                            </div>
                        </div>

                        {/* Description */}
                        <div className="prose dark:prose-invert max-w-none text-muted-foreground">
                            <p>{p.description}</p>
                            <ul className="mt-4 space-y-1 list-disc list-inside">
                                <li>Fit: {p.fit}</li>
                                <li>Fabric: {p.fabric}</li>
                                <li>Care: Machine Wash Cold</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
