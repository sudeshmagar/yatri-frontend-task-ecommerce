import {cn} from "@/lib/utils"
import {Button} from "@/components/ui/button"
import {Card, CardContent, CardDescription, CardHeader, CardTitle,} from "@/components/ui/card"
import {signIn} from "next-auth/react";
import {useSearchParams} from "next/navigation";

export function LoginForm({
                              className,
                              ...props
                          }: React.ComponentProps<"div">) {
    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get("callbackUrl") || '/';
    return (
        <div className={cn("flex flex-col gap-6", className)} {...props}>
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-xl">Welcome back</CardTitle>
                    <CardDescription>
                        Login with your Google or Github account
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form>
                        <div className="grid gap-6">
                            <div className="flex flex-col gap-4">
                                <Button type="button" variant="outline" className="w-full bg-primary text-primary-foreground"
                                        onClick={() => signIn("google", {callbackUrl})}>
                                    Login with Google
                                </Button>
                                <Button type="button" variant="outline" className="w-full bg-secondary text-secondary-foreground"
                                        onClick={() => signIn("github", {callbackUrl})}>
                                    Login with Github
                                </Button>
                            </div>
                        </div>
                    </form>
                </CardContent>
            </Card>

        </div>
    )
}
