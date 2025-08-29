import Link from "next/link"
import {Button} from "@/components/ui/button"
import {Home, Package} from "lucide-react"

export default function ProductNotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center">
                <div className="mb-8">
                    <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4"/>
                    <h1 className="text-3xl font-bold">Product Not Found</h1>
                    <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                        Sorry, we couldn't find the product you're looking for. It might have been removed or is
                        temporarily unavailable.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button asChild size="lg">
                        <Link href="/" className="flex items-center gap-2">
                            <Home className="h-4 w-4"/>
                            Go Home
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}