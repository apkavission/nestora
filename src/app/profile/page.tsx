
"use client";

import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    Save,
    CalendarDays,
} from "lucide-react";

const schema = Yup.object({
    name: Yup.string().min(2, "Enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().matches(/^[0-9+\-\s()]{7,18}$/, "Enter a valid phone number"),
});

export default function ProfilePage() {
    const [editing, setEditing] = useState(false);

    const formik = useFormik({
        initialValues: {
            name: "Demo Guest",
            email: "demo@nestora.com",
            phone: "",
        },
        validationSchema: schema,
        onSubmit: (values) => {
            console.log("Demo profile:", values);
            setEditing(false);
            toast.success("Demo profile updated");
        },
    });

    const fieldClass =
        "w-full rounded-xl border border-stone-200 bg-[#faf9f6] px-4 py-3.5 text-sm outline-none focus:border-[#b17d43] dark:border-stone-700 dark:bg-[#171a18] dark:text-white";

    return (
        <main className="min-h-screen bg-[#faf9f6] px-5 py-14 dark:bg-[#171a18] sm:px-8 sm:py-20">
            <div className="mx-auto max-w-5xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b17d43]">
                    Your account
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#171a18] dark:text-white">
                    My profile
                </h1>
                <p className="mt-3 text-stone-600 dark:text-stone-400">
                    Manage your personal information and account details.
                </p>

                <div className="mt-10 grid gap-7 lg:grid-cols-[0.7fr_1.3fr]">
                    <aside className="rounded-3xl bg-[#173f35] p-7 text-white">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/15">
                            <UserRound size={36} />
                        </div>
                        <h2 className="mt-6 text-2xl font-semibold">Demo Guest</h2>
                        <p className="mt-2 text-sm text-white/65">Nestora guest account</p>
                        <div className="mt-8 border-t border-white/15 pt-6">
                            <p className="flex items-center gap-2 text-sm text-white/75">
                                <ShieldCheck size={17} /> Demo account
                            </p>
                            <p className="mt-4 flex items-center gap-2 text-sm text-white/75">
                                <CalendarDays size={17} /> Profile preview
                            </p>
                        </div>
                        <p className="mt-8 text-xs leading-6 text-white/50">
                            This is sample profile information. It is not connected to a
                            registered user account.
                        </p>
                    </aside>

                    <section className="rounded-3xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-[#1d231f] sm:p-9">
                        <div className="flex flex-wrap items-center justify-between gap-4">
                            <div>
                                <h2 className="text-xl font-semibold text-[#171a18] dark:text-white">
                                    Personal information
                                </h2>
                                <p className="mt-1 text-sm text-stone-500">
                                    Your basic contact details.
                                </p>
                            </div>
                            {!editing && (
                                <button
                                    type="button"
                                    onClick={() => setEditing(true)}
                                    className="rounded-full border border-stone-200 px-5 py-2.5 text-sm font-semibold hover:border-[#b17d43] dark:border-stone-700"
                                >
                                    Edit profile
                                </button>
                            )}
                        </div>

                        <form onSubmit={formik.handleSubmit} className="mt-8 space-y-5">
                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                                    <UserRound size={16} /> Full name
                                </label>
                                <input
                                    name="name"
                                    disabled={!editing}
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
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                                    <Mail size={16} /> Email address
                                </label>
                                <input
                                    name="email"
                                    type="email"
                                    disabled={!editing}
                                    className={fieldClass}
                                    value={formik.values.email}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.email && formik.errors.email && (
                                    <p className="mt-1 text-xs text-red-500">{formik.errors.email}</p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-medium">
                                    <Phone size={16} /> Phone number
                                </label>
                                <input
                                    name="phone"
                                    disabled={!editing}
                                    placeholder="Add your phone number"
                                    className={fieldClass}
                                    value={formik.values.phone}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                />
                                {formik.touched.phone && formik.errors.phone && (
                                    <p className="mt-1 text-xs text-red-500">{formik.errors.phone}</p>
                                )}
                            </div>

                            {editing && (
                                <div className="flex flex-wrap gap-3 pt-3">
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-2 rounded-full bg-[#173f35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#245548]"
                                    >
                                        <Save size={16} /> Save changes
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            formik.resetForm();
                                            setEditing(false);
                                        }}
                                        className="rounded-full border border-stone-200 px-6 py-3 text-sm font-semibold dark:border-stone-700"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            )}
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}
