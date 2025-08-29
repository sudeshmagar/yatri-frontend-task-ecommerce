"use client"

import { useSelector, useDispatch } from "react-redux"
import { RootState } from "@/lib/store"
import { removeFromCart, updateQuantity, clearCart } from "@/slices/cart-slice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"

export default function CartPage() {
    const { items, totalItems, totalPrice } = useSelector((state: RootState) => state.cart)
    const dispatch = useDispatch()

    const handleQuantityChange = (id: number, newQuantity: number) => {
        if (newQuantity < 1) {
            dispatch(removeFromCart(id))
            toast.success("Item removed from cart")
        } else {
            dispatch(updateQuantity({ id, quantity: newQuantity }))
        }
    }

    const handleRemoveItem = (id: number) => {
        dispatch(removeFromCart(id))
        toast.success("Item removed from cart")
    }

    const handleClearCart = () => {
        dispatch(clearCart())
        toast.success("Cart cleared")
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto py-8 text-center">
                <ShoppingBag className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
                <h1 className="text-2xl font-bold mb-2">Your cart is empty</h1>
                <p className="text-muted-foreground mb-6">Add some items to get started</p>
                <Link href="/">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="container mx-auto py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Shopping Cart ({totalItems} items)</h1>
                <Button variant="outline" onClick={handleClearCart}>
                    Clear Cart
                </Button>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-20 h-20 object-contain"
                            />
                            <div className="flex-1">
                                <h3 className="font-semibold line-clamp-2">{item.title}</h3>
                                <p className="text-primary font-semibold">${item.price}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                >
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <Input
                                    type="number"
                                    value={item.quantity}
                                    onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value) || 1)}
                                    className="w-16 text-center"
                                    min="1"
                                />
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleRemoveItem(item.id)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                </div>

                <div className="space-y-4">
                    <div className="p-6 border rounded-lg">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="space-y-2">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${totalPrice?.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold mt-4 pt-4 border-t">
                                <span>Total</span>
                                <span>${totalPrice?.toFixed(2)}</span>
                            </div>
                        </div>
                        <Link href="/checkout" className="w-full">
                            <Button className="w-full mt-6" size="lg">
                                Proceed to Checkout
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}