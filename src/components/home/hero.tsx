
"use client";

import { useEffect, useState } from "react";
import {
    Search,
    MapPin,
    CalendarDays,
    Users,
    ArrowRight,
    Sparkles,
} from "lucide-react";

export default function Hero() {
    const [destination, setDestination] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [guests, setGuests] = useState("2");

    const [today, setToday] = useState("");

    useEffect(() => {
        const currentDate = new Date();
        const localDate = [
            currentDate.getFullYear(),
            String(currentDate.getMonth() + 1).padStart(2, "0"),
            String(currentDate.getDate()).padStart(2, "0"),
        ].join("-");

        setToday(localDate);
    }, []);

    function handleSearch() {
        const params = new URLSearchParams();

        if (destination.trim()) params.set("destination", destination.trim());
        if (checkIn) params.set("checkIn", checkIn);
        if (checkOut) params.set("checkOut", checkOut);
        params.set("guests", guests);

        window.location.href = `/properties?${params.toString()}`;
    }

    return (
        <section className="hero-section relative isolate overflow-hidden bg-[#173f35]">

            {/* Animated Background */}
            <div
                className="hero-background absolute inset-0 -z-20 bg-cover bg-center"
                style={{
                    backgroundImage:
                        "url('https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=2200&q=85')",
                }}
            />

            {/* Premium Gradient Overlay */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#102c25]/95 via-[#102c25]/70 to-[#102c25]/25" />

            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102c25]/60 via-transparent to-[#102c25]/20" />

            {/* Decorative Light */}
            <div className="hero-glow absolute -right-32 top-20 -z-10 h-96 w-96 rounded-full bg-[#d6a66c]/15 blur-[100px]" />

            {/* Hero Content */}
            <div className="relative mx-auto flex min-h-[680px] max-w-7xl flex-col justify-center px-5 py-24 lg:min-h-[720px] lg:px-8">

                <div className="hero-content max-w-3xl">

                    {/* Eyebrow */}
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg backdrop-blur-md">
                        <Sparkles size={15} className="text-[#e3bc8c]" />
                        Curated stays. Unforgettable moments.
                    </div>

                    {/* Heading */}
                    <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-[82px]">
                        Find a place
                        <br />
                        <span className="font-serif italic font-normal text-[#e3bc8c]">
                            worth staying for.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
                        Discover exceptional homes, peaceful escapes and beautiful spaces
                        made for the way you love to travel.
                    </p>

                    {/* Explore Link */}
                    <a
                        href="/properties"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#e3bc8c] transition-all duration-300 hover:gap-4"
                    >
                        Explore our collection
                        <ArrowRight size={18} />
                    </a>
                </div>

                {/* Search Box */}
                <div className="hero-search mt-12 w-full max-w-5xl rounded-3xl border border-white/50 bg-white/95 p-3 shadow-2xl backdrop-blur-xl dark:border-stone-700 dark:bg-[#242824]/95 md:rounded-full md:p-2">

                    <div className="grid gap-1 md:grid-cols-[1.3fr_1fr_1fr_0.9fr_auto] md:items-center">

                        {/* Destination */}
                        <div className="flex min-w-0 items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-stone-100 dark:hover:bg-stone-800">
                            <MapPin className="shrink-0 text-[#b17d43]" size={22} />

                            <div className="min-w-0 flex-1">
                                <label htmlFor="destination" className="mb-1 block text-xs font-bold text-stone-800 dark:text-white">
                                    Destination
                                </label>

                                <input
                                    id="destination"
                                    type="text"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    placeholder="Where are you going?"
                                    className="w-full min-w-0 bg-transparent text-sm text-stone-700 outline-none placeholder:text-stone-400 dark:text-stone-200"
                                />
                            </div>
                        </div>

                        {/* Check In */}
                        <div className="flex items-center gap-3 rounded-2xl border-t border-stone-200 px-4 py-3 dark:border-stone-700 md:border-l md:border-t-0">
                            <CalendarDays className="shrink-0 text-[#b17d43]" size={21} />

                            <div className="min-w-0 flex-1">
                                <label htmlFor="checkin" className="mb-1 block text-xs font-bold text-stone-800 dark:text-white">
                                    Check in
                                </label>

                                <input
                                    id="checkin"
                                    type="date"
                                    min={today}
                                    value={checkIn}
                                    onChange={(e) => {
                                        setCheckIn(e.target.value);
                                        if (checkOut && e.target.value >= checkOut) {
                                            setCheckOut("");
                                        }
                                    }}
                                    className="w-full min-w-0 bg-transparent text-xs text-stone-500 outline-none dark:text-stone-300"
                                />
                            </div>
                        </div>

                        {/* Check Out */}
                        <div className="flex items-center gap-3 rounded-2xl border-t border-stone-200 px-4 py-3 dark:border-stone-700 md:border-l md:border-t-0">
                            <CalendarDays className="shrink-0 text-[#b17d43]" size={21} />

                            <div className="min-w-0 flex-1">
                                <label htmlFor="checkout" className="mb-1 block text-xs font-bold text-stone-800 dark:text-white">
                                    Check out
                                </label>

                                <input
                                    id="checkout"
                                    type="date"
                                    min={checkIn || today}
                                    value={checkOut}
                                    onChange={(e) => setCheckOut(e.target.value)}
                                    className="w-full min-w-0 bg-transparent text-xs text-stone-500 outline-none dark:text-stone-300"
                                />
                            </div>
                        </div>

                        {/* Guests */}
                        <div className="flex items-center gap-3 rounded-2xl border-t border-stone-200 px-4 py-3 dark:border-stone-700 md:border-l md:border-t-0">
                            <Users className="shrink-0 text-[#b17d43]" size={21} />

                            <div className="min-w-0 flex-1">
                                <label htmlFor="guests" className="mb-1 block text-xs font-bold text-stone-800 dark:text-white">
                                    Guests
                                </label>

                                <select
                                    id="guests"
                                    value={guests}
                                    onChange={(e) => setGuests(e.target.value)}
                                    className="w-full bg-transparent text-sm text-stone-600 outline-none dark:text-stone-300"
                                >
                                    <option value="1">1 guest</option>
                                    <option value="2">2 guests</option>
                                    <option value="3">3 guests</option>
                                    <option value="4">4 guests</option>
                                    <option value="5">5 guests</option>
                                    <option value="6">6 guests</option>
                                    <option value="7">7+ guests</option>
                                </select>
                            </div>
                        </div>

                        {/* Search Button */}
                        <div className="border-t border-stone-200 pt-2 dark:border-stone-700 md:border-0 md:pt-0">
                            <button
                                onClick={handleSearch}
                                className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#173f35] px-7 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#245b4b] hover:shadow-xl active:scale-95 md:w-auto"
                            >
                                <Search size={19} className="transition-transform duration-300 group-hover:rotate-12" />
                                Search
                            </button>
                        </div>

                    </div>
                </div>

                {/* Bottom Caption */}
                <div className="mt-6 flex items-center gap-2 text-xs tracking-wide text-white/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#e3bc8c]" />
                    Thoughtfully selected stays for every kind of journey.
                </div>

            </div>
        </section>
    );
}
