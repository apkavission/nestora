
import Link from "next/link";
import { ArrowLeft, Compass, House } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex min-h-[80vh] items-center justify-center bg-[#faf9f6] px-5 py-20 text-center text-[#171a18] dark:bg-[#171a18] dark:text-white">
            <div className="max-w-xl">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#173f35] text-[#f4b860]">
                    <Compass size={38} strokeWidth={1.5} />
                </div>
                <p className="mt-8 text-sm font-semibold uppercase tracking-[0.25em] text-[#b17d43]">
                    Error 404
                </p>
                <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">
                    Lost your way?
                </h1>
                <p className="mx-auto mt-5 max-w-md leading-7 text-stone-600 dark:text-stone-400">
                    It looks like this page does not exist or may have moved. Let’s get
                    you back to discovering beautiful stays.
                </p>
                <div className="mt-9 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 rounded-full bg-[#173f35] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#245548]"
                    >
                        <House size={17} /> Back home
                    </Link>
                    <Link
                        href="/properties"
                        className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-7 py-3.5 text-sm font-semibold hover:border-[#b17d43] dark:border-stone-700"
                    >
                        <ArrowLeft size={17} /> Explore stays
                    </Link>
                </div>
            </div>
        </main>
    );
}
