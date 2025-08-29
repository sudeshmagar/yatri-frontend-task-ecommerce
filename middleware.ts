import {withAuth} from "next-auth/middleware"
import {NextResponse} from "next/server";

export default withAuth(
    function middleware(req) {
        const { pathname } = req.nextUrl
        // If the user is not authenticated, redirect to the sign-in page
        if (!req.nextauth?.token) {
            const signinUrl = new URL('/signin', req.url);
            signinUrl.searchParams.set("callbackUrl", pathname);
            return NextResponse.redirect(signinUrl);
        }
    },
    {
        pages: {
            signIn: '/signin',
        }
    }
);

export const config = {
    matcher: ["/checkout", "/profile"],
}