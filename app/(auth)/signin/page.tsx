"use client";

import {useRouter, useSearchParams} from "next/navigation";
import {LoginForm} from "@/components/login-form";
import Image from "next/image";
import {useSession} from "next-auth/react";
import {useEffect} from "react";
import {Card, CardContent, CardHeader} from "@/components/ui/card";
import {Skeleton} from "@/components/ui/skeleton";

export default function SignInPage() {

    const {data: session, status} = useSession();
    const router = useRouter();
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || "/";

    useEffect(() => {
        if (status === "authenticated" && session) {
            router.push(callbackUrl);
        }
    }, [session, status, router, callbackUrl])

    if (status === "loading"){
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Card className="w-full max-w-md">
                    <CardHeader className="text-center">
                        <Skeleton className="h-8 w-3/4 mx-auto" />
                        <Skeleton className="h-4 w-full mt-2" />
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <Skeleton className="h-10 w-full" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (status === "authenticated") {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Card className="w-full max-w-md text-center">
                    <CardContent className="pt-6">
                        <p>Redirecting you to your destination...</p>
                    </CardContent>
                </Card>
            </div>
        )
    }

    return(
        <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="flex w-full max-w-sm flex-col gap-6">
                <a href="/" className="flex items-center gap-2 self-center font-medium">
                    <div className=" text-primary-foreground flex size-6 items-center justify-center rounded-md">
                        <Image src={"/logo.png"} alt={"Logo"} width={64} height={24} />
                    </div>
                    Yatri Ecom
                </a>
                <LoginForm />
            </div>
        </div>
    )
}