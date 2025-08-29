// components/product-card.tsx
import { Product } from "@/lib/types"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useDispatch } from "react-redux"
import { addToCart } from "@/slices/cart-slice"
import { toast } from "sonner"

interface ProductCardProps {
    product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
    const dispatch = useDispatch()

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()

        const cartItem = {
            ...product,
            quantity: 1,
        }

        dispatch(addToCart(cartItem))
        toast.success("Added to cart!")
    }

    return (
        <Link href={`/products/${product.id}`}>
            <Card className="h-full overflow-hidden transition-all hover:shadow-lg">
                <CardHeader className="p-0">
                    <div className="aspect-square relative overflow-hidden">
                        <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-contain p-4"
                        />
                    </div>
                </CardHeader>
                <CardContent className="p-4">
                    <h3 className="font-semibold line-clamp-2 mb-2">{product.title}</h3>
                    <p className="text-2xl font-bold text-primary dark:text-secondary">${product.price}</p>
                    <p className="text-sm text-muted-foreground capitalize">{product.category}</p>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                    <Button onClick={handleAddToCart} className="w-full dark:bg-secondary">
                        Add to Cart
                    </Button>
                </CardFooter>
            </Card>
        </Link>
    )
}