
"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { getDemoSession, requestAuthentication } from "@/lib/nestora-auth";

export default function AuthGate({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [authenticated, setAuthenticated] = useState(false);
    const [checked, setChecked] = useState(false);

    useEffect(() => {
        const sync = () => {
            setAuthenticated(Boolean(getDemoSession()));
            setChecked(true);
        };

        sync();

        window.addEventListener("nestora:auth-changed", sync);

        return () => {
            window.removeEventListener("nestora:auth-changed", sync);
        };
    }, []);

    useEffect(() => {
        if (checked && !authenticated) {
            const redirectTo = searchParams.size
                ? `${pathname}?${searchParams.toString()}`
                : pathname;

            const timer = window.setTimeout(() => {
                requestAuthentication({ redirectTo });
            }, 0);

            return () => window.clearTimeout(timer);
        }
    }, [checked, authenticated, pathname, searchParams]);

    if (!checked || !authenticated) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center bg-[#faf9f6] px-5 text-center dark:bg-[#171a18]">
                <div>
                    <h1 className="text-2xl font-semibold">Sign in required</h1>
                    <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
                        Please sign in to access your NESTORA account.
                    </p>
                    <button
                        type="button"
                        onClick={() =>
                            requestAuthentication({
                                redirectTo: pathname,
                            })
                        }
                        className="mt-6 rounded-full bg-[#173f35] px-7 py-3 text-sm font-semibold text-white dark:bg-[#f4b860] dark:text-[#173f35]"
                    >
                        Sign in to continue
                    </button>
                </div>
            </main>
        );
    }

    return <>{children}</>;
}
