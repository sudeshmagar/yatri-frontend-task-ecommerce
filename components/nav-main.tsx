"use client"

import {type LucideIcon} from "lucide-react"

import {SidebarGroup, SidebarMenu, SidebarMenuBadge, SidebarMenuButton, SidebarMenuItem,} from "@/components/ui/sidebar"
import {usePathname} from "next/navigation";
import {Session} from "next-auth";
import Link from "next/link";
import {useSelector} from "react-redux";
import {RootState} from "@/lib/store";

export function NavMain({
                            items, session
                        }: {
    items: {
        title: string
        url: string
        icon?: LucideIcon
        isActive?: boolean
        items?: {
            title: string
            url: string
        }[]
    }[],
    session: Session | null
}) {
    const pathname = usePathname();
    const {totalItems} = useSelector((state: RootState) => state.cart)

    const filteredItems = items.filter(item => {
        return !(item.url === '/checkout' && !session);

    })
    return (
        <SidebarGroup>
            <SidebarMenu>
                {filteredItems.map((item) => (
                    <SidebarMenuItem key={item.url}>
                        <SidebarMenuButton asChild tooltip={item.title} isActive={pathname === item.url}>
                            <Link href={item.url}>
                                {item.icon && <item.icon/>}
                                <span>{item.title}</span>
                            </Link>
                        </SidebarMenuButton>
                        {item.url === '/cart' && totalItems > 0 && (
                            <SidebarMenuBadge>
                                {totalItems > 99 ? '99+' : totalItems}
                            </SidebarMenuBadge>
                        )}
                    </SidebarMenuItem>
                ))}
            </SidebarMenu>
        </SidebarGroup>
    )
}
