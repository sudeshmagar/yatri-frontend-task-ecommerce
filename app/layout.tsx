import type {Metadata} from "next";
import {Barlow} from "next/font/google";
import "./globals.css";
import RootProvider from "@/components/root-provider";
import {SidebarInset, SidebarProvider, SidebarTrigger} from "@/components/ui/sidebar";
import {Separator} from "@/components/ui/separator";
import {SearchForm} from "@/components/search-form";
import {AppSidebar} from "@/components/app-sidebar";
import {ModeToggle} from "@/components/ui/mode-toggle";


const barlow = Barlow({
    variable: "--font-barlow",
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
    title: "Yatri E-commerce Store",
    description: "Mini E-commerce Store for Yatri Design Studio",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning={true}>
        <body
            className={`${barlow.variable}  antialiased`}
        >

        <RootProvider>
            <SidebarProvider>
                <AppSidebar/>
                <SidebarInset>
                    <header className="w-full bg-background sticky top-0 z-50 flex h-14 shrink-0 items-center border-b">
                        <SidebarTrigger className={"p-6"}/>
                        <Separator orientation="vertical" className="h-6"/>
                        <div className="w-full flex justify-between items-center p-4">
                            <SearchForm/>
                            <ModeToggle/>
                        </div>

                    </header>

                    <main className="w-full flex flex-1 flex-col gap-4 p-4">
                        {children}
                    </main>
                </SidebarInset>

            </SidebarProvider>
        </RootProvider>


        </body>
        </html>
    );
}
