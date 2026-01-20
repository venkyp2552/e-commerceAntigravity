'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import { ShoppingBag, User, Search, Menu } from 'lucide-react'
import { useState, useEffect } from 'react'
import { clsx } from 'clsx'
import { useCart } from '@/context/cart-context'

export function Navbar() {
    const { setIsOpen, itemCount } = useCart()
    const [isScrolled, setIsScrolled] = useState(false)
    const { scrollY } = useScroll()

    const backgroundColor = useTransform(
        scrollY,
        [0, 50],
        ['rgba(9, 9, 11, 0)', 'rgba(9, 9, 11, 0.8)']
    )

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <motion.nav
            style={{ backgroundColor }}
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                isScrolled ? "py-3 border-border/50 backdrop-blur-md" : "py-6 border-transparent"
            )}
        >
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <Link href="/" className="text-2xl font-black tracking-tighter hover:scale-105 transition-transform">
                        F-STORE
                    </Link>

                    <div className="hidden md:flex items-center gap-6">
                        {['New Arrivals', 'Clothing', 'Shoes', 'Brands'].map((item) => (
                            <Link
                                key={item}
                                href="/products"
                                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors uppercase tracking-widest"
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-5">
                    <button className="text-muted-foreground hover:text-foreground transition-colors">
                        <Search size={20} />
                    </button>
                    <Link href="/login" className="text-muted-foreground hover:text-foreground transition-colors">
                        <User size={20} />
                    </Link>
                    <button
                        onClick={() => setIsOpen(true)}
                        className="relative text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <ShoppingBag size={20} />
                        {itemCount > 0 && (
                            <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-2 -right-2 bg-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center text-primary-foreground"
                            >
                                {itemCount}
                            </motion.span>
                        )}
                    </button>
                    <button className="md:hidden text-muted-foreground hover:text-foreground transition-colors">
                        <Menu size={20} />
                    </button>
                </div>
            </div>
        </motion.nav>
    )
}
