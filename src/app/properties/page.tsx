
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowUpDown,
    ArrowUpRight,
    BedDouble,
    Bath,
    MapPin,
    Search,
    SlidersHorizontal,
    Star,
    Users,
    X,
    Check,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { properties } from "@/data/properties";
import WishlistButton from "@/components/ui/wishlist-button";

const categories = [
    "All stays",
    "Villas",
    "Apartments",
    "Beachfront",
    "Cabins",
];

export function PropertiesContent() {
    const searchParams = useSearchParams();

    const [destination, setDestination] = useState("");
    const [category, setCategory] = useState("All stays");
    const [sort, setSort] = useState("recommended");
    const [maxPrice, setMaxPrice] = useState(1000);
    const [minRating, setMinRating] = useState("0");
    const [minGuests, setMinGuests] = useState("1");
    const [showFilters, setShowFilters] = useState(false);

    useEffect(() => {
        setDestination(searchParams.get("destination") || "");
        setMinGuests(searchParams.get("guests") || "1");
    }, [searchParams]);

    // Prevent background scrolling when filter modal is open
    useEffect(() => {
        if (!showFilters) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setShowFilters(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [showFilters]);

    const filteredProperties = useMemo(() => {
        let result = [...properties];

        if (destination.trim()) {
            result = result.filter((property) =>
                `${property.location} ${property.name}`
                    .toLowerCase()
                    .includes(destination.trim().toLowerCase())
            );
        }

        if (category !== "All stays") {
            result = result.filter(
                (property) => property.category === category
            );
        }

        result = result.filter(
            (property) =>
                property.price <= maxPrice &&
                property.rating >= Number(minRating) &&
                property.guests >= Number(minGuests)
        );

        if (sort === "price-low") {
            result.sort((a, b) => a.price - b.price);
        } else if (sort === "price-high") {
            result.sort((a, b) => b.price - a.price);
        } else if (sort === "rating") {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [destination, category, sort, maxPrice, minRating, minGuests]);

    const activeFilterCount = [
        category !== "All stays",
        maxPrice < 1000,
        minRating !== "0",
        minGuests !== "1",
    ].filter(Boolean).length;

    function resetFilters() {
        setCategory("All stays");
        setSort("recommended");
        setMaxPrice(1000);
        setMinRating("0");
        setMinGuests("1");
    }

    return (
        <main className="min-h-screen bg-[#faf9f6] text-[#171a18] dark:bg-[#171a18] dark:text-white">

            {/* Page Header */}
            <section className="border-b border-stone-200 bg-white dark:border-stone-800 dark:bg-[#1d211e]">
                <div className="mx-auto max-w-7xl px-5 py-10 sm:py-12 lg:px-8">

                    <Link
                        href="/"
                        className="mb-7 inline-flex items-center gap-2 text-sm text-stone-500 transition hover:text-[#b17d43] dark:text-stone-400"
                    >
                        <ArrowLeft size={16} />
                        Back to home
                    </Link>

                    {/* <span className="block text-xs font-bold uppercase tracking-[0.2em] text-[#a36d35] dark:text-[#f4b860]">
                        Discover your next escape
                    </span>

                    <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
                        Find your perfect stay.
                    </h1>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-500 dark:text-stone-400 md:text-base">
                        Explore beautiful homes, extraordinary villas and
                        unforgettable destinations curated for your journey.
                    </p> */}

                    {/* Search and Filter Bar */}
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                        {/* Search Input */}
                        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-2xl border border-stone-200 bg-[#faf9f6] px-4 py-1 dark:border-stone-700 dark:bg-[#242824]">
                            <Search
                                size={19}
                                className="shrink-0 text-[#b17d43]"
                            />

                            <input
                                type="search"
                                value={destination}
                                onChange={(e) => setDestination(e.target.value)}
                                placeholder="Search destination or property..."
                                aria-label="Search destinations or properties"
                                className="h-12 w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-stone-400"
                            />

                            {destination && (
                                <button
                                    type="button"
                                    onClick={() => setDestination("")}
                                    aria-label="Clear search"
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-200 dark:hover:bg-stone-700"
                                >
                                    <X size={17} />
                                </button>
                            )}
                        </div>

                        {/* Filter Button */}
                        <button
                            type="button"
                            onClick={() => setShowFilters(true)}
                            className="relative flex h-14 items-center justify-center gap-3 rounded-2xl border border-[#173f35]/20 bg-white px-6 text-sm font-semibold text-[#173f35] shadow-sm transition hover:border-[#173f35] hover:bg-[#173f35] hover:text-white dark:border-stone-700 dark:bg-[#242824] dark:text-white dark:hover:border-[#f4b860] dark:hover:bg-[#f4b860] dark:hover:text-[#173f35] sm:h-auto"
                        >
                            <SlidersHorizontal size={18} />
                            Filters

                            {activeFilterCount > 0 && (
                                <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-[#f4b860] px-1.5 text-xs font-bold text-[#173f35]">
                                    {activeFilterCount}
                                </span>
                            )}
                        </button>
                    </div>

                    {/* Search helper */}
                    <p className="mt-3 text-xs text-stone-400 dark:text-stone-500">
                        Search by property name or destination
                    </p>
                </div>
            </section>

            {/* Main Results */}
            <div className="mx-auto max-w-7xl px-5 py-9 sm:py-12 lg:px-8">

                {/* Category Navigation */}
                <div className="flex gap-2 overflow-x-auto pb-3">
                    {categories.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setCategory(item)}
                            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-all ${category === item
                                    ? "border-[#173f35] bg-[#173f35] text-white dark:border-[#f4b860] dark:bg-[#f4b860] dark:text-[#173f35]"
                                    : "border-stone-200 bg-white text-stone-600 hover:border-[#173f35] dark:border-stone-700 dark:bg-[#1d211e] dark:text-stone-300 dark:hover:border-[#f4b860]"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Results Toolbar */}
                <div className="mb-7 mt-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h2 className="text-xl font-semibold">
                            {filteredProperties.length} stays to explore
                        </h2>

                        <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                            Find the perfect place for your next journey.
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <ArrowUpDown size={17} className="text-stone-500" />

                        <label htmlFor="sort" className="text-sm text-stone-500">
                            Sort:
                        </label>

                        <select
                            id="sort"
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="max-w-[190px] rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm font-medium outline-none dark:border-stone-700 dark:bg-[#1d211e]"
                        >
                            <option value="recommended">Recommended</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="rating">Top Rated</option>
                        </select>
                    </div>
                </div>

                {/* Property Grid */}
                {filteredProperties.length > 0 ? (
                    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">

                        {filteredProperties.map((property) => (
                            <article
                                key={property.id}
                                className="group min-w-0"
                            >
                                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-200 dark:bg-stone-800">

                                    <div
                                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                        style={{
                                            backgroundImage: `url(https://images.unsplash.com/${property.image}?auto=format&fit=crop&w=1000&q=85)`,
                                        }}
                                    />

                                    {property.badge && (
                                        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-stone-800">
                                            {property.badge}
                                        </span>
                                    )}

                                    <WishlistButton
                                        propertyId={property.id}
                                        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-stone-700 shadow-md transition hover:scale-110 hover:text-red-500"
                                    />
                                </div>

                                <div className="pt-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="truncate font-semibold">
                                                {property.name}
                                            </h3>

                                            <p className="mt-1 flex items-center gap-1 text-sm text-stone-500 dark:text-stone-400">
                                                <MapPin size={13} />
                                                {property.location}
                                            </p>
                                        </div>

                                        <span className="flex shrink-0 items-center gap-1 text-sm font-semibold">
                                            <Star
                                                size={15}
                                                fill="#D6A66C"
                                                className="text-[#D6A66C]"
                                            />
                                            {property.rating}
                                        </span>
                                    </div>

                                    <div className="mt-4 flex flex-wrap gap-4 border-b border-stone-200 pb-4 text-xs text-stone-500 dark:border-stone-700 dark:text-stone-400">
                                        <span className="flex items-center gap-1">
                                            <Users size={14} />
                                            {property.guests} guests
                                        </span>

                                        <span className="flex items-center gap-1">
                                            <BedDouble size={14} />
                                            {property.bedrooms} beds
                                        </span>

                                        <span className="flex items-center gap-1">
                                            <Bath size={14} />
                                            {property.bathrooms} baths
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between gap-2 pt-4">
                                        <p className="text-lg font-bold">
                                            ${property.price}
                                            <span className="text-xs font-normal text-stone-500">
                                                {" "}/ night
                                            </span>
                                        </p>

                                        <Link
                                            href={`/property/${property.slug}`}
                                            className="flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-xs font-semibold transition hover:bg-[#173f35] hover:text-white dark:border-stone-700 dark:hover:bg-[#f4b860] dark:hover:text-[#173f35]"
                                        >
                                            View details
                                            <ArrowUpRight size={15} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}

                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-stone-300 py-20 text-center dark:border-stone-700">
                        <MapPin
                            size={35}
                            className="mx-auto text-[#b17d43] dark:text-[#f4b860]"
                        />

                        <h3 className="mt-4 text-xl font-semibold">
                            No stays found
                        </h3>

                        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                            Try another destination or adjust your filters.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setDestination("");
                                resetFilters();
                            }}
                            className="mt-6 rounded-full bg-[#173f35] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245548] dark:bg-[#f4b860] dark:text-[#173f35]"
                        >
                            Clear filters
                        </button>
                    </div>
                )}
            </div>

            {/* FILTER MODAL */}
            {showFilters && (
                <div
                    className="fixed inset-0 z-[100] flex items-end justify-center bg-black/55 backdrop-blur-[3px] sm:items-center sm:p-5"
                    onClick={() => setShowFilters(false)}
                >
                    <section
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="filter-modal-title"
                        onClick={(e) => e.stopPropagation()}
                        className="flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-stone-200 bg-[#faf9f6] shadow-2xl dark:border-stone-700 dark:bg-[#1d211e] sm:max-h-[min(85dvh,760px)] sm:max-w-2xl sm:rounded-3xl"
                    >

                        {/* Modal Header */}
                        <div className="flex shrink-0 items-center justify-between border-b border-stone-200 px-5 py-5 dark:border-stone-700 sm:px-7">
                            <div>
                                <div className="flex items-center gap-2">
                                    <SlidersHorizontal
                                        size={19}
                                        className="text-[#a36d35] dark:text-[#f4b860]"
                                    />

                                    <h2
                                        id="filter-modal-title"
                                        className="text-lg font-semibold sm:text-xl"
                                    >
                                        Filters & preferences
                                    </h2>
                                </div>

                                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                    Customize your perfect stay
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowFilters(false)}
                                aria-label="Close filters"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-100 text-stone-600 transition hover:bg-stone-200 dark:bg-stone-800 dark:text-white dark:hover:bg-stone-700"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Scrollable Filter Content */}
                        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">

                            {/* Category */}
                            <div>
                                <h3 className="text-sm font-semibold">
                                    Property type
                                </h3>

                                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                    Choose the type of stay you prefer.
                                </p>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    {categories.map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() => setCategory(item)}
                                            className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${category === item
                                                    ? "border-[#173f35] bg-[#173f35] text-white dark:border-[#f4b860] dark:bg-[#f4b860] dark:text-[#173f35]"
                                                    : "border-stone-200 bg-white text-stone-600 hover:border-[#173f35] dark:border-stone-700 dark:bg-[#242824] dark:text-stone-300"
                                                }`}
                                        >
                                            {category === item && (
                                                <Check
                                                    size={14}
                                                    className="mr-1 inline"
                                                />
                                            )}
                                            {item}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="my-7 border-t border-stone-200 dark:border-stone-700" />

                            {/* Price */}
                            <div>
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <h3 className="text-sm font-semibold">
                                            Maximum price
                                        </h3>
                                        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                            Set your nightly budget.
                                        </p>
                                    </div>

                                    <span className="rounded-xl bg-[#173f35]/10 px-3 py-2 text-sm font-bold text-[#173f35] dark:bg-[#f4b860]/15 dark:text-[#f4b860]">
                                        ${maxPrice === 1000 ? "1,000+" : maxPrice}
                                    </span>
                                </div>

                                <input
                                    type="range"
                                    min="100"
                                    max="1000"
                                    step="25"
                                    value={maxPrice}
                                    onChange={(e) =>
                                        setMaxPrice(Number(e.target.value))
                                    }
                                    aria-label="Maximum price per night"
                                    className="mt-6 w-full cursor-pointer accent-[#173f35] dark:accent-[#f4b860]"
                                />

                                <div className="mt-2 flex justify-between text-xs text-stone-500 dark:text-stone-400">
                                    <span>$100</span>
                                    <span>$1,000+</span>
                                </div>
                            </div>

                            <div className="my-7 border-t border-stone-200 dark:border-stone-700" />

                            {/* Rating */}
                            <div>
                                <h3 className="text-sm font-semibold">
                                    Guest rating
                                </h3>

                                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                    Only show stays with this rating or higher.
                                </p>

                                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                                    {[
                                        { value: "0", label: "Any rating" },
                                        { value: "4.5", label: "4.5+" },
                                        { value: "4.7", label: "4.7+" },
                                        { value: "4.9", label: "4.9+" },
                                    ].map((item) => (
                                        <button
                                            key={item.value}
                                            type="button"
                                            onClick={() => setMinRating(item.value)}
                                            className={`flex items-center justify-center gap-1.5 rounded-xl border px-3 py-3 text-sm font-medium transition ${minRating === item.value
                                                    ? "border-[#173f35] bg-[#173f35] text-white dark:border-[#f4b860] dark:bg-[#f4b860] dark:text-[#173f35]"
                                                    : "border-stone-200 bg-white text-stone-600 dark:border-stone-700 dark:bg-[#242824] dark:text-stone-300"
                                                }`}
                                        >
                                            {item.value !== "0" && (
                                                <Star
                                                    size={14}
                                                    fill="currentColor"
                                                />
                                            )}
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="my-7 border-t border-stone-200 dark:border-stone-700" />

                            {/* Guests */}
                            <div>
                                <h3 className="text-sm font-semibold">
                                    Number of guests
                                </h3>

                                <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                    Select the minimum guest capacity.
                                </p>

                                <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
                                    {["1", "2", "3", "4", "5", "6"].map((item) => (
                                        <button
                                            key={item}
                                            type="button"
                                            onClick={() => setMinGuests(item)}
                                            className={`flex flex-col items-center justify-center gap-1 rounded-xl border py-3 transition ${minGuests === item
                                                    ? "border-[#173f35] bg-[#173f35] text-white dark:border-[#f4b860] dark:bg-[#f4b860] dark:text-[#173f35]"
                                                    : "border-stone-200 bg-white text-stone-600 dark:border-stone-700 dark:bg-[#242824] dark:text-stone-300"
                                                }`}
                                        >
                                            <Users size={16} />
                                            <span className="text-sm font-semibold">
                                                {item === "1" ? "Any" : `${item}+`}
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* Fixed Modal Footer */}
                        <div className="flex shrink-0 items-center justify-between gap-3 border-t border-stone-200 bg-[#faf9f6] px-5 py-4 pb-[max(16px,env(safe-area-inset-bottom))] dark:border-stone-700 dark:bg-[#1d211e] sm:px-7">
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="rounded-full px-4 py-3 text-sm font-semibold text-stone-600 underline underline-offset-4 transition hover:text-[#173f35] dark:text-stone-300 dark:hover:text-[#f4b860]"
                            >
                                Reset all
                            </button>

                            <button
                                type="button"
                                onClick={() => setShowFilters(false)}
                                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#173f35] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#245548] dark:bg-[#f4b860] dark:text-[#173f35] dark:hover:bg-white sm:flex-none sm:min-w-[190px]"
                            >
                                <Check size={17} />
                                Show {filteredProperties.length} stays
                            </button>
                        </div>

                    </section>
                </div>
            )}

        </main>
    );
}

export default function PropertiesPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen bg-[#faf9f6] dark:bg-[#171a18]" />
            }
        >
            <PropertiesContent />
        </Suspense>
    );
}
