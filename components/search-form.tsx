"use client"

import { Search } from "lucide-react"
import { Label } from "@/components/ui/label"
import {
    SidebarGroup,
    SidebarGroupContent,
    SidebarInput,
} from "@/components/ui/sidebar"
import {useSearch} from "@/app/context/search-context";

interface SearchFormProps extends React.ComponentProps<"form"> {
    placeholder?: string
}

export function SearchForm({ placeholder = "Search products...", ...props }: SearchFormProps) {
    const { searchQuery, setSearchQuery } = useSearch()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchQuery(e.target.value)
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault() // Prevent form submission
    }

    return (
        <form {...props} onSubmit={handleSubmit} className="w-full max-w-md">
            <SidebarGroup className="py-0">
                <SidebarGroupContent className="relative">
                    <Label htmlFor="search" className="sr-only">
                        Search
                    </Label>
                    <SidebarInput
                        id="search"
                        placeholder={placeholder}
                        className="pl-8 w-full"
                        value={searchQuery}
                        onChange={handleChange}
                    />
                    <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
                </SidebarGroupContent>
            </SidebarGroup>
        </form>
    )
}