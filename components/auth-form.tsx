'use client'

import { motion } from 'framer-motion'
import { useState, useTransition } from 'react'
import { login, signup } from '@/app/(auth)/login/actions'
import { clsx } from 'clsx'
import { Loader2 } from 'lucide-react'

export function AuthForm({ type = 'login' }: { type?: 'login' | 'signup' }) {
    const [isLogin, setIsLogin] = useState(type === 'login')
    const [isPending, startTransition] = useTransition()
    const [error, setError] = useState<string | null>(null)

    const handleSubmit = async (formData: FormData) => {
        setError(null)
        startTransition(async () => {
            const action = isLogin ? login : signup
            const result = await action(formData)
            if (result?.error) {
                setError(result.error)
            }
        })
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md bg-card border border-border p-8 rounded-xl shadow-2xl"
        >
            <div className="text-center mb-8">
                <h1 className="text-3xl font-bold tracking-tighter text-foreground">
                    {isLogin ? 'Welcome Back' : 'Join F-STORE'}
                </h1>
                <p className="text-muted-foreground mt-2">
                    {isLogin ? 'Sign in to your account' : 'Create your account to start shopping'}
                </p>
            </div>

            <form action={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium mb-2 text-foreground" htmlFor="email">Email</label>
                    <input
                        name="email"
                        type="email"
                        required
                        className="w-full bg-input border border-border text-foreground rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                        placeholder="you@example.com"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2 text-foreground" htmlFor="password">Password</label>
                    <input
                        name="password"
                        type="password"
                        required
                        className="w-full bg-input border border-border text-foreground rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                        placeholder="••••••••"
                    />
                </div>

                {error && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-red-500 text-sm bg-red-500/10 p-3 rounded-md border border-red-500/20"
                    >
                        {error}
                    </motion.div>
                )}

                <button
                    disabled={isPending}
                    type="submit"
                    className="w-full bg-primary text-primary-foreground font-semibold rounded-lg px-4 py-3 hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                    {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
                    {isLogin ? 'Sign In' : 'Create Account'}
                </button>
            </form>

            <div className="mt-6 text-center text-sm">
                <span className="text-muted-foreground">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                </span>
                <button
                    type="button"
                    onClick={() => {
                        setIsLogin(!isLogin)
                        setError(null)
                    }}
                    className="text-primary hover:underline font-medium cursor-pointer"
                >
                    {isLogin ? 'Sign up' : 'Log in'}
                </button>
            </div>
        </motion.div>
    )
}
