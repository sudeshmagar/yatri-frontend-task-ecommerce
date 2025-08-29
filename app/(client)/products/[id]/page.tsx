"use client"

import {notFound, useParams} from "next/navigation"
import { useEffect, useState } from "react"
import { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { useDispatch } from "react-redux"
import { addToCart } from "@/slices/cart-slice"
import { toast } from "sonner"
import { Skeleton } from "@/components/ui/skeleton"

export default function ProductDetailPage() {
    const params = useParams()
    const dispatch = useDispatch()
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function fetchProduct() {
            try {
                setLoading(true)
                const res = await fetch(`https://fakestoreapi.com/products/${params.id}`)
                if (!res.ok) throw new Error("Failed to fetch product")
                const data = await res.json()
                setProduct(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : "An error occurred")
                toast.error("Failed to load product")
            } finally {
                setLoading(false)
            }
        }

        fetchProduct()
    }, [params.id])

    const handleAddToCart = () => {
        if (product) {

            const cartItem = {
                ...product,
                quantity: 1,
            }

            dispatch(addToCart(cartItem))
            toast.success("Product added to cart!")
        }
    }

    if (loading) {
        return (
            <div className="container mx-auto py-8">
                <div className="grid md:grid-cols-2 gap-8">
                    <Skeleton className="w-full h-96" />
                    <div className="space-y-4">
                        <Skeleton className="h-8 w-3/4" />
                        <Skeleton className="h-6 w-1/4" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-12 w-1/3" />
                    </div>
                </div>
            </div>
        )
    }

    if (error || !product) {
        notFound()
    }

    return (
        <div className="container mx-auto py-8">
            <div className="grid md:grid-cols-2 gap-8">
                <div className="aspect-square overflow-hidden rounded-lg">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-contain"
                    />
                </div>
                <div className="space-y-4">
                    <h1 className="text-3xl font-bold">{product.title}</h1>
                    <p className="text-2xl font-semibold text-primary">${product.price}</p>
                    <div className="flex items-center gap-2">
            <span className="bg-secondary text-secondary-foreground px-2 py-1 rounded text-sm">
              {product.category}
            </span>
                    </div>
                    <p className="text-muted-foreground">{product.description}</p>
                    <Button onClick={handleAddToCart} size="lg" className="w-full md:w-auto">
                        Add to Cart
                    </Button>
                </div>
            </div>
        </div>
    )
}