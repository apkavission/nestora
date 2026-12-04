
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    CreditCard,
    LockKeyhole,
    MapPin,
    ShieldCheck,
    Tag,
    Users,
    Wallet,
} from "lucide-react";
import { properties } from "@/data/properties";

function BookingContent() {
    const searchParams = useSearchParams();

    const slug = searchParams.get("property") || "";
    const checkIn = searchParams.get("checkIn") || "";
    const checkOut = searchParams.get("checkOut") || "";
    const initialGuests = Number(searchParams.get("guests") || 2);

    const property = properties.find((item) => item.slug === slug);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [specialRequest, setSpecialRequest] = useState("");

    const [coupon, setCoupon] = useState("");
    const [couponApplied, setCouponApplied] = useState(false);
    const [couponMessage, setCouponMessage] = useState("");

    const [paymentMethod, setPaymentMethod] = useState("card");
    const [reviewReady, setReviewReady] = useState(false);

    if (!property) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f6] px-5 text-center dark:bg-[#171a18]">
                <MapPin size={42} className="text-[#b17d43]" />
                <h1 className="mt-5 text-3xl font-semibold">
                    Booking not available
                </h1>
                <p className="mt-3 text-sm text-stone-500">
                    We could not find the selected property.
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

    const selectedProperty = property;

    const validDates =
        /^\d{4}-\d{2}-\d{2}$/.test(checkIn) &&
        /^\d{4}-\d{2}-\d{2}$/.test(checkOut) &&
        checkOut > checkIn;

    const nights = validDates
        ? Math.round(
            (new Date(`${checkOut}T00:00:00`).getTime() -
                new Date(`${checkIn}T00:00:00`).getTime()) /
            86400000
        )
        : 0;

    const guests = Number.isInteger(initialGuests)
        ? Math.min(Math.max(initialGuests, 1), property.guests)
        : 1;

    const subtotal = property.price * nights;
    const serviceFee = Math.round(subtotal * 0.1);

    const discount = couponApplied
        ? Math.round(subtotal * 0.1)
        : 0;

    const total = Math.max(0, subtotal + serviceFee - discount);

    function applyCoupon() {
        if (coupon.trim().toUpperCase() === "NESTORA10") {
            setCouponApplied(true);
            setCouponMessage("10% demo discount applied successfully.");
        } else {
            setCouponApplied(false);
            setCouponMessage("Invalid coupon. Try NESTORA10.");
        }
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!validDates) {
            alert("Please return to the property page and select valid dates.");
            return;
        }

        if (!name.trim() || !email.trim() || !phone.trim()) {
            alert("Please complete all required guest details.");
            return;
        }

        if (!email.includes("@")) {
            alert("Please enter a valid email address.");
            return;
        }

        if (phone.replace(/\D/g, "").length < 7) {
            alert("Please enter a valid phone number.");
            return;
        }

        const confirmationParams = new URLSearchParams({
            property: selectedProperty.slug,
            checkIn,
            checkOut,
            guests: String(guests),
            total: String(total),
            ref: `NEST-${Date.now().toString().slice(-8)}`,
        });

        window.location.href =
            `/booking/confirmation?${confirmationParams.toString()}`;
    }

    if (!validDates || nights <= 0) {
        return (
            <main className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-[#171a18] dark:text-white">
                
                <div className="mx-auto max-w-xl px-5 py-24 text-center">
                    <CalendarDays size={42} className="mx-auto text-[#b17d43]" />
                    <h1 className="mt-6 text-3xl font-semibold">
                        Select your travel dates
                    </h1>
                    <p className="mt-3 text-sm text-stone-500">
                        Please select valid check-in and check-out dates before continuing.
                    </p>
                    <Link
                        href={`/property/${property.slug}`}
                        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#173f35] px-7 py-3 text-sm font-semibold text-white"
                    >
                        <ArrowLeft size={17} />
                        Back to property
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-[#171a18] dark:text-white">
            

            <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">

                <Link
                    href={`/property/${property.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-stone-500 transition hover:text-[#b17d43]"
                >
                    <ArrowLeft size={16} />
                    Back to property
                </Link>

                {reviewReady ? (
                    <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm dark:border-stone-700 dark:bg-[#242824] md:p-12">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 dark:bg-emerald-950">
                            <CheckCircle2 size={34} className="text-emerald-600" />
                        </div>

                        <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-[#b17d43]">
                            Checkout review
                        </p>

                        <h1 className="mt-3 text-3xl font-semibold">
                            Your details are ready
                        </h1>

                        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-stone-500 dark:text-stone-400">
                            This is a demonstration checkout. Your details have been
                            reviewed locally, but no reservation or payment has been made.
                        </p>

                        <div className="mt-8 rounded-2xl bg-[#faf9f6] p-5 text-left dark:bg-[#171a18]">
                            <div className="flex justify-between gap-3">
                                <span className="text-sm text-stone-500">Property</span>
                                <span className="text-sm font-semibold">{property.name}</span>
                            </div>
                            <div className="mt-4 flex justify-between gap-3">
                                <span className="text-sm text-stone-500">Guest</span>
                                <span className="text-sm font-semibold">{name}</span>
                            </div>
                            <div className="mt-4 flex justify-between gap-3">
                                <span className="text-sm text-stone-500">Stay</span>
                                <span className="text-sm font-semibold">{nights} nights</span>
                            </div>
                            <div className="mt-4 flex justify-between gap-3">
                                <span className="text-sm text-stone-500">Total</span>
                                <span className="text-lg font-bold">${total}</span>
                            </div>
                        </div>

                        <button
                            onClick={() => setReviewReady(false)}
                            className="mt-8 rounded-full bg-[#173f35] px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-[#245b4b]"
                        >
                            Edit booking details
                        </button>

                        <Link
                            href="/properties"
                            className="mt-5 block text-sm font-semibold text-[#173f35] dark:text-[#e3bc8c]"
                        >
                            Explore more stays
                        </Link>
                    </div>
                ) : (
                    <>
                        <div className="mb-10 mt-8">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#b17d43]">
                                NESTORA reservations
                            </p>
                            <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                                Complete your booking
                            </h1>
                            <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
                                Just a few details before your next memorable stay.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="grid items-start gap-10 lg:grid-cols-[1fr_400px]"
                        >
                            <div className="space-y-7">

                                {/* Guest details */}
                                <section className="rounded-3xl border border-stone-200 bg-white p-6 dark:border-stone-700 dark:bg-[#242824] md:p-8">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5eee4] text-[#9c6e3b] dark:bg-[#3a3329]">
                                            <Users size={19} />
                                        </div>
                                        <div>
                                            <h2 className="text-xl font-semibold">
                                                Guest information
                                            </h2>
                                            <p className="mt-1 text-xs text-stone-500">
                                                Who will be staying?
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                                        <div className="sm:col-span-2">
                                            <label className="text-xs font-bold">
                                                FULL NAME *
                                            </label>
                                            <input
                                                required
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                placeholder="Enter your full name"
                                                className="mt-2 w-full rounded-xl border border-stone-200 bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#b17d43] dark:border-stone-600"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-xs font-bold">
                                                EMAIL ADDRESS *
                                            </label>
                                            <input
                                                required
                                                type="email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                placeholder="you@example.com"
                                                className="mt-2 w-full rounded-xl border border-stone-200 bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#b17d43] dark:border-stone-600"
                                            />
                                        </div>

                                        <div>
                                            <label className="text-xs font-bold">
                                                PHONE NUMBER *
                                            </label>
                                            <input
                                                required
                                                type="tel"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                placeholder="+1 234 567 890"
                                                className="mt-2 w-full rounded-xl border border-stone-200 bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#b17d43] dark:border-stone-600"
                                            />
                                        </div>

                                        <div className="sm:col-span-2">
                                            <label className="text-xs font-bold">
                                                SPECIAL REQUESTS (OPTIONAL)
                                            </label>
                                            <textarea
                                                value={specialRequest}
                                                onChange={(e) => setSpecialRequest(e.target.value)}
                                                rows={3}
                                                placeholder="Any preferences or requests for your stay?"
                                                className="mt-2 w-full resize-none rounded-xl border border-stone-200 bg-transparent px-4 py-3.5 text-sm outline-none transition focus:border-[#b17d43] dark:border-stone-600"
                                            />
                                        </div>
                                    </div>
                                </section>

                                {/* Stay details */}
                                <section className="rounded-3xl border border-stone-200 bg-white p-6 dark:border-stone-700 dark:bg-[#242824] md:p-8">
                                    <div className="flex items-center gap-3">
                                        <CalendarDays size={22} className="text-[#b17d43]" />
                                        <h2 className="text-xl font-semibold">
                                            Your stay
                                        </h2>
                                    </div>

                                    <div className="mt-7 grid gap-4 sm:grid-cols-3">
                                        <div className="rounded-xl bg-[#faf9f6] p-4 dark:bg-[#171a18]">
                                            <p className="text-xs text-stone-500">CHECK-IN</p>
                                            <p className="mt-2 text-sm font-semibold">{checkIn}</p>
                                        </div>

                                        <div className="rounded-xl bg-[#faf9f6] p-4 dark:bg-[#171a18]">
                                            <p className="text-xs text-stone-500">CHECK-OUT</p>
                                            <p className="mt-2 text-sm font-semibold">{checkOut}</p>
                                        </div>

                                        <div className="rounded-xl bg-[#faf9f6] p-4 dark:bg-[#171a18]">
                                            <p className="text-xs text-stone-500">GUESTS</p>
                                            <p className="mt-2 text-sm font-semibold">
                                                {guests} {guests === 1 ? "guest" : "guests"}
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-5 text-xs text-stone-500">
                                        {nights} nights at {property.name}
                                    </p>
                                </section>

                                {/* Payment selection */}
                                <section className="rounded-3xl border border-stone-200 bg-white p-6 dark:border-stone-700 dark:bg-[#242824] md:p-8">
                                    <div className="flex items-center gap-3">
                                        <CreditCard size={22} className="text-[#b17d43]" />
                                        <div>
                                            <h2 className="text-xl font-semibold">
                                                Payment preference
                                            </h2>
                                            <p className="mt-1 text-xs text-stone-500">
                                                Choose a demonstration payment option.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-7 space-y-3">
                                        {[
                                            {
                                                id: "card",
                                                title: "Credit or debit card",
                                                description: "Visa, Mastercard and more",
                                                icon: CreditCard,
                                            },
                                            {
                                                id: "wallet",
                                                title: "Digital wallet",
                                                description: "Wallet payment interface",
                                                icon: Wallet,
                                            },
                                            {
                                                id: "property",
                                                title: "Pay at property",
                                                description: "Payment preference for your stay",
                                                icon: ShieldCheck,
                                            },
                                        ].map((method) => {
                                            const Icon = method.icon;

                                            return (
                                                <button
                                                    type="button"
                                                    key={method.id}
                                                    onClick={() => setPaymentMethod(method.id)}
                                                    className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${paymentMethod === method.id
                                                        ? "border-[#b17d43] bg-[#b17d43]/5"
                                                        : "border-stone-200 hover:border-stone-400 dark:border-stone-600"
                                                        }`}
                                                >
                                                    <Icon size={22} className="text-[#b17d43]" />

                                                    <div className="flex-1">
                                                        <p className="text-sm font-semibold">
                                                            {method.title}
                                                        </p>
                                                        <p className="mt-1 text-xs text-stone-500">
                                                            {method.description}
                                                        </p>
                                                    </div>

                                                    <span className={`h-4 w-4 rounded-full border-2 ${paymentMethod === method.id
                                                        ? "border-[#b17d43] bg-[#b17d43] ring-2 ring-[#b17d43]/20"
                                                        : "border-stone-400"
                                                        }`} />
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <p className="mt-5 flex items-center gap-2 text-xs text-stone-500">
                                        <LockKeyhole size={15} />
                                        Demo only. No payment details are collected or charged.
                                    </p>
                                </section>
                            </div>

                            {/* Booking summary */}
                            <aside className="lg:sticky lg:top-28">
                                <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-700 dark:bg-[#242824]">

                                    <div className="flex gap-4">
                                        <div
                                            className="h-28 w-28 shrink-0 rounded-2xl bg-cover bg-center"
                                            style={{
                                                backgroundImage: `url(https://images.unsplash.com/${property.image}?auto=format&fit=crop&w=500&q=85)`,
                                            }}
                                        />

                                        <div className="min-w-0">
                                            <p className="text-xs font-bold uppercase tracking-wider text-[#b17d43]">
                                                {property.category}
                                            </p>
                                            <h3 className="mt-2 font-semibold leading-snug">
                                                {property.name}
                                            </h3>
                                            <p className="mt-2 flex items-center gap-1 text-xs text-stone-500">
                                                <MapPin size={13} />
                                                {property.location}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="my-6 border-t border-stone-200 dark:border-stone-700" />

                                    <h3 className="text-lg font-semibold">
                                        Price details
                                    </h3>

                                    <div className="mt-5 space-y-4 text-sm">
                                        <div className="flex justify-between gap-3">
                                            <span className="text-stone-500">
                                                ${property.price} × {nights} nights
                                            </span>
                                            <span>${subtotal}</span>
                                        </div>

                                        <div className="flex justify-between">
                                            <span className="text-stone-500">Service fee</span>
                                            <span>${serviceFee}</span>
                                        </div>

                                        {discount > 0 && (
                                            <div className="flex justify-between text-emerald-600">
                                                <span>Coupon discount</span>
                                                <span>-${discount}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Coupon */}
                                    <div className="mt-6 border-t border-stone-200 pt-5 dark:border-stone-700">
                                        <label className="flex items-center gap-2 text-sm font-semibold">
                                            <Tag size={16} className="text-[#b17d43]" />
                                            Have a coupon?
                                        </label>

                                        <div className="mt-3 flex gap-2">
                                            <input
                                                value={coupon}
                                                onChange={(e) => {
                                                    setCoupon(e.target.value);
                                                    setCouponApplied(false);
                                                    setCouponMessage("");
                                                }}
                                                placeholder="Enter coupon"
                                                className="min-w-0 flex-1 rounded-xl border border-stone-200 bg-transparent px-3 py-3 text-xs outline-none focus:border-[#b17d43] dark:border-stone-600"
                                            />

                                            <button
                                                type="button"
                                                onClick={applyCoupon}
                                                className="rounded-xl bg-[#173f35] px-4 text-xs font-semibold text-white transition hover:bg-[#245b4b]"
                                            >
                                                Apply
                                            </button>
                                        </div>

                                        {couponMessage && (
                                            <p className={`mt-2 text-xs ${couponApplied
                                                ? "text-emerald-600"
                                                : "text-red-500"
                                                }`}>
                                                {couponMessage}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-6 flex justify-between border-t border-stone-200 pt-5 text-base font-bold dark:border-stone-700">
                                        <span>Total</span>
                                        <span>${total}</span>
                                    </div>

                                    <button
                                        type="submit"
                                        className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#173f35] py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#245b4b]"
                                    >
                                        Review booking
                                        <ArrowRight size={18} />
                                    </button>

                                    <p className="mt-4 text-center text-xs leading-6 text-stone-500">
                                        You will be able to review your details before any real booking is confirmed.
                                    </p>

                                    <div className="mt-6 flex items-center gap-2 border-t border-stone-200 pt-5 text-xs text-stone-500 dark:border-stone-700">
                                        <ShieldCheck size={17} className="text-[#b17d43]" />
                                        Secure checkout experience
                                    </div>
                                </div>
                            </aside>
                        </form>
                    </>
                )}
            </div>
        </main>
    );
}

export default function BookingPage() {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-[#faf9f6] dark:bg-[#171a18]">
                    <p className="text-sm text-stone-500">
                        Loading checkout...
                    </p>
                </main>
            }
        >
            <BookingContent />
        </Suspense>
    );
}
