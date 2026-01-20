import { createClient } from '@/utils/supabase/server'
import { Hero } from '@/components/hero'
import { ProductGrid } from '@/components/product/product-grid'
import { Product } from '@/types/product'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export default async function Home() {
  const supabase = await createClient()

  // Fetch a subset of products for the homepage
  const { data: featuredProducts } = await supabase
    .from('products')
    .select('*')
    .limit(4)

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />

      {/* Featured Section */}
      <section className="py-24 px-6 md:px-12 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4">The Essentials</h2>
              <p className="text-muted-foreground text-lg">Handpicked pieces for every occasion.</p>
            </div>
            <Link
              href="/products"
              className="group flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm hover:underline"
            >
              View All <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <ProductGrid products={(featuredProducts as Product[]) || []} />
        </div>
      </section>

      {/* Category Teaser */}
      <section className="py-24 px-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
        <Link href="/products?category=shirts" className="group relative h-[600px] overflow-hidden rounded-2xl bg-zinc-900">
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
          <div className="absolute inset-0 scale-105 group-hover:scale-100 transition-transform duration-700">
            <img
              src="https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?q=80&w=1965&auto=format&fit=crop"
              alt="Shirts"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-10 left-10 z-20">
            <h3 className="text-5xl font-black tracking-tighter uppercase text-white mb-2">Oxford Shirts</h3>
            <p className="text-white/80 font-bold tracking-widest uppercase text-xs">Shop the collection</p>
          </div>
        </Link>

        <div className="grid grid-rows-2 gap-6">
          <Link href="/products?category=hoodies" className="group relative overflow-hidden rounded-2xl bg-zinc-900">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
            <img
              src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=1887&auto=format&fit=crop"
              alt="Hoodies"
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
            />
            <div className="absolute bottom-8 left-8 z-20">
              <h3 className="text-3xl font-black tracking-tighter uppercase text-white">Hoodies</h3>
            </div>
          </Link>
          <Link href="/products?category=trousers" className="group relative overflow-hidden rounded-2xl bg-zinc-900">
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors z-10" />
            <img
              src="https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=1897&auto=format&fit=crop"
              alt="Trousers"
              className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
            />
            <div className="absolute bottom-8 left-8 z-20">
              <h3 className="text-3xl font-black tracking-tighter uppercase text-white">Chinos</h3>
            </div>
          </Link>
        </div>
      </section>

      {/* Footer Placeholder */}
      <footer className="py-20 border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-muted-foreground text-sm">© 2026 F-STORE. All Rights Reserved.</p>
        </div>
      </footer>
    </main>
  )
}
