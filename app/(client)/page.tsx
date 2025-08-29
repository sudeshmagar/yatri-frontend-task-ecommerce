"use client"

import { useEffect, useState, useMemo } from "react"
import ProductCard from "@/components/product-card"
import { Product } from "@/lib/types"
import { Skeleton } from "@/components/ui/skeleton"
import {useSearch} from "@/app/context/search-context";
import {ProductsPagination} from "@/components/product-pagination";

const PRODUCTS_PER_PAGE = 8

export default function Home() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [currentPage, setCurrentPage] = useState(1)
    const { searchQuery } = useSearch()

    useEffect(() => {
        async function fetchProducts() {
            try {
                setLoading(true)
                const res = await fetch("https://fakestoreapi.com/products")
                if (!res.ok) throw new Error("Failed to fetch products")
                const data = await res.json()
                setProducts(data)
            } catch (err) {
                setError(err instanceof Error ? err.message : "An error occurred")
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    // Filter products based on search query
    const filteredProducts = useMemo(() => {
        if (!searchQuery) return products

        return products.filter(product =>
            product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
    }, [products, searchQuery])

    // Calculate pagination
    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE)
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
    const paginatedProducts = filteredProducts.slice(
        startIndex,
        startIndex + PRODUCTS_PER_PAGE
    )

    // Reset to first page when search query changes
    useEffect(() => {
        setCurrentPage(1)
    }, [searchQuery])

    const handlePageChange = (page: number) => {
        setCurrentPage(page)
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    if (loading) {
        return (
            <div className="container mx-auto py-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <div key={i} className="space-y-3">
                            <Skeleton className="h-48 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-6 w-1/3" />
                        </div>
                    ))}
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="container mx-auto py-8 text-center">
                <h1 className="text-2xl font-bold text-destructive mb-4">Error</h1>
                <p className="text-muted-foreground">{error}</p>
            </div>
        )
    }

    return (
        <div className="container mx-auto py-8">
            {/* Show search results info */}
            {searchQuery && (
                <div className="mb-6">
                    <p className="text-muted-foreground">
                        Showing {filteredProducts.length} results for "{searchQuery}"
                        {totalPages > 1 && ` (Page ${currentPage} of ${totalPages})`}
                    </p>
                </div>
            )}

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
                {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Show empty state if no products match search */}
            {filteredProducts.length === 0 && searchQuery && (
                <div className="text-center py-12">
                    <p className="text-muted-foreground">No products found matching your search.</p>
                </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <div className="flex justify-center mt-8">
                    <ProductsPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={handlePageChange}
                    />
                </div>
            )}
        </div>
    )
}