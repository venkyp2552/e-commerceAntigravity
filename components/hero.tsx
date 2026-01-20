'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
    const { scrollY } = useScroll()
    const y1 = useTransform(scrollY, [0, 500], [0, 200])
    const opacity = useTransform(scrollY, [0, 300], [1, 0])

    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-background">
            {/* Animated Background Gradients */}
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.2, 0.3]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.2, 0.3, 0.2]
                    }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[150px]"
                />
            </div>

            <motion.div
                style={{ y: y1, opacity }}
                className="relative z-10 text-center px-6"
            >
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="inline-block text-primary font-bold tracking-[0.3em] uppercase mb-4 text-sm"
                >
                    New Collection 2026
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter mb-8 leading-[0.9]"
                >
                    ELEVATE YOUR <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-blue-400">SIGNATURE</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="max-w-2xl mx-auto text-muted-foreground text-lg md:text-xl mb-12 font-medium"
                >
                    Discover precision-engineered menswear designed for the modern era.
                    Minimalist aesthetics meets uncompromising quality.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Link
                        href="/products"
                        className="group relative px-10 py-5 bg-foreground text-background font-black uppercase tracking-widest rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
                    >
                        <span className="relative z-10">Shop Collection</span>
                        <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </Link>
                    <Link
                        href="/login"
                        className="px-10 py-5 border border-border bg-white/5 backdrop-blur-sm font-black uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all"
                    >
                        Join the Club
                    </Link>
                </motion.div>
            </motion.div>

            {/* Hero Image / Decor */}
            <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 0.4, x: 0 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute right-0 bottom-0 pointer-events-none hidden lg:block"
            >
                {/* Placeholder for a cool fashion silhouette or abstract shape */}
            </motion.div>
        </section>
    )
}
