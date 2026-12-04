
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    ArrowUpRight,
    Heart,
    Star,
    Users,
    BedDouble,
    Bath,
} from "lucide-react";
import { properties } from "@/data/properties";
import WishlistButton from "@/components/ui/wishlist-button";

const categories = [
    "All stays",
    "Villas",
    "Apartments",
    "Beachfront",
    "Cabins",
];

export default function FeaturedProperties() {
    const [activeCategory, setActiveCategory] = useState("All stays");
    const [favorites, setFavorites] = useState<number[]>([]);

    const filteredProperties =
        activeCategory === "All stays"
            ? properties
            : properties.filter(
                (property) => property.category === activeCategory
            );

    function toggleFavorite(id: number) {
        setFavorites((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id]
        );
    }

    return (
        <section className="bg-white py-24 dark:bg-[#1d211e]">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">

                {/* Section Heading */}
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b17d43]">
                            Handpicked for you
                        </span>

                        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-5xl">
                            Exceptional places to stay
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-stone-500 dark:text-stone-400 md:text-base">
                            Every stay has a story. Find your next favourite place
                            among our thoughtfully selected properties.
                        </p>
                    </div>

                    <Link
                        href="/properties"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-[#173f35] transition hover:gap-4 dark:text-[#e3bc8c]"
                    >
                        View all properties
                        <ArrowRight size={18} />
                    </Link>
                </div>

                {/* Category Filters */}
                <div className="mt-10 flex gap-2 overflow-x-auto pb-3">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-all duration-300 ${activeCategory === category
                                ? "border-[#173f35] bg-[#173f35] text-white shadow-md"
                                : "border-stone-200 bg-transparent text-stone-600 hover:border-[#173f35] hover:text-[#173f35] dark:border-stone-700 dark:text-stone-300 dark:hover:border-[#d6a66c] dark:hover:text-[#e3bc8c]"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Property Grid */}
                <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">

                    {filteredProperties.map((property) => {
                        const isFavorite = favorites.includes(property.id);

                        return (
                            <article
                                key={property.id}
                                className="property-card group min-w-0"
                            >
                                {/* Image */}
                                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-stone-100 dark:bg-stone-800">

                                    <div
                                        className="property-image absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                                        style={{
                                            backgroundImage: `url(https://images.unsplash.com/${property.image}?auto=format&fit=crop&w=1000&q=85)`,
                                        }}
                                    />

                                    {property.badge && (
                                        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-stone-800 shadow-sm backdrop-blur">
                                            {property.badge}
                                        </span>
                                    )}

                                    {/* Favorite */}
                                    {/* <button
                                        onClick={() => toggleFavorite(property.id)}
                                        aria-label={
                                            isFavorite
                                                ? "Remove from favourites"
                                                : "Add to favourites"
                                        }
                                        aria-pressed={isFavorite}
                                        className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition-all duration-300 hover:scale-110 ${isFavorite
                                                ? "bg-white text-red-500"
                                                : "bg-white/90 text-stone-700 hover:text-red-500"
                                            }`}
                                    >
                                        <Heart
                                            size={19}
                                            fill={isFavorite ? "currentColor" : "none"}
                                        />
                                    </button> */}
                                    <WishlistButton
                                        propertyId={property.id}
                                        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-stone-700 shadow-md transition hover:scale-110 hover:text-red-500"
                                    />

                                    {/* Image bottom label */}
                                    <div className="absolute bottom-4 left-4 rounded-full bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                                        {property.category}
                                    </div>
                                </div>

                                {/* Property Information */}
                                <div className="pt-5">

                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h3 className="truncate text-lg font-semibold text-stone-900 transition-colors group-hover:text-[#a77b47] dark:text-white">
                                                {property.name}
                                            </h3>

                                            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                                                {property.location}
                                            </p>
                                        </div>

                                        <div className="flex shrink-0 items-center gap-1 text-sm font-semibold text-stone-800 dark:text-white">
                                            <Star
                                                size={15}
                                                fill="#D6A66C"
                                                className="text-[#D6A66C]"
                                            />
                                            {property.rating}
                                        </div>
                                    </div>

                                    {/* Property Details */}
                                    <div className="mt-4 flex flex-wrap items-center gap-4 border-b border-stone-100 pb-4 text-xs text-stone-500 dark:border-stone-700 dark:text-stone-400">
                                        <span className="flex items-center gap-1.5">
                                            <Users size={15} />
                                            {property.guests} guests
                                        </span>

                                        <span className="flex items-center gap-1.5">
                                            <BedDouble size={15} />
                                            {property.bedrooms} bedrooms
                                        </span>

                                        <span className="flex items-center gap-1.5">
                                            <Bath size={15} />
                                            {property.bathrooms} baths
                                        </span>
                                    </div>

                                    {/* Price and Details */}
                                    <div className="flex items-center justify-between gap-3 pt-4">
                                        <div>
                                            <p className="text-xs text-stone-500 dark:text-stone-400">
                                                Starting from
                                            </p>

                                            <p className="mt-1 text-lg font-bold text-stone-900 dark:text-white">
                                                ${property.price}
                                                <span className="text-xs font-normal text-stone-500 dark:text-stone-400">
                                                    {" "}/ night
                                                </span>
                                            </p>
                                        </div>

                                        <Link
                                            href={`/property/${property.slug}`}
                                            className="flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2.5 text-xs font-semibold text-stone-700 transition-all duration-300 hover:border-[#173f35] hover:bg-[#173f35] hover:text-white dark:border-stone-700 dark:text-white dark:hover:border-[#d6a66c] dark:hover:bg-[#d6a66c] dark:hover:text-[#171a18]"
                                        >
                                            View details
                                            <ArrowUpRight size={15} />
                                        </Link>
                                    </div>

                                </div>
                            </article>
                        );
                    })}

                </div>

                {/* Empty State */}
                {filteredProperties.length === 0 && (
                    <div className="py-16 text-center">
                        <h3 className="text-xl font-semibold text-stone-900 dark:text-white">
                            No stays found
                        </h3>
                        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                            Try exploring another category.
                        </p>
                    </div>
                )}

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <Link
                        href="/properties"
                        className="inline-flex items-center gap-3 rounded-full bg-[#173f35] px-8 py-4 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#245b4b] hover:shadow-xl"
                    >
                        Discover all stays
                        <ArrowRight size={18} />
                    </Link>
                </div>

            </div>
        </section>
    );
}
