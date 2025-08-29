"use client";

import React from "react";
import {Provider} from "react-redux";
import {PersistGate} from "redux-persist/integration/react";
import {persistor, store} from "@/lib/store";
import {SessionProvider} from "next-auth/react";
import {Toaster} from "@/components/ui/sonner";
import {ThemeProvider} from "@/components/theme-provider";
import {SearchProvider} from "@/app/context/search-context";

export default function RootProvider({children}: { children: React.ReactNode }) {
    return (

        <SessionProvider>
            <Provider store={store}>
                <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
                    <SearchProvider>
                        <PersistGate persistor={persistor} loading={null}>
                            {children}
                            <Toaster/>
                        </PersistGate>
                    </SearchProvider>
                </ThemeProvider>
            </Provider>
        </SessionProvider>

    )
}