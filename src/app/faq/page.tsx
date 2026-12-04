
"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle, MessageCircle, ArrowRight } from "lucide-react";

const faqs = [
    {
        category: "Finding a stay",
        question: "How can I find a property on Nestora?",
        answer:
            "Visit the Explore Stays page to browse the available demo properties. You can open an individual property page to view its details.",
    },
    {
        category: "Finding a stay",
        question: "Can I save properties I like?",
        answer:
            "Yes. Use the wishlist feature to keep your favourite properties together. Saved items are currently stored in your browser for this frontend demo.",
    },
    {
        category: "Bookings",
        question: "How do I make a booking?",
        answer:
            "Open a property, select your preferred dates and guest details, and continue through the booking demo flow. A real reservation is not created in this preview.",
    },
    {
        category: "Bookings",
        question: "Where can I see my bookings?",
        answer:
            "The My Bookings page provides a preview of how booking details will appear. Real booking history will require a connected backend and user account.",
    },
    {
        category: "Payments",
        question: "Can I make a real payment on Nestora?",
        answer:
            "No. Payments are not enabled in this frontend preview. Do not enter real payment information.",
    },
    {
        category: "Account",
        question: "How do I create a Nestora account?",
        answer:
            "Use the Sign in / Sign up button in the navigation bar. The current authentication experience is a frontend demo and does not create a real server-side account.",
    },
    {
        category: "Account",
        question: "Can I update my profile?",
        answer:
            "The Profile page currently shows a demo account and lets you preview the editing interface. Permanent account updates require backend integration.",
    },
    {
        category: "Support",
        question: "How can I contact Nestora?",
        answer:
            "Visit the Contact page and use the contact form. In this preview, the form demonstrates validation and a success notification but does not send an actual message.",
    },
];

const categories = ["All", "Finding a stay", "Bookings", "Payments", "Account", "Support"];

export default function FAQPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const filteredFaqs =
        activeCategory === "All"
            ? faqs
            : faqs.filter((faq) => faq.category === activeCategory);

    return (
        <main className="min-h-screen bg-[#faf9f6] px-5 py-14 text-[#171a18] dark:bg-[#171a18] dark:text-white sm:px-8 sm:py-20">
            <div className="mx-auto max-w-4xl">
                <div className="text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173f35]/10 text-[#173f35] dark:text-[#f4b860]">
                        <HelpCircle size={28} />
                    </div>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#b17d43]">
                        Help centre
                    </p>
                    <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                        Frequently asked questions
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl leading-7 text-stone-600 dark:text-stone-400">
                        Find answers to common questions about discovering stays,
                        bookings and your Nestora account.
                    </p>
                </div>

                <div className="mt-10 flex flex-wrap justify-center gap-2">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            onClick={() => {
                                setActiveCategory(category);
                                setOpenIndex(null);
                            }}
                            className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${activeCategory === category
                                    ? "bg-[#173f35] text-white"
                                    : "border border-stone-200 bg-white text-stone-600 hover:border-[#b17d43] dark:border-stone-700 dark:bg-[#1d231f] dark:text-stone-300"
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="mt-10 space-y-3">
                    {filteredFaqs.map((faq, index) => (
                        <div
                            key={faq.question}
                            className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#1d231f]"
                        >
                            <button
                                type="button"
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                aria-expanded={openIndex === index}
                                className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                            >
                                <span className="font-semibold">{faq.question}</span>
                                <ChevronDown
                                    size={19}
                                    className={`shrink-0 text-[#b17d43] transition-transform ${openIndex === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>
                            {openIndex === index && (
                                <div className="border-t border-stone-100 px-5 py-5 text-sm leading-7 text-stone-600 dark:border-stone-800 dark:text-stone-400 sm:px-7">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-14 rounded-3xl bg-[#173f35] p-8 text-center text-white sm:p-10">
                    <MessageCircle size={30} className="mx-auto text-[#f4b860]" />
                    <h2 className="mt-5 text-2xl font-semibold">
                        Still have a question?
                    </h2>
                    <p className="mt-3 text-sm text-white/70">
                        Send us your query and let us know how we can help.
                    </p>
                    <Link
                        href="/contact"
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f4b860] px-6 py-3.5 text-sm font-semibold text-[#171a18] hover:bg-[#e9a94c]"
                    >
                        Contact us <ArrowRight size={16} />
                    </Link>
                </div>
            </div>
        </main>
    );
}
