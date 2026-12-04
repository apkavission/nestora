
export const AUTH_STORAGE_KEY = "nestora-demo-session";
export const WISHLIST_STORAGE_KEY = "nestora-wishlist";

export type DemoSession = {
    name: string;
    email: string;
    loggedIn: true;
};

export function getDemoSession(): DemoSession | null {
    if (typeof window === "undefined") return null;

    try {
        const session = localStorage.getItem(AUTH_STORAGE_KEY);
        if (!session) return null;

        const parsed = JSON.parse(session) as DemoSession;
        return parsed.loggedIn ? parsed : null;
    } catch {
        return null;
    }
}

export function setDemoSession(user: {
    name?: string;
    email?: string;
}) {
    const session: DemoSession = {
        name: user.name?.trim() || "NESTORA Guest",
        email: user.email?.trim().toLowerCase() || "",
        loggedIn: true,
    };

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    window.dispatchEvent(new Event("nestora:auth-changed"));
}

export function clearDemoSession() {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    window.dispatchEvent(new Event("nestora:auth-changed"));
}

export function getWishlistIds(): number[] {
    try {
        const ids = JSON.parse(
            localStorage.getItem(WISHLIST_STORAGE_KEY) || "[]"
        );

        return Array.isArray(ids)
            ? ids.filter((id): id is number => Number.isInteger(id))
            : [];
    } catch {
        return [];
    }
}

export function updateWishlistIds(ids: number[]) {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new Event("nestora:wishlist-updated"));
}

export function addToWishlist(propertyId: number) {
    const ids = getWishlistIds();

    if (!ids.includes(propertyId)) {
        updateWishlistIds([...ids, propertyId]);
    }
}

export function requestAuthentication(detail: {
    propertyId?: number;
    redirectTo?: string;
}) {
    window.dispatchEvent(
        new CustomEvent("nestora:auth-required", { detail })
    );
}
