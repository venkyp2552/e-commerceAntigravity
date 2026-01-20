'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '@/context/cart-context'
import { Check, Truck, CreditCard, ChevronRight, ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { clsx } from 'clsx'
import Image from 'next/image'
import { createClient } from '@/utils/supabase/client'

type Step = 'shipping' | 'payment' | 'confirmation'

export default function CheckoutPage() {
    const { items, total, clearCart } = useCart()
    const [step, setStep] = useState<Step>('shipping')
    const [isProcessing, setIsProcessing] = useState(false)
    const [shippingData, setShippingData] = useState({
        firstName: '',
        lastName: '',
        address: '',
        city: '',
        postalCode: '',
        phone: ''
    })
    const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery (COD)')
    const router = useRouter()
    const supabase = createClient()

    const steps = [
        { id: 'shipping' as const, label: 'Shipping', icon: Truck },
        { id: 'payment' as const, label: 'Payment', icon: CreditCard },
        { id: 'confirmation' as const, label: 'Review', icon: Check },
    ]

    const handlePlaceOrder = async () => {
        setIsProcessing(true)

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                router.push('/login')
                return
            }

            // 1. Create Order
            const { data: order, error: orderError } = await supabase
                .from('orders')
                .insert({
                    user_id: user.id,
                    total_amount: total,
                    shipping_address: shippingData,
                    payment_method: paymentMethod,
                    status: 'pending',
                    payment_status: 'unpaid'
                })
                .select()
                .single()

            if (orderError) throw orderError

            // 2. Create Order Items
            const orderItems = items.map(item => ({
                order_id: order.id,
                product_id: item.product_id,
                quantity: item.quantity,
                price: item.product.sale_price || item.product.price,
                size: item.size
            }))

            const { error: itemsError } = await supabase
                .from('order_items')
                .insert(orderItems)

            if (itemsError) throw itemsError

            // 3. Clear Cart
            await clearCart()

            setStep('confirmation')
        } catch (error) {
            console.error('Error placing order:', error)
            alert('Failed to place order. Please try again.')
        } finally {
            setIsProcessing(false)
        }
    }

    if (items.length === 0 && step !== 'confirmation') {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
                <h1 className="text-3xl font-black mb-4">Your bag is empty</h1>
                <p className="text-muted-foreground mb-8 text-lg">You haven't added anything to checkout yet.</p>
                <Link href="/products" className="bg-primary text-primary-foreground px-8 py-4 rounded-xl font-black uppercase tracking-widest">
                    Start Shopping
                </Link>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background pt-24 pb-20 px-6">
            <div className="max-w-6xl mx-auto">

                {/* Progress Tracker */}
                <div className="flex justify-center mb-16">
                    <div className="flex items-center gap-4">
                        {steps.map((s, i) => {
                            const Icon = s.icon
                            const isActive = step === s.id
                            const isPast = steps.findIndex(x => x.id === step) > i

                            return (
                                <div key={s.id} className="flex items-center">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className={clsx(
                                            "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500",
                                            isActive ? "bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/20" :
                                                isPast ? "bg-green-500 text-white" : "bg-secondary text-muted-foreground"
                                        )}>
                                            {isPast ? <Check size={20} /> : <Icon size={20} />}
                                        </div>
                                        <span className={clsx(
                                            "text-[10px] font-bold uppercase tracking-widest",
                                            isActive ? "text-primary" : "text-muted-foreground"
                                        )}>{s.label}</span>
                                    </div>
                                    {i < steps.length - 1 && (
                                        <div className="w-16 h-[2px] bg-secondary mx-2 mb-6">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: isPast ? '100%' : 0 }}
                                                className="h-full bg-primary"
                                            />
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12">

                    {/* Main Form Area */}
                    <AnimatePresence mode="wait">
                        {step === 'shipping' && (
                            <motion.div
                                key="shipping"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-8"
                            >
                                <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
                                    <h2 className="text-2xl font-black uppercase tracking-tighter mb-8">Shipping Address</h2>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="col-span-2 md:col-span-1">
                                            <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">First Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.firstName}
                                                onChange={(e) => setShippingData({ ...shippingData, firstName: e.target.value })}
                                                className="w-full bg-secondary border border-border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                            />
                                        </div>
                                        <div className="col-span-2 md:col-span-1">
                                            <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Last Name</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.lastName}
                                                onChange={(e) => setShippingData({ ...shippingData, lastName: e.target.value })}
                                                className="w-full bg-secondary border border-border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                            />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Address</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.address}
                                                onChange={(e) => setShippingData({ ...shippingData, address: e.target.value })}
                                                className="w-full bg-secondary border border-border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                            />
                                        </div>
                                        <div className="col-span-2 md:col-span-1">
                                            <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">City</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.city}
                                                onChange={(e) => setShippingData({ ...shippingData, city: e.target.value })}
                                                className="w-full bg-secondary border border-border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                            />
                                        </div>
                                        <div className="col-span-2 md:col-span-1">
                                            <label className="block text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Postal Code</label>
                                            <input
                                                type="text"
                                                required
                                                value={shippingData.postalCode}
                                                onChange={(e) => setShippingData({ ...shippingData, postalCode: e.target.value })}
                                                className="w-full bg-secondary border border-border rounded-lg p-3 outline-none focus:ring-2 focus:ring-primary transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => setStep('payment')}
                                    className="w-full h-16 bg-foreground text-background font-black uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-3 hover:opacity-90 transition-opacity"
                                >
                                    Continue to Payment <ChevronRight size={20} />
                                </button>
                            </motion.div>
                        )}

                        {step === 'payment' && (
                            <motion.div
                                key="payment"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="space-y-8"
                            >
                                <div className="bg-card border border-border p-8 rounded-2xl shadow-sm">
                                    <h2 className="text-2xl font-black uppercase tracking-tighter mb-8">Payment Method</h2>
                                    <div className="space-y-4">
                                        {['Cash on Delivery (COD)', 'UPI (GPay, PhonePe)', 'Bank Transfer'].map((method) => (
                                            <label key={method} className="flex items-center gap-4 p-4 border border-border rounded-xl cursor-pointer hover:bg-secondary/50 transition-colors">
                                                <input
                                                    type="radio"
                                                    name="payment"
                                                    checked={paymentMethod === method}
                                                    onChange={() => setPaymentMethod(method)}
                                                    className="accent-primary w-5 h-5"
                                                />
                                                <span className="font-bold flex-1">{method}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setStep('shipping')}
                                        className="flex-1 h-16 border border-border font-black uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-3 hover:bg-secondary transition-colors"
                                    >
                                        <ArrowLeft size={20} /> Back
                                    </button>
                                    <button
                                        onClick={handlePlaceOrder}
                                        disabled={isProcessing}
                                        className="flex-[2] h-16 bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-3 shadow-lg shadow-primary/20 hover:opacity-90 transition-all disabled:opacity-50"
                                    >
                                        {isProcessing ? <Loader2 className="animate-spin" /> : 'Confirm Order'} <ChevronRight size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 'confirmation' && (
                            <motion.div
                                key="confirmation"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center bg-card border border-border p-12 rounded-3xl shadow-xl flex flex-col items-center justify-center col-span-2"
                            >
                                <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-8">
                                    <Check size={48} strokeWidth={3} />
                                </div>
                                <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Order Confirmed!</h2>
                                <p className="text-muted-foreground text-lg mb-12 max-w-md mx-auto">
                                    Thank you for your purchase. We've sent a confirmation email to your registered address.
                                </p>
                                <Link href="/products" className="bg-foreground text-background px-12 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 transition-transform">
                                    Continue Shopping
                                </Link>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Order Summary */}
                    {step !== 'confirmation' && (
                        <aside className="space-y-6">
                            <div className="bg-card border border-border p-6 rounded-2xl shadow-sm sticky top-28">
                                <h3 className="text-lg font-black uppercase tracking-tighter mb-6 pb-4 border-b border-border">Order Summary</h3>
                                <div className="max-h-[400px] overflow-y-auto mb-6 pr-2 space-y-4">
                                    {items.map(item => (
                                        <div key={item.id} className="flex gap-4">
                                            <div className="relative w-16 h-20 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                                                <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="font-bold text-sm truncate">{item.product.name}</p>
                                                <p className="text-[10px] text-muted-foreground uppercase">Size: {item.size} × {item.quantity}</p>
                                                <p className="font-bold text-sm mt-1">₹{(item.product.sale_price || item.product.price) * item.quantity}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="space-y-3 pt-4 border-t border-border">
                                    <div className="flex justify-between text-sm text-muted-foreground font-medium">
                                        <span>Subtotal</span>
                                        <span>₹{total}</span>
                                    </div>
                                    <div className="flex justify-between text-sm text-muted-foreground font-medium">
                                        <span>Shipping</span>
                                        <span className="text-green-500 font-bold uppercase tracking-widest text-[10px]">Free</span>
                                    </div>
                                    <div className="flex justify-between text-xl font-black uppercase tracking-tighter pt-3">
                                        <span>Total</span>
                                        <span>₹{total}</span>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    )}

                </div>
            </div>
        </div>
    )
}
