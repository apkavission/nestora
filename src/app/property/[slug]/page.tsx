
"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    Bath,
    BedDouble,
    ChevronLeft,
    Heart,
    MapPin,
    Share2,
    ShieldCheck,
    Star,
    Users,
    Wifi,
    Waves,
    Car,
    Coffee,
    Dumbbell,
    Sparkles,
    X,
} from "lucide-react";
import { properties } from "@/data/properties";

const extraImages = [
    "photo-1600607687939-ce8a6c25118c",
    "photo-1600210492486-724fe5c67fb0",
    "photo-1600566753086-00f18fb6b3ea",
    "photo-1600607687920-4e2a09cf159d",
];

const amenities = [
    { name: "Free Wi-Fi", icon: Wifi },
    { name: "Swimming pool", icon: Waves },
    { name: "Free parking", icon: Car },
    { name: "Coffee maker", icon: Coffee },
    { name: "Fitness area", icon: Dumbbell },
    { name: "Premium interiors", icon: Sparkles },
];

function PropertyDetailContent() {
    const params = useParams<{ slug: string }>();
    const property = properties.find((item) => item.slug === params.slug);

    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [guests, setGuests] = useState(2);
    const [favorite, setFavorite] = useState(false);
    const [showGallery, setShowGallery] = useState(false);

    const galleryImages = property
        ? [property.image, ...extraImages]
        : [];

    if (!property) {
        return (
            <main className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f6] px-5 text-center dark:bg-[#171a18]">
                <MapPin size={40} className="text-[#b17d43]" />
                <h1 className="mt-5 text-3xl font-semibold">
                    Property not found
                </h1>
                <p className="mt-3 text-sm text-stone-500">
                    This property may no longer be available.
                </p>
                <Link
                    href="/properties"
                    className="mt-7 rounded-full bg-[#173f35] px-7 py-3 text-sm font-semibold text-white"
                >
                    Explore other stays
                </Link>
            </main>
        );
    }

    const selectedProperty = property;

    const today = new Date().toISOString().split("T")[0];

    const validDates =
        checkIn &&
        checkOut &&
        checkOut > checkIn;

    const nights = validDates
        ? Math.round(
            (new Date(`${checkOut}T00:00:00`).getTime() -
                new Date(`${checkIn}T00:00:00`).getTime()) /
            (1000 * 60 * 60 * 24)
        )
        : 0;

    const subtotal = property.price * nights;
    const serviceFee = Math.round(subtotal * 0.1);
    const total = subtotal + serviceFee;

    function handleBooking() {
        if (!validDates) {
            alert("Please select valid check-in and check-out dates.");
            return;
        }

        if (guests > selectedProperty.guests) {
            alert(
                `This property accommodates up to ${selectedProperty.guests} guests.`
            );
            return;
        }

        const bookingParams = new URLSearchParams({
            property: selectedProperty.slug,
            checkIn,
            checkOut,
            guests: String(guests),
        });

        window.location.href = `/booking?${bookingParams.toString()}`;
    }

    return (
        <main className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-[#171a18] dark:text-white">


            <div className="mx-auto max-w-7xl px-5 py-9 lg:px-8">

                {/* Breadcrumb */}
                <Link
                    href="/properties"
                    className="inline-flex items-center gap-2 text-sm text-stone-500 transition hover:text-[#b17d43] dark:text-stone-400"
                >
                    <ArrowLeft size={16} />
                    Back to stays
                </Link>

                {/* Property Title */}
                <div className="mb-7 mt-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b17d43]">
                            {property.category} · Featured stay
                        </span>

                        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-5xl">
                            {property.name}
                        </h1>

                        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-stone-500 dark:text-stone-400">
                            <span className="flex items-center gap-1">
                                <MapPin size={16} />
                                {property.location}
                            </span>

                            <span className="flex items-center gap-1">
                                <Star size={16} fill="#D6A66C" className="text-[#D6A66C]" />
                                {property.rating} · {property.reviews} reviews
                            </span>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <button
                            onClick={() => setFavorite(!favorite)}
                            className="flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-sm font-medium transition hover:border-red-300 hover:text-red-500 dark:border-stone-700"
                        >
                            <Heart
                                size={17}
                                fill={favorite ? "currentColor" : "none"}
                                className={favorite ? "text-red-500" : ""}
                            />
                            Save
                        </button>

                        <button
                            onClick={() => {
                                if (navigator.share) {
                                    navigator.share({
                                        title: property.name,
                                        url: window.location.href,
                                    });
                                } else {
                                    navigator.clipboard.writeText(window.location.href);
                                    alert("Property link copied!");
                                }
                            }}
                            className="flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-sm font-medium transition hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-stone-800"
                        >
                            <Share2 size={17} />
                            Share
                        </button>
                    </div>
                </div>

                {/* Photo Gallery */}
                <div className="relative grid h-[450px] grid-cols-1 gap-3 overflow-hidden rounded-3xl md:grid-cols-4 md:grid-rows-2">

                    <div
                        className="relative cursor-pointer overflow-hidden md:col-span-2 md:row-span-2"
                        onClick={() => setShowGallery(true)}
                    >
                        <div
                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                            style={{
                                backgroundImage: `url(https://images.unsplash.com/${galleryImages[0]}?auto=format&fit=crop&w=1400&q=90)`,
                            }}
                        />
                    </div>

                    {galleryImages.slice(1).map((image, index) => (
                        <div
                            key={image}
                            onClick={() => setShowGallery(true)}
                            className={`relative hidden cursor-pointer overflow-hidden md:block ${index === 1 ? "rounded-tr-3xl" : ""
                                } ${index === 3 ? "rounded-br-3xl" : ""}`}
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-110"
                                style={{
                                    backgroundImage: `url(https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=85)`,
                                }}
                            />
                        </div>
                    ))}

                    <button
                        onClick={() => setShowGallery(true)}
                        className="absolute bottom-5 right-5 flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-stone-900 shadow-lg transition hover:scale-105"
                    >
                        View all photos
                        <ArrowUpRight size={16} />
                    </button>
                </div>

                {/* Gallery Modal */}
                {showGallery && (
                    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/95 p-5">
                        <div className="mx-auto max-w-5xl">
                            <div className="mb-6 flex items-center justify-between">
                                <p className="text-sm font-semibold text-white">
                                    {property.name} · Photos
                                </p>

                                <button
                                    onClick={() => setShowGallery(false)}
                                    aria-label="Close gallery"
                                    className="rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                {galleryImages.map((image) => (
                                    <div
                                        key={image}
                                        className="aspect-[4/3] rounded-xl bg-cover bg-center"
                                        style={{
                                            backgroundImage: `url(https://images.unsplash.com/${image}?auto=format&fit=crop&w=1200&q=90)`,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Main Details + Booking */}
                <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">

                    {/* Left Content */}
                    <div>

                        <div className="flex flex-col justify-between gap-5 border-b border-stone-200 pb-8 dark:border-stone-700 sm:flex-row sm:items-center">
                            <div>
                                <h2 className="text-2xl font-semibold">
                                    A beautiful stay in {property.location}
                                </h2>

                                <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                                    {property.guests} guests · {property.bedrooms} bedrooms ·{" "}
                                    {property.bathrooms} bathrooms
                                </p>
                            </div>

                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#173f35] text-2xl font-bold text-white">
                                N
                            </div>
                        </div>

                        {/* Highlights */}
                        <div className="grid gap-6 border-b border-stone-200 py-8 dark:border-stone-700 sm:grid-cols-3">
                            <div className="flex items-center gap-3">
                                <Star size={24} className="text-[#b17d43]" />
                                <div>
                                    <p className="text-sm font-semibold">Highly rated</p>
                                    <p className="text-xs text-stone-500">Guest experience</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <ShieldCheck size={24} className="text-[#b17d43]" />
                                <div>
                                    <p className="text-sm font-semibold">Quality stay</p>
                                    <p className="text-xs text-stone-500">Curated property</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <Sparkles size={24} className="text-[#b17d43]" />
                                <div>
                                    <p className="text-sm font-semibold">Special spaces</p>
                                    <p className="text-xs text-stone-500">Memorable escapes</p>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="border-b border-stone-200 py-8 dark:border-stone-700">
                            <h2 className="text-xl font-semibold">
                                About this place
                            </h2>

                            <p className="mt-4 text-sm leading-8 text-stone-600 dark:text-stone-400">
                                Discover a thoughtfully presented accommodation in{" "}
                                {property.location}. Designed for comfort, relaxation
                                and memorable travel experiences, this property offers
                                a beautiful setting for your next getaway.
                            </p>

                            <p className="mt-3 text-sm leading-8 text-stone-600 dark:text-stone-400">
                                Enjoy comfortable spaces, beautiful surroundings and
                                an inviting atmosphere. Whether you are travelling
                                with family, friends or as a couple, make your stay
                                part of an unforgettable journey.
                            </p>
                        </div>

                        {/* Amenities */}
                        <div className="border-b border-stone-200 py-8 dark:border-stone-700">
                            <h2 className="text-xl font-semibold">
                                What this place offers
                            </h2>

                            <div className="mt-7 grid gap-6 sm:grid-cols-2">
                                {amenities.map(({ name, icon: Icon }) => (
                                    <div key={name} className="flex items-center gap-3">
                                        <Icon size={21} className="text-[#b17d43]" />
                                        <span className="text-sm text-stone-600 dark:text-stone-300">
                                            {name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Property Information */}
                        <div className="py-8">
                            <h2 className="text-xl font-semibold">
                                Property details
                            </h2>

                            <div className="mt-6 grid gap-5 sm:grid-cols-3">
                                <div className="rounded-2xl bg-white p-5 dark:bg-[#242824]">
                                    <Users className="text-[#b17d43]" />
                                    <p className="mt-3 text-lg font-semibold">
                                        {property.guests}
                                    </p>
                                    <p className="text-xs text-stone-500">Maximum guests</p>
                                </div>

                                <div className="rounded-2xl bg-white p-5 dark:bg-[#242824]">
                                    <BedDouble className="text-[#b17d43]" />
                                    <p className="mt-3 text-lg font-semibold">
                                        {property.bedrooms}
                                    </p>
                                    <p className="text-xs text-stone-500">Bedrooms</p>
                                </div>

                                <div className="rounded-2xl bg-white p-5 dark:bg-[#242824]">
                                    <Bath className="text-[#b17d43]" />
                                    <p className="mt-3 text-lg font-semibold">
                                        {property.bathrooms}
                                    </p>
                                    <p className="text-xs text-stone-500">Bathrooms</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking Sidebar */}
                    <aside className="lg:sticky lg:top-28 lg:h-fit">
                        <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl dark:border-stone-700 dark:bg-[#242824]">

                            <div className="flex items-end justify-between">
                                <div>
                                    <span className="text-3xl font-bold">
                                        ${property.price}
                                    </span>
                                    <span className="text-sm text-stone-500">
                                        {" "}/ night
                                    </span>
                                </div>

                                <span className="flex items-center gap-1 text-sm font-semibold">
                                    <Star size={15} fill="#D6A66C" className="text-[#D6A66C]" />
                                    {property.rating}
                                </span>
                            </div>

                            {/* Dates */}
                            <div className="mt-7 grid grid-cols-2 overflow-hidden rounded-xl border border-stone-200 dark:border-stone-700">
                                <div className="p-3">
                                    <label htmlFor="detail-checkin" className="block text-xs font-bold">
                                        CHECK-IN
                                    </label>
                                    <input
                                        id="detail-checkin"
                                        type="date"
                                        min={today}
                                        value={checkIn}
                                        onChange={(e) => {
                                            setCheckIn(e.target.value);
                                            if (checkOut && e.target.value >= checkOut) {
                                                setCheckOut("");
                                            }
                                        }}
                                        className="mt-2 w-full min-w-0 bg-transparent text-xs outline-none"
                                    />
                                </div>

                                <div className="border-l border-stone-200 p-3 dark:border-stone-700">
                                    <label htmlFor="detail-checkout" className="block text-xs font-bold">
                                        CHECK-OUT
                                    </label>
                                    <input
                                        id="detail-checkout"
                                        type="date"
                                        min={checkIn || today}
                                        value={checkOut}
                                        onChange={(e) => setCheckOut(e.target.value)}
                                        className="mt-2 w-full min-w-0 bg-transparent text-xs outline-none"
                                    />
                                </div>
                            </div>

                            {/* Guests */}
                            <div className="mt-3 rounded-xl border border-stone-200 p-3 dark:border-stone-700">
                                <label htmlFor="detail-guests" className="block text-xs font-bold">
                                    GUESTS
                                </label>

                                <select
                                    id="detail-guests"
                                    value={guests}
                                    onChange={(e) => setGuests(Number(e.target.value))}
                                    className="mt-2 w-full bg-transparent text-sm outline-none"
                                >
                                    {Array.from(
                                        { length: property.guests },
                                        (_, i) => i + 1
                                    ).map((count) => (
                                        <option key={count} value={count}>
                                            {count} {count === 1 ? "guest" : "guests"}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Price Breakdown */}
                            {nights > 0 && (
                                <div className="mt-6 space-y-3 border-t border-stone-200 pt-5 text-sm dark:border-stone-700">
                                    <div className="flex justify-between">
                                        <span className="text-stone-500">
                                            ${property.price} × {nights} nights
                                        </span>
                                        <span>${subtotal}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-stone-500">Service fee</span>
                                        <span>${serviceFee}</span>
                                    </div>

                                    <div className="flex justify-between border-t border-stone-200 pt-3 font-bold dark:border-stone-700">
                                        <span>Total</span>
                                        <span>${total}</span>
                                    </div>
                                </div>
                            )}

                            <button
                                onClick={handleBooking}
                                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#173f35] py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#245b4b]"
                            >
                                Continue to booking
                                <ArrowRight size={18} />
                            </button>

                            <p className="mt-4 text-center text-xs text-stone-500">
                                You will review your details before confirming.
                            </p>

                            <div className="mt-6 flex items-center gap-2 border-t border-stone-200 pt-5 text-xs text-stone-500 dark:border-stone-700">
                                <ShieldCheck size={17} className="text-[#b17d43]" />
                                Secure booking experience
                            </div>
                        </div>
                    </aside>
                </div>

                {/* Reviews */}
                <section className="mt-16 border-t border-stone-200 py-12 dark:border-stone-700">
                    <div className="flex items-center gap-3">
                        <Star size={25} fill="#D6A66C" className="text-[#D6A66C]" />
                        <h2 className="text-2xl font-semibold">
                            {property.rating} · Guest impressions
                        </h2>
                    </div>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-stone-500 dark:text-stone-400">
                        This demonstration property includes sample rating data.
                        Real guest reviews can be connected when the backend is implemented.
                    </p>

                    <div className="mt-6 rounded-2xl bg-white p-6 dark:bg-[#242824]">
                        <p className="text-sm font-semibold">Guest experience</p>
                        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                            Guest reviews and verified feedback will appear here.
                        </p>
                    </div>
                </section>

                {/* Back to Listings */}
                <div className="border-t border-stone-200 py-10 dark:border-stone-700">
                    <Link
                        href="/properties"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#173f35] hover:gap-4 dark:text-[#e3bc8c]"
                    >
                        <ChevronLeft size={18} />
                        Explore more properties
                    </Link>
                </div>

            </div>
        </main>
    );
}

export default function PropertyDetailPage() {
    return (
        <Suspense
            fallback={
                <main className="flex min-h-screen items-center justify-center bg-[#faf9f6] dark:bg-[#171a18]">
                    <div className="text-sm text-stone-500">
                        Loading property details...
                    </div>
                </main>
            }
        >
            <PropertyDetailContent />
        </Suspense>
    );
}
