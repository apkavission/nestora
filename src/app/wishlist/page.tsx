
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    Heart,
    MapPin,
    Star,
    Trash2,
    ArrowRight,
    X,
    AlertTriangle,
} from "lucide-react";
import { properties } from "@/data/properties";
import { toast } from "sonner";
import {
    getWishlistIds,
    updateWishlistIds,
} from "@/lib/nestora-auth";

export default function WishlistPage() {
    const [savedIds, setSavedIds] = useState<number[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [propertyToRemove, setPropertyToRemove] =
        useState<number | null>(null);

    useEffect(() => {
        const syncWishlist = () => {
            setSavedIds(getWishlistIds());
        };

        syncWishlist();
        setLoaded(true);

        window.addEventListener(
            "nestora:wishlist-updated",
            syncWishlist
        );

        return () => {
            window.removeEventListener(
                "nestora:wishlist-updated",
                syncWishlist
            );
        };
    }, []);

    const selectedProperty = properties.find(
        (property) => property.id === propertyToRemove
    );

    const confirmRemove = () => {
        if (propertyToRemove === null) return;

        const updated = savedIds.filter(
            (id) => id !== propertyToRemove
        );

        updateWishlistIds(updated);
        setSavedIds(updated);
        setPropertyToRemove(null);

        toast.success("Property removed from your wishlist");
    };

    const savedProperties = properties.filter((property) =>
        savedIds.includes(property.id)
    );

    useEffect(() => {
        if (propertyToRemove === null) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setPropertyToRemove(null);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [propertyToRemove]);

    if (!loaded) {
        return (
            <main className="min-h-[60vh] bg-[#faf9f6] dark:bg-[#171a18]" />
        );
    }

    return (
        <>
            <main className="min-h-screen bg-[#faf9f6] px-5 py-14 text-[#171a18] dark:bg-[#171a18] dark:text-white sm:px-8 sm:py-20">
                <div className="mx-auto max-w-7xl">

                    {/* Page Header */}
                    <div className="flex flex-wrap items-end justify-between gap-5">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b17d43]">
                                Your collection
                            </p>

                            <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                                Your wishlist
                            </h1>

                            <p className="mt-3 text-stone-600 dark:text-stone-400">
                                Keep the places you love together in one place.
                            </p>
                        </div>

                        <span className="rounded-full bg-[#173f35]/10 px-4 py-2 text-sm font-semibold text-[#173f35] dark:text-[#f4b860]">
                            {savedProperties.length} saved{" "}
                            {savedProperties.length === 1 ? "stay" : "stays"}
                        </span>
                    </div>

                    {/* Empty Wishlist */}
                    {savedProperties.length === 0 ? (
                        <div className="mt-14 rounded-3xl border border-dashed border-stone-300 px-6 py-20 text-center dark:border-stone-700">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#173f35]/10 text-[#173f35] dark:text-[#f4b860]">
                                <Heart size={30} />
                            </div>

                            <h2 className="mt-6 text-2xl font-semibold">
                                Your wishlist is waiting
                            </h2>

                            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-stone-500 dark:text-stone-400">
                                Explore our collection and save the stays that catch your eye.
                                They will appear here.
                            </p>

                            <Link
                                href="/properties"
                                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#173f35] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#245548]"
                            >
                                Explore stays <ArrowRight size={16} />
                            </Link>
                        </div>
                    ) : (

                        /* Saved Properties */
                        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                            {savedProperties.map((property) => (
                                <article
                                    key={property.id}
                                    className="overflow-hidden rounded-3xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#1d231f]"
                                >
                                    <div className="relative aspect-[4/3] overflow-hidden">
                                        <div
                                            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
                                            style={{
                                                backgroundImage: `url(https://images.unsplash.com/${property.image}?auto=format&fit=crop&w=1000&q=85)`,
                                            }}
                                            role="img"
                                            aria-label={property.name}
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setPropertyToRemove(property.id)
                                            }
                                            aria-label={`Remove ${property.name} from wishlist`}
                                            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-red-500 shadow-md transition hover:scale-105 hover:bg-red-50"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>

                                    <div className="p-5">
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h2 className="text-lg font-semibold">
                                                    {property.name}
                                                </h2>

                                                <p className="mt-2 flex items-center gap-1 text-sm text-stone-500">
                                                    <MapPin size={14} />
                                                    {property.location}
                                                </p>
                                            </div>

                                            <span className="flex items-center gap-1 text-sm font-semibold">
                                                <Star
                                                    size={14}
                                                    className="fill-[#d6a66c] text-[#d6a66c]"
                                                />
                                                {property.rating}
                                            </span>
                                        </div>

                                        <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-4 dark:border-stone-800">
                                            <p className="text-sm">
                                                <span className="text-lg font-bold">
                                                    ${property.price}
                                                </span>
                                                <span className="text-stone-500">
                                                    {" "}/ night
                                                </span>
                                            </p>

                                            <Link
                                                href={`/property/${property.slug}`}
                                                className="text-sm font-semibold text-[#a36d35] hover:underline"
                                            >
                                                View stay
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </div>
            </main>

            {/* Delete Confirmation Modal */}
            {propertyToRemove !== null && selectedProperty && (
                <div
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 px-4 py-6 backdrop-blur-sm"
                    onClick={() => setPropertyToRemove(null)}
                >
                    <section
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="remove-wishlist-title"
                        aria-describedby="remove-wishlist-description"
                        onClick={(event) => event.stopPropagation()}
                        className="relative w-full max-w-md rounded-3xl border border-stone-200 bg-[#faf9f6] p-6 shadow-2xl dark:border-stone-700 dark:bg-[#202621] sm:p-8"
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={() => setPropertyToRemove(null)}
                            aria-label="Close confirmation"
                            className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-stone-500 transition hover:bg-stone-200 dark:hover:bg-stone-700"
                        >
                            <X size={19} />
                        </button>

                        {/* Icon */}
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                            <AlertTriangle size={27} />
                        </div>

                        {/* Modal Content */}
                        <h2
                            id="remove-wishlist-title"
                            className="mt-6 text-2xl font-semibold"
                        >
                            Remove from wishlist?
                        </h2>

                        <p
                            id="remove-wishlist-description"
                            className="mt-3 text-sm leading-7 text-stone-600 dark:text-stone-400"
                        >
                            Are you sure you want to remove{" "}
                            <span className="font-semibold text-[#173f35] dark:text-[#f4b860]">
                                {selectedProperty.name}
                            </span>{" "}
                            from your wishlist? You can always save it again later.
                        </p>

                        {/* Actions */}
                        <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => setPropertyToRemove(null)}
                                className="flex-1 rounded-full border border-stone-300 px-5 py-3.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-100 dark:border-stone-600 dark:text-white dark:hover:bg-stone-700"
                            >
                                Keep property
                            </button>

                            <button
                                type="button"
                                onClick={confirmRemove}
                                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700"
                            >
                                <Trash2 size={16} />
                                Remove from wishlist
                            </button>
                        </div>
                    </section>
                </div>
            )}
        </>
    );
}
