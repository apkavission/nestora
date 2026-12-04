
"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Download,
    Home,
    MapPin,
    ShieldCheck,
    Users,
} from "lucide-react";
import { properties } from "@/data/properties";

function ConfirmationContent() {
    const params = useSearchParams();

    const propertySlug = params.get("property") || "";
    const checkIn = params.get("checkIn") || "";
    const checkOut = params.get("checkOut") || "";
    const guests = params.get("guests") || "2";
    const total = Number(params.get("total") || 0);
    const reference = params.get("ref") || "NESTORA-DEMO";

    const property = properties.find(
        (item) => item.slug === propertySlug
    );

    if (!property || !checkIn || !checkOut) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f6] px-5 text-center dark:bg-[#171a18]">
                <h1 className="text-3xl font-semibold">
                    Booking details unavailable
                </h1>
                <p className="mt-3 text-sm text-stone-500">
                    We could not find the demonstration booking details.
                </p>
                <Link
                    href="/properties"
                    className="mt-7 rounded-full bg-[#173f35] px-7 py-3 text-sm font-semibold text-white"
                >
                    Explore properties
                </Link>
            </main>
        );
    }

    const formatDate = (value: string) => {
        const date = new Date(`${value}T00:00:00`);

        return date.toLocaleDateString("en-US", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const nights = Math.max(
        0,
        Math.round(
            (new Date(`${checkOut}T00:00:00`).getTime() -
                new Date(`${checkIn}T00:00:00`).getTime()) /
            86400000
        )
    );

    return (
        <main className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-[#171a18] dark:text-white">
            

            <div className="mx-auto max-w-4xl px-5 py-12 lg:py-16">

                <div className="text-center">
                    <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950">
                        <CheckCircle2
                            size={42}
                            className="text-emerald-600"
                        />
                    </div>

                    <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#b17d43]">
                        NESTORA reservations
                    </p>

                    <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                        Your journey starts here.
                    </h1>

                    <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-stone-500 dark:text-stone-400">
                        Your demonstration booking summary is ready.
                        Take a moment to review your stay details below.
                    </p>
                </div>

                <div className="mt-12 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm dark:border-stone-700 dark:bg-[#242824]">

                    <div className="bg-[#173f35] px-6 py-6 text-white md:px-9">
                        <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                            Booking reference
                        </p>

                        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                            <h2 className="text-xl font-semibold tracking-wide">
                                {reference}
                            </h2>

                            <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold">
                                Demo booking
                            </span>
                        </div>
                    </div>

                    <div className="p-6 md:p-9">

                        <div className="flex flex-col gap-5 sm:flex-row">
                            <div
                                className="h-52 w-full shrink-0 rounded-2xl bg-cover bg-center sm:h-36 sm:w-44"
                                style={{
                                    backgroundImage: `url(https://images.unsplash.com/${property.image}?auto=format&fit=crop&w=700&q=85)`,
                                }}
                            />

                            <div className="flex-1">
                                <p className="text-xs font-bold uppercase tracking-wider text-[#b17d43]">
                                    {property.category}
                                </p>

                                <h3 className="mt-2 text-xl font-semibold">
                                    {property.name}
                                </h3>

                                <p className="mt-2 flex items-center gap-2 text-sm text-stone-500 dark:text-stone-400">
                                    <MapPin size={15} />
                                    {property.location}
                                </p>

                                <p className="mt-4 text-sm text-stone-500 dark:text-stone-400">
                                    ${property.price} per night
                                </p>
                            </div>
                        </div>

                        <div className="my-8 border-t border-stone-200 dark:border-stone-700" />

                        <h3 className="text-lg font-semibold">
                            Your stay details
                        </h3>

                        <div className="mt-6 grid gap-6 sm:grid-cols-2">
                            <div className="flex items-start gap-3">
                                <CalendarDays className="mt-1 text-[#b17d43]" size={20} />
                                <div>
                                    <p className="text-xs text-stone-500">
                                        CHECK-IN
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {formatDate(checkIn)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <CalendarDays className="mt-1 text-[#b17d43]" size={20} />
                                <div>
                                    <p className="text-xs text-stone-500">
                                        CHECK-OUT
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {formatDate(checkOut)}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Users className="mt-1 text-[#b17d43]" size={20} />
                                <div>
                                    <p className="text-xs text-stone-500">
                                        GUESTS
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {guests} {guests === "1" ? "guest" : "guests"}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <Home className="mt-1 text-[#b17d43]" size={20} />
                                <div>
                                    <p className="text-xs text-stone-500">
                                        DURATION
                                    </p>
                                    <p className="mt-1 text-sm font-semibold">
                                        {nights} {nights === 1 ? "night" : "nights"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="my-8 border-t border-stone-200 dark:border-stone-700" />

                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <p className="text-sm text-stone-500">
                                    Demonstration total
                                </p>
                                <p className="mt-1 text-xs text-stone-400">
                                    Final price shown in checkout
                                </p>
                            </div>

                            <p className="text-3xl font-bold">
                                ${Number.isFinite(total) ? total : 0}
                            </p>
                        </div>

                        <div className="mt-7 rounded-2xl bg-[#faf9f6] p-5 dark:bg-[#171a18]">
                            <div className="flex items-start gap-3">
                                <ShieldCheck className="mt-0.5 text-[#b17d43]" size={21} />
                                <div>
                                    <p className="text-sm font-semibold">
                                        Demonstration confirmation
                                    </p>
                                    <p className="mt-2 text-xs leading-6 text-stone-500 dark:text-stone-400">
                                        This is a frontend portfolio demonstration.
                                        No actual reservation has been created, no property
                                        availability has been verified and no payment has
                                        been processed.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/properties"
                                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#173f35] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#245b4b]"
                            >
                                Explore more stays
                                <ArrowRight size={17} />
                            </Link>

                            <button
                                type="button"
                                onClick={() => window.print()}
                                className="flex items-center justify-center gap-2 rounded-full border border-stone-200 px-6 py-4 text-sm font-semibold transition hover:bg-stone-100 dark:border-stone-600 dark:hover:bg-stone-700"
                            >
                                <Download size={17} />
                                Print summary
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default function BookingConfirmationPage() {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-[#faf9f6] dark:bg-[#171a18]">
                    <p className="text-sm text-stone-500">
                        Loading confirmation...
                    </p>
                </main>
            }
        >
            <ConfirmationContent />
        </Suspense>
    );
}
