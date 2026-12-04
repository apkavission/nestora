
"use client";

import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { toast } from "sonner";
import {
    addToWishlist,
    getDemoSession,
    getWishlistIds,
    requestAuthentication,
    updateWishlistIds,
} from "@/lib/nestora-auth";

type WishlistButtonProps = {
    propertyId: number;
    className?: string;
};

export default function WishlistButton({
    propertyId,
    className = "",
}: WishlistButtonProps) {
    const [saved, setSaved] = useState(false);
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const sync = () => {
            setSaved(
                getDemoSession() ? getWishlistIds().includes(propertyId) : false
            );
        };

        sync();
        setLoaded(true);

        window.addEventListener("nestora:wishlist-updated", sync);
        window.addEventListener("nestora:auth-changed", sync);

        return () => {
            window.removeEventListener("nestora:wishlist-updated", sync);
            window.removeEventListener("nestora:auth-changed", sync);
        };
    }, [propertyId]);

    function toggleWishlist() {
        if (!getDemoSession()) {
            requestAuthentication({ propertyId });
            return;
        }

        const ids = getWishlistIds();

        if (ids.includes(propertyId)) {
            updateWishlistIds(ids.filter((id) => id !== propertyId));
            setSaved(false);
            toast.success("Removed from your wishlist");
        } else {
            addToWishlist(propertyId);
            setSaved(true);
            toast.success("Added to your wishlist");
        }
    }

    return (
        <button
            type="button"
            onClick={toggleWishlist}
            disabled={!loaded}
            aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={saved}
            className={className}
        >
            <Heart
                size={20}
                className={
                    saved
                        ? "fill-red-500 text-red-500"
                        : "text-current"
                }
            />
        </button>
    );
}
