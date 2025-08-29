// app/(client)/profile/page.tsx
"use client"

import {signOut, useSession} from "next-auth/react"
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card"
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar"
import {Button} from "@/components/ui/button"
import {Badge} from "@/components/ui/badge"
import {Separator} from "@/components/ui/separator"
import {Skeleton} from "@/components/ui/skeleton"
import {Calendar, LogOut, Mail, Phone, Shield, User} from "lucide-react"
import {useRouter} from "next/navigation"

export default function ProfilePage() {
    const {data: session, status} = useSession()
    const router = useRouter()

    const handleSignOut = async () => {
        await signOut({redirect: false})
        router.push("/")
    }

    const handleEditProfile = () => {
        // Add edit profile functionality
        console.log("Edit profile clicked")
    }

    if (status === "loading") {
        return (
            <div className="container mx-auto py-8">
                <div className="max-w-4xl mx-auto space-y-6">
                    <Skeleton className="h-12 w-64"/>
                    <Card>
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-6">
                                <Skeleton className="h-24 w-24 rounded-full"/>
                                <div className="space-y-3">
                                    <Skeleton className="h-8 w-48"/>
                                    <Skeleton className="h-4 w-32"/>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        )
    }

    return (
        // <ProtectedRoute>
        <div className="container mx-auto py-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
                        <p className="text-muted-foreground mt-2">
                            Manage your account settings and preferences
                        </p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-3">
                    <div className="md:col-span-1">
                        <Card className="h-full">
                            <CardContent className="pt-6">
                                <div className="flex flex-col items-center text-center space-y-4">
                                    <Avatar className="h-24 w-24 border-4 border-background">
                                        {session?.user?.image ? (
                                            <AvatarImage src={session.user.image} alt={session.user.name || "User"}/>
                                        ) : null}
                                        <AvatarFallback className="text-2xl font-semibold">
                                            {session?.user?.name?.split(' ').map(n => n[0]).join('').toUpperCase() || "U"}
                                        </AvatarFallback>
                                    </Avatar>

                                    <div className="space-y-1">
                                        <h2 className="text-xl font-semibold">{session?.user?.name}</h2>
                                        <p className="text-muted-foreground text-sm">{session?.user?.email}</p>
                                    </div>

                                    <Badge variant="secondary" className="gap-1">
                                        <Shield className="h-3 w-3"/>
                                        Verified Account
                                    </Badge>

                                    <div className="w-full pt-4">
                                        <Separator className="my-4"/>
                                        <div className="grid grid-cols-3 gap-4 text-center">
                                            <div>
                                                <div className="text-2xl font-bold">12</div>
                                                <div className="text-xs text-muted-foreground">Orders</div>
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold">5</div>
                                                <div className="text-xs text-muted-foreground">Wishlist</div>
                                            </div>
                                            <div>
                                                <div className="text-2xl font-bold">2</div>
                                                <div className="text-xs text-muted-foreground">Years</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <User className="h-5 w-5"/>
                                    Personal Information
                                </CardTitle>
                                <CardDescription>
                                    Your personal details and contact information
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Full Name</label>
                                        <p className="text-sm">{session?.user?.name || "Not provided"}</p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Email
                                            Address</label>
                                        <p className="text-sm flex items-center gap-2">
                                            <Mail className="h-4 w-4"/>
                                            {session?.user?.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid gap-4 md:grid-cols-2">
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Phone
                                            Number</label>
                                        <p className="text-sm flex items-center gap-2">
                                            <Phone className="h-4 w-4"/>
                                            +977 9812345678
                                        </p>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-muted-foreground">Member
                                            Since</label>
                                        <p className="text-sm flex items-center gap-2">
                                            <Calendar className="h-4 w-4"/>
                                            January 2024
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="border-destructive/20">
                            <CardHeader>
                                <CardTitle className="text-destructive">Danger Zone</CardTitle>
                                <CardDescription>
                                    Permanent actions that cannot be undone
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button
                                    variant="outline"
                                    className="text-destructive border-destructive/50 hover:bg-destructive/10 hover:text-destructive w-full gap-2"
                                    onClick={handleSignOut}
                                >
                                    <LogOut className="h-4 w-4"/>
                                    Sign Out
                                </Button>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}