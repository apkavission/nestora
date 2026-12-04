
import Link from "next/link";
import {
    ArrowUpRight,
    Mail,
    MapPin,
} from "lucide-react";

const exploreLinks = [
    { label: "Explore stays", href: "/properties" },
    { label: "Destinations", href: "/#destinations" },
    { label: "Our story", href: "/about" },
    { label: "FAQs", href: "/faq" },
];

const guestLinks = [
    { label: "My wishlist", href: "/wishlist" },
    { label: "My bookings", href: "/my-bookings" },
    { label: "My profile", href: "/profile" },
    { label: "Contact us", href: "/contact" },
];

export default function Footer() {
    return (
        <footer className="border-t border-[#173f35]/10 bg-[#faf9f6] text-[#171a18] transition-colors duration-300 dark:border-white/10 dark:bg-[#171a18] dark:text-white">

            <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 sm:pt-20">

                <div className="grid gap-12 border-b border-[#173f35]/15 pb-12 dark:border-white/10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-10">

                    {/* Brand */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-2">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#173f35] text-xl font-bold text-[#f4b860] dark:bg-[#f4b860] dark:text-[#173f35]">
                                N
                            </span>

                            <span className="text-2xl font-semibold tracking-[0.16em] text-[#173f35] dark:text-white">
                                NESTORA
                            </span>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-stone-600 dark:text-stone-400">
                            Discover exceptional stays and meaningful escapes.
                            Find a place where every moment feels special.
                        </p>

                        {/* Social Links */}
                        <div className="mt-6 flex items-center gap-3">
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173f35]/20 text-sm font-bold text-[#173f35] transition hover:border-[#b17d43] hover:bg-[#173f35] hover:text-white dark:border-white/20 dark:text-white dark:hover:border-[#f4b860] dark:hover:bg-[#f4b860] dark:hover:text-[#173f35]"
                            >
                                IG
                            </a>

                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#173f35]/20 text-sm font-bold text-[#173f35] transition hover:border-[#b17d43] hover:bg-[#173f35] hover:text-white dark:border-white/20 dark:text-white dark:hover:border-[#f4b860] dark:hover:bg-[#f4b860] dark:hover:text-[#173f35]"
                            >
                                f
                            </a>
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a36d35] dark:text-[#f4b860]">
                            Explore
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {exploreLinks.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-stone-600 transition hover:pl-1 hover:text-[#173f35] dark:text-stone-400 dark:hover:text-[#f4b860]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Guest services */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a36d35] dark:text-[#f4b860]">
                            Guest services
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {guestLinks.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-sm text-stone-600 transition hover:pl-1 hover:text-[#173f35] dark:text-stone-400 dark:hover:text-[#f4b860]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-[#a36d35] dark:text-[#f4b860]">
                            Get in touch
                        </h3>

                        <p className="mt-6 text-sm leading-7 text-stone-600 dark:text-stone-400">
                            Have a question or need help planning your next stay?
                            We would love to hear from you.
                        </p>

                        <Link
                            href="/contact"
                            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#173f35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#245548] dark:bg-[#f4b860] dark:text-[#173f35] dark:hover:bg-white"
                        >
                            Contact us <ArrowUpRight size={16} />
                        </Link>

                        <div className="mt-6 space-y-3 text-sm text-stone-600 dark:text-stone-400">
                            <p className="flex items-center gap-3">
                                <Mail size={16} className="shrink-0 text-[#a36d35] dark:text-[#f4b860]" />
                                <span>Send us a message through our contact page</span>
                            </p>

                            <p className="flex items-center gap-3">
                                <MapPin size={16} className="shrink-0 text-[#a36d35] dark:text-[#f4b860]" />
                                <span>Here to help with your next getaway</span>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col gap-5 pt-7 text-xs text-stone-500 dark:text-stone-500 sm:flex-row sm:items-center sm:justify-between">

                    <p>
                        © 2026 NESTORA. All rights reserved.
                    </p>

                    <div className="flex flex-wrap gap-x-6 gap-y-3">
                        <Link href="/faq" className="transition hover:text-[#173f35] dark:hover:text-[#f4b860]">
                            Help & FAQs
                        </Link>

                        <Link href="/contact" className="transition hover:text-[#173f35] dark:hover:text-[#f4b860]">
                            Contact
                        </Link>

                        <Link href="/about" className="transition hover:text-[#173f35] dark:hover:text-[#f4b860]">
                            About NESTORA
                        </Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
