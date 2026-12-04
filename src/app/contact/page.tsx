
"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
    Mail,
    MessageCircle,
    MapPin,
    Send,
    Clock,
    ArrowRight,
} from "lucide-react";
import Link from "next/link";

const validationSchema = Yup.object({
    name: Yup.string().trim().min(2, "Please enter your name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    subject: Yup.string().required("Please select a subject"),
    message: Yup.string().trim().min(10, "Message must be at least 10 characters").required("Message is required"),
});

export default function ContactPage() {
    const formik = useFormik({
        initialValues: {
            name: "",
            email: "",
            subject: "",
            message: "",
        },
        validationSchema,
        onSubmit: (values, { resetForm }) => {
            console.log("Contact form demo submission:", values);
            toast.success("Your demo message has been submitted.");
            resetForm();
        },
    });

    const fieldClass =
        "w-full rounded-xl border border-stone-200 bg-[#faf9f6] px-4 py-3.5 text-sm outline-none transition placeholder:text-stone-400 focus:border-[#b17d43] focus:ring-2 focus:ring-[#b17d43]/10 dark:border-stone-700 dark:bg-[#171a18] dark:text-white";

    return (
        <main className="min-h-screen bg-[#faf9f6] text-[#171a18] dark:bg-[#171a18] dark:text-white">
            <section className="bg-[#173f35] px-5 py-20 text-white sm:px-8 sm:py-28">
                <div className="mx-auto max-w-7xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f4b860]">
                        Contact Nestora
                    </p>
                    <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-tight sm:text-6xl">
                        We would love to hear from you.
                    </h1>
                    <p className="mt-6 max-w-xl leading-8 text-white/75">
                        Have a question, need help exploring stays or want to share
                        feedback? Send us a message.
                    </p>
                </div>
            </section>

            <section className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:py-24">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight">
                        Let’s start a conversation
                    </h2>
                    <p className="mt-4 leading-7 text-stone-600 dark:text-stone-400">
                        Our contact form is currently a frontend demo. You can connect it
                        to your email service or backend when those are ready.
                    </p>

                    <div className="mt-9 space-y-4">
                        <div className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#1d231f]">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f35]/10 text-[#173f35] dark:text-[#f4b860]">
                                <Mail size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Email us</h3>
                                <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                                    Add your official support email before launch.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#1d231f]">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f35]/10 text-[#173f35] dark:text-[#f4b860]">
                                <MessageCircle size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Guest support</h3>
                                <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                                    We want your stay-planning experience to feel simple.
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4 rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-[#1d231f]">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#173f35]/10 text-[#173f35] dark:text-[#f4b860]">
                                <Clock size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">When to contact</h3>
                                <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
                                    Send us your query anytime through the form.
                                </p>
                            </div>
                        </div>
                    </div>

                    <Link
                        href="/properties"
                        className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#a36d35] hover:gap-3"
                    >
                        Explore stays <ArrowRight size={16} />
                    </Link>
                </div>

                <form
                    onSubmit={formik.handleSubmit}
                    className="rounded-3xl border border-stone-200 bg-white p-6 shadow-sm dark:border-stone-800 dark:bg-[#1d231f] sm:p-9"
                >
                    <h2 className="text-2xl font-semibold">Send us a message</h2>
                    <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                        Fill in the details below and we’ll be glad to hear from you.
                    </p>

                    <div className="mt-8 grid gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium">Full name</label>
                            <input
                                name="name"
                                placeholder="Your name"
                                className={fieldClass}
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.name && formik.errors.name && (
                                <p className="mt-1 text-xs text-red-500">{formik.errors.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">Email address</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                className={fieldClass}
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.email && formik.errors.email && (
                                <p className="mt-1 text-xs text-red-500">{formik.errors.email}</p>
                            )}
                        </div>
                    </div>

                    <div className="mt-5">
                        <label className="mb-2 block text-sm font-medium">Subject</label>
                        <select
                            name="subject"
                            className={fieldClass}
                            value={formik.values.subject}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        >
                            <option value="">Choose a subject</option>
                            <option value="Booking enquiry">Booking enquiry</option>
                            <option value="Existing booking">Existing booking</option>
                            <option value="Property information">Property information</option>
                            <option value="Feedback">Feedback</option>
                            <option value="Other">Other</option>
                        </select>
                        {formik.touched.subject && formik.errors.subject && (
                            <p className="mt-1 text-xs text-red-500">{formik.errors.subject}</p>
                        )}
                    </div>

                    <div className="mt-5">
                        <label className="mb-2 block text-sm font-medium">Your message</label>
                        <textarea
                            name="message"
                            rows={6}
                            placeholder="How can we help?"
                            className={`${fieldClass} resize-y`}
                            value={formik.values.message}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.message && formik.errors.message && (
                            <p className="mt-1 text-xs text-red-500">{formik.errors.message}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#173f35] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#245548] disabled:opacity-60"
                    >
                        Send message <Send size={17} />
                    </button>
                    <p className="mt-4 text-center text-xs text-stone-400">
                        Demo form — messages are not sent to a live support inbox yet.
                    </p>
                </form>
            </section>
        </main>
    );
}
