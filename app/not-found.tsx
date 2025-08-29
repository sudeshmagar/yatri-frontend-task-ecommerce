import Link from "next/link"
import {Button} from "@/components/ui/button"
import {Home} from "lucide-react"

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-background">
            <div className="text-center">
                <div className="mb-8">
                    <h1 className="text-9xl font-bold text-primary">404</h1>
                    <h2 className="text-2xl font-semibold mt-4">Page Not Found</h2>
                    <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                        Sorry, we couldn't find the page you're looking for. The page might have been moved or doesn't
                        exist.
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

                {/* Optional: You can add a search form or popular products here */}
                <div className="mt-12 p-6 bg-muted rounded-lg max-w-md mx-auto">
                    <h3 className="font-semibold mb-4">Looking for something specific?</h3>
                    <p className="text-sm text-muted-foreground">
                        Try searching for products.
                    </p>
                </div>
            </div>
        </div>
    )
}