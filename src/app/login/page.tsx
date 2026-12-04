
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
    UserRound,
    CheckCircle2,
} from "lucide-react";

export default function LoginPage() {
    const [isSignup, setIsSignup] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [message, setMessage] = useState("");
    const [success, setSuccess] = useState(false);

    const [currentYear, setCurrentYear] = useState<number | null>(null);

    useEffect(() => {
        setCurrentYear(new Date().getFullYear());
    }, []);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        setMessage("");
        setSuccess(false);

        if (isSignup && name.trim().length < 2) {
            setMessage("Please enter your full name.");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {
            setMessage("Please enter a valid email address.");
            return;
        }

        if (password.length < 8) {
            setMessage("Password must contain at least 8 characters.");
            return;
        }

        setSuccess(true);
        setMessage(
            isSignup
                ? "Your demo account details are ready. No account has been created."
                : "Demo login successful. No actual authentication was performed."
        );
    }

    function changeMode(signup: boolean) {
        setIsSignup(signup);
        setMessage("");
        setSuccess(false);
    }

    return (
        <main className="min-h-screen bg-[#faf9f6] text-[#171a18] dark:bg-[#171a18] dark:text-white">


            <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-5 py-12 lg:grid-cols-2 lg:px-8">

                {/* Left visual section */}
                <section className="relative hidden min-h-[650px] overflow-hidden rounded-[2rem] bg-[#173f35] lg:block">

                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-65"
                        style={{
                            backgroundImage:
                                "url(https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1400&q=90)",
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#102b25] via-[#173f35]/40 to-transparent" />

                    <div className="relative flex h-full flex-col justify-between p-12 text-white">

                        <Link href="/" className="flex items-center gap-2 text-sm text-white/80 hover:text-white">
                            <ArrowLeft size={17} />
                            Back to home
                        </Link>

                        <div className="max-w-lg">
                            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#e3bc8c]">
                                Your next escape awaits
                            </p>

                            <h1 className="mt-6 text-5xl font-semibold leading-tight">
                                Find your place in the world.
                            </h1>

                            <p className="mt-6 max-w-md text-sm leading-7 text-white/75">
                                Discover beautiful stays, create unforgettable
                                memories and make every journey feel special
                                with NESTORA.
                            </p>

                            <div className="mt-10 flex items-center gap-4">
                                <div className="flex -space-x-3">
                                    {[
                                        "photo-1534528741775-53994a69daeb",
                                        "photo-1500648767791-00dcc994a43e",
                                        "photo-1531123897727-8f129e1688ce",
                                    ].map((photo) => (
                                        <div
                                            key={photo}
                                            className="h-10 w-10 rounded-full border-2 border-[#173f35] bg-cover bg-center"
                                            style={{
                                                backgroundImage: `url(https://images.unsplash.com/${photo}?auto=format&fit=crop&w=100&q=80)`,
                                            }}
                                        />
                                    ))}
                                </div>

                                <p className="text-xs text-white/75">
                                    Thoughtful stays. Memorable journeys.
                                </p>
                            </div>
                        </div>

                        <p className="text-xs text-white/50">
                            © {currentYear ?? "2026"} NESTORA. All rights reserved.
                        </p>
                    </div>
                </section>

                {/* Right form section */}
                <section className="mx-auto w-full max-w-md">

                    <Link
                        href="/"
                        className="mb-10 inline-flex items-center gap-2 text-sm text-stone-500 transition hover:text-[#b17d43] lg:hidden"
                    >
                        <ArrowLeft size={16} />
                        Back to home
                    </Link>

                    <div className="mb-9">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b17d43]">
                            Welcome to NESTORA
                        </p>

                        <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                            {isSignup ? "Create your account" : "Welcome back"}
                        </h2>

                        <p className="mt-3 text-sm leading-6 text-stone-500 dark:text-stone-400">
                            {isSignup
                                ? "Join us and start discovering extraordinary places to stay."
                                : "Sign in to continue planning your next memorable stay."}
                        </p>
                    </div>

                    {/* Mode switch */}
                    <div className="grid grid-cols-2 rounded-full bg-stone-100 p-1 dark:bg-[#242824]">
                        <button
                            type="button"
                            onClick={() => changeMode(false)}
                            className={`rounded-full py-3 text-sm font-semibold transition ${!isSignup
                                ? "bg-white text-[#173f35] shadow-sm dark:bg-[#3a403a] dark:text-white"
                                : "text-stone-500"
                                }`}
                        >
                            Sign In
                        </button>

                        <button
                            type="button"
                            onClick={() => changeMode(true)}
                            className={`rounded-full py-3 text-sm font-semibold transition ${isSignup
                                ? "bg-white text-[#173f35] shadow-sm dark:bg-[#3a403a] dark:text-white"
                                : "text-stone-500"
                                }`}
                        >
                            Sign Up
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="mt-8 space-y-5">

                        {isSignup && (
                            <div>
                                <label className="text-xs font-bold">
                                    FULL NAME
                                </label>

                                <div className="relative mt-2">
                                    <UserRound
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                                    />

                                    <input
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Your full name"
                                        className="w-full rounded-xl border border-stone-200 bg-transparent py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#b17d43] dark:border-stone-600"
                                    />
                                </div>
                            </div>
                        )}

                        <div>
                            <label className="text-xs font-bold">
                                EMAIL ADDRESS
                            </label>

                            <div className="relative mt-2">
                                <Mail
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                                />

                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-stone-200 bg-transparent py-4 pl-12 pr-4 text-sm outline-none transition focus:border-[#b17d43] dark:border-stone-600"
                                />
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between">
                                <label className="text-xs font-bold">
                                    PASSWORD
                                </label>

                                {!isSignup && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMessage("Password recovery is a demo placeholder. No reset email was sent.");
                                            setSuccess(false);
                                        }}
                                        className="text-xs font-semibold text-[#a5743f] hover:underline"
                                    >
                                        Forgot password?
                                    </button>
                                )}
                            </div>

                            <div className="relative mt-2">
                                <LockKeyhole
                                    size={18}
                                    className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
                                />

                                <input
                                    required
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Minimum 8 characters"
                                    className="w-full rounded-xl border border-stone-200 bg-transparent py-4 pl-12 pr-12 text-sm outline-none transition focus:border-[#b17d43] dark:border-stone-600"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#b17d43]"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? (
                                        <EyeOff size={18} />
                                    ) : (
                                        <Eye size={18} />
                                    )}
                                </button>
                            </div>
                        </div>

                        {!isSignup && (
                            <label className="flex cursor-pointer items-center gap-3 text-sm text-stone-500 dark:text-stone-400">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                    className="h-4 w-4 accent-[#173f35]"
                                />
                                Remember me
                            </label>
                        )}

                        {message && (
                            <div className={`flex items-start gap-2 rounded-xl p-4 text-xs leading-6 ${success
                                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                                : "bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-300"
                                }`}>
                                {success && <CheckCircle2 size={17} className="mt-0.5 shrink-0" />}
                                {message}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#173f35] py-4 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#245b4b]"
                        >
                            {isSignup ? "Create account" : "Sign in"}
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="my-8 flex items-center gap-4">
                        <div className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
                        <span className="text-xs text-stone-400">
                            OR CONTINUE WITH
                        </span>
                        <div className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />
                    </div>

                    {/* Google UI only */}
                    <button
                        type="button"
                        onClick={() => {
                            setMessage("Google sign-in is a demo interface. No authentication was performed.");
                            setSuccess(false);
                        }}
                        className="flex w-full items-center justify-center gap-3 rounded-full border border-stone-200 py-4 text-sm font-semibold transition hover:border-[#b17d43] dark:border-stone-600"
                    >
                        <span className="text-lg font-bold text-[#4285F4]">G</span>
                        Continue with Google
                    </button>

                    <p className="mt-8 text-center text-xs leading-6 text-stone-500 dark:text-stone-400">
                        By continuing, you agree to NESTORA's{" "}
                        <Link href="/terms" className="font-semibold text-[#a5743f] hover:underline">
                            Terms
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy" className="font-semibold text-[#a5743f] hover:underline">
                            Privacy Policy
                        </Link>.
                    </p>

                    <p className="mt-8 text-center text-xs text-stone-400">
                        Frontend demonstration only. Authentication is not connected.
                    </p>
                </section>
            </div>
        </main>
    );
}
