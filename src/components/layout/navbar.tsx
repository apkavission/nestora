
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Menu,
    X,
    Heart,
    UserRound,
    CalendarDays,
    Settings,
    LogOut,
    ChevronDown,
} from "lucide-react";
import { toast } from "sonner";

import ThemeToggle from "@/components/ui/theme-toggle";
import AuthModal from "@/components/auth/auth-modal";

import {
    addToWishlist,
    clearDemoSession,
    getDemoSession,
    type DemoSession,
} from "@/lib/nestora-auth";

const links = [
    { label: "Explore stays", href: "/properties" },
    { label: "Our story", href: "/about" },
    { label: "Contact", href: "/contact" },
];

type AuthMode = "login" | "signup";

export default function Navbar() {
    const router = useRouter();

    const [open, setOpen] = useState(false);
    const [authOpen, setAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState<AuthMode>("login");

    const [user, setUser] = useState<DemoSession | null>(null);
    const [profileOpen, setProfileOpen] = useState(false);

    const [pendingWishlistId, setPendingWishlistId] =
        useState<number | null>(null);

    const [pendingRedirect, setPendingRedirect] =
        useState<string | null>(null);

    // Open authentication modal
    const openAuth = (mode: AuthMode) => {
        setAuthMode(mode);
        setAuthOpen(true);
        setOpen(false);
        setProfileOpen(false);
    };

    // Sync logged-in user and listen for authentication requests
    useEffect(() => {
        const syncUser = () => {
            setUser(getDemoSession());
        };

        const handleAuthRequired = (event: Event) => {
            const customEvent = event as CustomEvent<{
                propertyId?: number;
                redirectTo?: string;
            }>;

            const detail = customEvent.detail;

            if (detail?.propertyId !== undefined) {
                setPendingWishlistId(detail.propertyId);
            }

            if (detail?.redirectTo) {
                setPendingRedirect(detail.redirectTo);
            }

            setAuthMode("login");
            setAuthOpen(true);
            setOpen(false);
        };

        syncUser();

        window.addEventListener("nestora:auth-changed", syncUser);
        window.addEventListener(
            "nestora:auth-required",
            handleAuthRequired
        );

        return () => {
            window.removeEventListener("nestora:auth-changed", syncUser);
            window.removeEventListener(
                "nestora:auth-required",
                handleAuthRequired
            );
        };
    }, []);

    // Generate avatar initials
    const initials = user?.name
        ?.trim()
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0].toUpperCase())
        .join("") || "N";

    // After successful login/signup
    const handleAuthenticated = () => {
        if (pendingWishlistId !== null) {
            addToWishlist(pendingWishlistId);
            toast.success("Property added to your wishlist");
            setPendingWishlistId(null);
        }

        if (pendingRedirect) {
            router.push(pendingRedirect);
            setPendingRedirect(null);
        }
    };

    // Header wishlist button
    const handleHeaderWishlist = () => {
        setOpen(false);

        if (!getDemoSession()) {
            setPendingRedirect("/wishlist");
            openAuth("login");
            return;
        }

        router.push("/wishlist");
    };

    // Logout
    const handleLogout = () => {
        clearDemoSession();

        setUser(null);
        setProfileOpen(false);
        setOpen(false);

        toast.success("You have been logged out successfully.");

        router.push("/");
    };

    const accountLinks = [
        {
            label: "My Profile",
            href: "/profile",
            icon: UserRound,
        },
        {
            label: "My Bookings",
            href: "/my-bookings",
            icon: CalendarDays,
        },
        {
            label: "My Wishlist",
            href: "/wishlist",
            icon: Heart,
        },
    ];

    return (
        <>
            <header className="sticky top-0 z-50 border-b border-stone-200/70 bg-[#faf9f6]/95 backdrop-blur-xl dark:border-stone-800 dark:bg-[#171a18]/95">

                <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-5 lg:px-8">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="flex items-center gap-2"
                        onClick={() => setOpen(false)}
                    >
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#173f35] text-xl font-bold text-white">
                            N
                        </span>

                        <span className="text-2xl font-bold tracking-tight text-[#173f35] dark:text-white">
                            nestora<span className="text-[#d6a66c]">.</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-9 md:flex">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-sm font-medium text-stone-600 transition hover:text-[#b17d43] dark:text-stone-300"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* Desktop Actions */}
                    <div className="hidden items-center gap-3 md:flex">
                        <ThemeToggle />

                        <button
                            type="button"
                            onClick={handleHeaderWishlist}
                            aria-label="Open wishlist"
                            className="rounded-full p-2 transition hover:bg-stone-100 dark:hover:bg-stone-800"
                        >
                            <Heart size={20} />
                        </button>

                        {!user ? (
                            <button
                                type="button"
                                onClick={() => openAuth("login")}
                                className="flex items-center gap-2 rounded-full bg-[#173f35] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#245b4b]"
                            >
                                <UserRound size={17} />
                                Sign in / Sign up
                            </button>
                        ) : (
                            /* Logged-in Account Menu */
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setProfileOpen(!profileOpen)
                                    }
                                    aria-expanded={profileOpen}
                                    className="flex items-center gap-2 rounded-full border border-stone-200 bg-white py-1.5 pl-1.5 pr-3 transition hover:border-[#b17d43] dark:border-stone-700 dark:bg-[#242824]"
                                >
                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#173f35] text-xs font-bold text-white">
                                        {initials}
                                    </span>

                                    <span className="max-w-[115px] truncate text-sm font-semibold">
                                        {user.name}
                                    </span>

                                    <ChevronDown
                                        size={16}
                                        className={`text-stone-500 transition ${profileOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {profileOpen && (
                                    <div className="absolute right-0 top-full z-[110] mt-3 w-64 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xl dark:border-stone-700 dark:bg-[#202620]">

                                        <div className="border-b border-stone-100 px-5 py-4 dark:border-stone-700">
                                            <p className="truncate font-semibold">
                                                {user.name}
                                            </p>
                                            <p className="mt-1 truncate text-xs text-stone-500 dark:text-stone-400">
                                                {user.email}
                                            </p>
                                        </div>

                                        <div className="p-2">
                                            {accountLinks.map((item) => {
                                                const Icon = item.icon;

                                                return (
                                                    <Link
                                                        key={item.href}
                                                        href={item.href}
                                                        onClick={() =>
                                                            setProfileOpen(false)
                                                        }
                                                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-stone-700 transition hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-stone-700"
                                                    >
                                                        <Icon
                                                            size={18}
                                                            className="text-[#a36d35] dark:text-[#f4b860]"
                                                        />
                                                        {item.label}
                                                    </Link>
                                                );
                                            })}

                                            <div className="my-2 border-t border-stone-100 dark:border-stone-700" />

                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
                                            >
                                                <LogOut size={18} />
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex items-center gap-2 md:hidden">
                        <ThemeToggle />

                        <button
                            type="button"
                            onClick={handleHeaderWishlist}
                            aria-label="Open wishlist"
                            className="rounded-full p-2 transition hover:bg-stone-100 dark:hover:bg-stone-800"
                        >
                            <Heart size={20} />
                        </button>

                        <button
                            type="button"
                            aria-label={open ? "Close menu" : "Open menu"}
                            aria-expanded={open}
                            onClick={() => setOpen(!open)}
                            className="rounded-lg p-2 transition hover:bg-stone-100 dark:hover:bg-stone-800"
                        >
                            {open ? <X size={23} /> : <Menu size={23} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {open && (
                    <nav className="border-t border-stone-200 bg-[#faf9f6] px-5 py-5 dark:border-stone-800 dark:bg-[#171a18] md:hidden">

                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="block border-b border-stone-200 py-4 text-sm font-medium dark:border-stone-800"
                            >
                                {link.label}
                            </Link>
                        ))}

                        {user ? (
                            <>
                                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#173f35]/5 p-4 dark:bg-white/5">
                                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#173f35] text-sm font-bold text-white">
                                        {initials}
                                    </span>

                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold">
                                            {user.name}
                                        </p>
                                        <p className="truncate text-xs text-stone-500 dark:text-stone-400">
                                            {user.email}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-3 space-y-1">
                                    {accountLinks.map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setOpen(false)}
                                                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition hover:bg-stone-100 dark:hover:bg-stone-800"
                                            >
                                                <Icon
                                                    size={18}
                                                    className="text-[#a36d35] dark:text-[#f4b860]"
                                                />
                                                {item.label}
                                            </Link>
                                        );
                                    })}
                                </div>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-red-200 py-3 text-sm font-semibold text-red-600 dark:border-red-900 dark:text-red-400"
                                >
                                    <LogOut size={17} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <button
                                type="button"
                                onClick={() => openAuth("login")}
                                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#173f35] py-3 text-sm font-semibold text-white"
                            >
                                <UserRound size={17} />
                                Sign in / Sign up
                            </button>
                        )}
                    </nav>
                )}
            </header>

            {/* Authentication Modal */}
            <AuthModal
                isOpen={authOpen}
                onClose={() => setAuthOpen(false)}
                initialMode={authMode}
                onAuthenticated={handleAuthenticated}
            />
        </>
    );
}
