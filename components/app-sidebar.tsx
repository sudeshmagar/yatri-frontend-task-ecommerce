"use client"

import * as React from "react"
import {CreditCard, Home, LogIn, Search, ShoppingCart,} from "lucide-react"

import {NavMain} from "@/components/nav-main"
import {NavUser} from "@/components/nav-user"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader, SidebarMenu, SidebarMenuButton,
    SidebarMenuItem,
    SidebarRail,
} from "@/components/ui/sidebar"
import {useSession} from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

const data = {
    navMain: [
        {
            title: "Shop",
            url: "/",
            icon: Home,
        },
        {
            title: "Cart",
            url: "/cart",
            icon: ShoppingCart,
        },
        {
            title: "Checkout",
            url: "/checkout",
            icon: CreditCard,
        },
    ],
}

export function AppSidebar({...props}: React.ComponentProps<typeof Sidebar>) {
    const {data: session} = useSession();
    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <Link href="/" className="flex items-center space-x-2">
                    <Image src={"/logo.png"} alt={"Logo"} width={32} height={32} className="h-4 w-8"/>
                    <span className="hidden font-bold sm:inline">Yatri Ecom</span>
                </Link>
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} session={session} />
            </SidebarContent>
            <SidebarFooter>
                {session ? (
                    <NavUser user={{
                        name: session?.user?.name || "Guest",
                        email: session?.user?.email || "",
                        avatar: session?.user?.image || "/avatars/placeholder.png",
                    }}/>
                ): (
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton asChild>
                                <Link href="/signin">
                                    <LogIn className="h-4 w-4" />
                                    <span>Sign In</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                )}

            </SidebarFooter>
            <SidebarRail/>
        </Sidebar>
    )
}
