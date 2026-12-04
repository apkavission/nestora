
"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import {
    X,
    Mail,
    Phone,
    UserRound,
    Eye,
    EyeOff,
    ArrowLeft,
    ArrowRight,
    ShieldCheck,
    KeyRound,
} from "lucide-react";
import Link from "next/link";
import { setDemoSession } from "@/lib/nestora-auth";

type AuthModalProps = {
    isOpen: boolean;
    onClose: () => void;
    initialMode: "login" | "signup";
    onAuthenticated?: () => void;
};

type LoginMethod = "mpin" | "email" | "phone";
type SignupStep = 1 | 2 | 3;

const DEMO_OTP = "123456";
const DEMO_MPIN = "1234";
const DEMO_EMAIL = "demo@nestora.com";
const DEMO_PASSWORD = "Nestora@123";

const phoneSchema = Yup.object({
    phone: Yup.string()
        .matches(/^\+?[0-9\s-]{8,15}$/, "Enter a valid phone number")
        .required("Phone number is required"),
});

const loginSchema = Yup.object({
    email: Yup.string()
        .email("Enter a valid email")
        .required("Email is required"),
    password: Yup.string()
        .min(8, "Minimum 8 characters")
        .required("Password is required"),
});

const mpinSchema = Yup.object({
    mpin: Yup.string()
        .matches(/^\d{4}$/, "Enter a valid 4-digit MPIN")
        .required("MPIN is required"),
});

const signupSchema = Yup.object({
    name: Yup.string()
        .min(2, "Enter your full name")
        .required("Name is required"),
    email: Yup.string()
        .email("Enter a valid email")
        .required("Email is required"),
    phone: Yup.string()
        .matches(/^\+?[0-9\s-]{8,15}$/, "Enter a valid phone number")
        .required("Phone number is required"),
    password: Yup.string()
        .min(8, "Minimum 8 characters")
        .required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Confirm your password"),
    mpin: Yup.string()
        .matches(/^\d{4}$/, "Enter a 4-digit MPIN")
        .required("MPIN is required"),
    confirmMpin: Yup.string()
        .oneOf([Yup.ref("mpin")], "MPIN does not match")
        .required("Confirm your MPIN"),
});

const inputClass =
    "w-full rounded-xl border border-stone-200 bg-[#faf9f6] px-4 py-3.5 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-[#b17d43] focus:ring-2 focus:ring-[#b17d43]/10 dark:border-stone-600 dark:bg-[#171a18] dark:text-white";

const primaryButtonClass =
    "flex w-full items-center justify-center gap-2 rounded-full bg-[#173f35] py-4 text-sm font-semibold text-white transition hover:bg-[#245b4b] disabled:cursor-not-allowed disabled:opacity-50";

function FieldError({ name }: { name: string }) {
    return (
        <ErrorMessage name={name}>
            {(message) => (
                <p className="mt-1.5 text-xs text-red-500">{message}</p>
            )}
        </ErrorMessage>
    );
}

function OtpInput({
    value,
    onChange,
}: {
    value: string;
    onChange: (value: string) => void;
}) {
    return (
        <input
            value={value}
            onChange={(event) =>
                onChange(event.target.value.replace(/\D/g, "").slice(0, 6))
            }
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="Enter 6-digit OTP"
            className={`${inputClass} tracking-[0.4em]`}
        />
    );
}

export default function AuthModal({
    isOpen,
    onClose,
    initialMode,
    onAuthenticated,
}: AuthModalProps) {
    const [mode, setMode] = useState<"login" | "signup">(initialMode);
    const [loginMethod, setLoginMethod] = useState<LoginMethod>("email");

    const [showPassword, setShowPassword] = useState(false);
    const [showMpin, setShowMpin] = useState(false);
    const [showSignupPassword, setShowSignupPassword] = useState(false);
    const [showSignupMpin, setShowSignupMpin] = useState(false);

    const [signupStep, setSignupStep] = useState<SignupStep>(1);

    const [emailVerified, setEmailVerified] = useState(false);
    const [phoneVerified, setPhoneVerified] = useState(false);

    const [emailOtpSent, setEmailOtpSent] = useState(false);
    const [phoneOtpSent, setPhoneOtpSent] = useState(false);

    const [emailOtp, setEmailOtp] = useState("");
    const [phoneOtp, setPhoneOtp] = useState("");

    const [resendSeconds, setResendSeconds] = useState(0);
    const [phoneForLogin, setPhoneForLogin] = useState("");

    // Sync modal mode with the Navbar button.
    useEffect(() => {
        if (isOpen) {
            setMode(initialMode);
            setLoginMethod("email");
        }
    }, [isOpen, initialMode]);

    // Close modal with Escape.
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen, onClose]);

    // OTP resend countdown.
    useEffect(() => {
        if (resendSeconds <= 0) return;

        const timer = window.setTimeout(() => {
            setResendSeconds((seconds) => Math.max(0, seconds - 1));
        }, 1000);

        return () => window.clearTimeout(timer);
    }, [resendSeconds]);

    function resetSignup() {
        setSignupStep(1);
        setEmailVerified(false);
        setPhoneVerified(false);
        setEmailOtpSent(false);
        setPhoneOtpSent(false);
        setEmailOtp("");
        setPhoneOtp("");
        setResendSeconds(0);
    }

    function switchMode(nextMode: "login" | "signup") {
        setMode(nextMode);
        setLoginMethod("email");
        resetSignup();
    }

    function sendOtp(type: "email" | "phone") {
        if (type === "email") {
            setEmailOtpSent(true);
            setEmailVerified(false);
            setEmailOtp("");
        } else {
            setPhoneOtpSent(true);
            setPhoneVerified(false);
            setPhoneOtp("");
        }

        setResendSeconds(30);
        toast.success(`Demo ${type} OTP sent. Use ${DEMO_OTP}.`);
    }

    function verifyOtp(
        type: "email" | "phone",
        onVerified?: () => void
    ) {
        const otp = type === "email" ? emailOtp : phoneOtp;

        if (otp !== DEMO_OTP) {
            toast.error("Incorrect OTP. Please try again.");
            return;
        }

        if (type === "email") {
            setEmailVerified(true);
            toast.success("Email verified successfully!");
        } else {
            setPhoneVerified(true);
            toast.success("Phone number verified successfully!");
        }

        setResendSeconds(0);
        onVerified?.();
    }

    function finishSignup(values: {
        name: string;
        email: string;
    }) {
        setDemoSession({
            name: values.name,
            email: values.email,
        });

        toast.success("Demo account created successfully!");

        onAuthenticated?.();
        resetSignup();
        onClose();
    }

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-3 backdrop-blur-sm sm:p-6"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="auth-modal-title"
                className="relative my-auto grid w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-2xl dark:bg-[#202620] lg:grid-cols-[0.85fr_1.15fr]"
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close authentication modal"
                    className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm transition hover:bg-stone-100 dark:bg-[#303830] dark:text-white"
                >
                    <X size={19} />
                </button>

                {/* Left visual panel */}
                <div className="relative hidden min-h-[650px] overflow-hidden bg-[#173f35] p-10 text-white lg:flex lg:flex-col lg:justify-between">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-45"
                        style={{
                            backgroundImage:
                                "url(https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1000&q=85)",
                        }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-b from-[#173f35]/40 via-transparent to-[#102b25]" />

                    <div className="relative">
                        <Link
                            href="/"
                            className="text-2xl font-semibold tracking-[0.18em]"
                        >
                            NESTORA
                        </Link>
                        <p className="mt-2 text-xs tracking-[0.2em] text-white/60">
                            STAYS THAT FEEL LIKE HOME
                        </p>
                    </div>

                    <div className="relative">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e3bc8c]">
                            A world of beautiful stays
                        </p>

                        <h2 className="mt-5 text-4xl font-semibold leading-tight">
                            Your next great journey starts here.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-white/70">
                            Discover exceptional places, save your favourites
                            and make every journey memorable.
                        </p>

                        <div className="mt-8 flex items-center gap-3 text-xs text-white/70">
                            <ShieldCheck
                                size={18}
                                className="text-[#e3bc8c]"
                            />
                            A thoughtful stay experience
                        </div>
                    </div>

                    <p className="relative text-xs text-white/40">
                        © NESTORA. All rights reserved.
                    </p>
                </div>

                {/* Right form panel */}
                <div className="max-h-[90vh] overflow-y-auto px-5 py-9 sm:px-9 sm:py-12 lg:px-10">
                    <div className="mb-7 lg:hidden">
                        <p className="text-lg font-bold tracking-[0.18em] text-[#173f35] dark:text-[#e3bc8c]">
                            NESTORA
                        </p>
                    </div>

                    <div className="mb-7">
                        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#b17d43]">
                            {mode === "login" ? "Welcome back" : "Join Nestora"}
                        </p>

                        <h2
                            id="auth-modal-title"
                            className="mt-3 text-3xl font-semibold tracking-tight"
                        >
                            {mode === "login"
                                ? "Sign in to continue"
                                : "Create your account"}
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-stone-500 dark:text-stone-400">
                            {mode === "login"
                                ? "Choose your preferred way to access your account."
                                : "A few quick steps to get your journey started."}
                        </p>
                    </div>

                    {mode === "login" ? (
                        <>
                            {/* Login methods */}
                            <div className="mb-7 grid grid-cols-3 gap-2 rounded-2xl bg-stone-100 p-1 dark:bg-[#303830]">
                                {(
                                    [
                                        ["email", "Email", Mail],
                                        ["mpin", "MPIN", KeyRound],
                                        ["phone", "Phone", Phone],
                                    ] as const
                                ).map(([id, label, Icon]) => (
                                    <button
                                        type="button"
                                        key={id}
                                        onClick={() => setLoginMethod(id)}
                                        className={`flex flex-col items-center gap-1.5 rounded-xl py-3 text-xs font-semibold transition ${loginMethod === id
                                            ? "bg-white text-[#173f35] shadow-sm dark:bg-[#485148] dark:text-white"
                                            : "text-stone-500"
                                            }`}
                                    >
                                        <Icon size={18} />
                                        {label}
                                    </button>
                                ))}
                            </div>

                            {/* Email and password login */}
                            {loginMethod === "email" && (
                                <Formik
                                    initialValues={{
                                        email: "",
                                        password: "",
                                    }}
                                    validationSchema={loginSchema}
                                    onSubmit={(values) => {
                                        if (
                                            values.email.trim().toLowerCase() !== DEMO_EMAIL ||
                                            values.password !== DEMO_PASSWORD
                                        ) {
                                            toast.error(
                                                "Invalid demo email or password."
                                            );
                                            return;
                                        }

                                        setDemoSession({
                                            name: "NESTORA Guest",
                                            email: values.email,
                                        });

                                        toast.success("Demo login successful!");
                                        onAuthenticated?.();
                                        onClose();
                                    }}
                                >
                                    <Form className="space-y-5">
                                        <div>
                                            <label className="mb-2 block text-xs font-bold">
                                                EMAIL ADDRESS
                                            </label>
                                            <Field
                                                name="email"
                                                type="email"
                                                placeholder="you@example.com"
                                                className={inputClass}
                                            />
                                            <FieldError name="email" />
                                        </div>

                                        <div>
                                            <label className="mb-2 block text-xs font-bold">
                                                PASSWORD
                                            </label>

                                            <div className="relative">
                                                <Field
                                                    name="password"
                                                    type={
                                                        showPassword
                                                            ? "text"
                                                            : "password"
                                                    }
                                                    placeholder="Enter password"
                                                    className={`${inputClass} pr-12`}
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setShowPassword(!showPassword)
                                                    }
                                                    aria-label={
                                                        showPassword
                                                            ? "Hide password"
                                                            : "Show password"
                                                    }
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400"
                                                >
                                                    {showPassword ? (
                                                        <EyeOff size={18} />
                                                    ) : (
                                                        <Eye size={18} />
                                                    )}
                                                </button>
                                            </div>

                                            <FieldError name="password" />
                                        </div>

                                        <button
                                            type="submit"
                                            className={primaryButtonClass}
                                        >
                                            Sign in <ArrowRight size={17} />
                                        </button>
                                    </Form>
                                </Formik>
                            )}

                            {/* MPIN login */}
                            {loginMethod === "mpin" && (
                                <Formik
                                    initialValues={{ mpin: "" }}
                                    validationSchema={mpinSchema}
                                    onSubmit={(values) => {
                                        if (values.mpin !== DEMO_MPIN) {
                                            toast.error("Incorrect demo MPIN.");
                                            return;
                                        }

                                        setDemoSession({
                                            name: "NESTORA Guest",
                                            email: DEMO_EMAIL,
                                        });

                                        toast.success("MPIN demo login successful!");
                                        onAuthenticated?.();
                                        onClose();
                                    }}
                                >
                                    <Form className="space-y-5">
                                        <div>
                                            <label className="mb-2 block text-xs font-bold">
                                                4-DIGIT MPIN
                                            </label>

                                            <div className="relative">
                                                <Field
                                                    name="mpin"
                                                    type={
                                                        showMpin
                                                            ? "text"
                                                            : "password"
                                                    }
                                                    maxLength={4}
                                                    inputMode="numeric"
                                                    placeholder="Enter your MPIN"
                                                    className={`${inputClass} pr-12 tracking-[0.5em]`}
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setShowMpin(!showMpin)
                                                    }
                                                    aria-label={
                                                        showMpin
                                                            ? "Hide MPIN"
                                                            : "Show MPIN"
                                                    }
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400"
                                                >
                                                    {showMpin ? (
                                                        <EyeOff size={18} />
                                                    ) : (
                                                        <Eye size={18} />
                                                    )}
                                                </button>
                                            </div>

                                            <FieldError name="mpin" />
                                            <p className="mt-2 text-xs text-stone-400">
                                                Demo MPIN: 1234
                                            </p>
                                        </div>

                                        <button
                                            type="submit"
                                            className={primaryButtonClass}
                                        >
                                            Continue with MPIN
                                        </button>
                                    </Form>
                                </Formik>
                            )}

                            {/* Phone OTP login */}
                            {loginMethod === "phone" && (
                                <Formik
                                    initialValues={{ phone: "" }}
                                    validationSchema={phoneSchema}
                                    onSubmit={(values) => {
                                        setPhoneForLogin(values.phone);
                                        sendOtp("phone");
                                    }}
                                >
                                    <Form className="space-y-5">
                                        <div>
                                            <label className="mb-2 block text-xs font-bold">
                                                PHONE NUMBER
                                            </label>

                                            <Field name="phone">
                                                {({ field, form }: any) => (
                                                    <input
                                                        {...field}
                                                        type="tel"
                                                        placeholder="+91 98765 43210"
                                                        className={inputClass}
                                                        onChange={(event) => {
                                                            form.setFieldValue("phone", event.target.value);
                                                            setPhoneOtpSent(false);
                                                            setPhoneOtp("");
                                                            setPhoneForLogin(event.target.value);
                                                            setResendSeconds(0);
                                                        }}
                                                    />
                                                )}
                                            </Field>

                                            <FieldError name="phone" />
                                        </div>

                                        {phoneOtpSent && (
                                            <div>
                                                <label className="mb-2 block text-xs font-bold">
                                                    ENTER OTP
                                                </label>

                                                <OtpInput
                                                    value={phoneOtp}
                                                    onChange={setPhoneOtp}
                                                />

                                                <p className="mt-2 text-xs text-stone-400">
                                                    Demo OTP: {DEMO_OTP}
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        verifyOtp("phone", () => {
                                                            setDemoSession({
                                                                name: "NESTORA Guest",
                                                                email: phoneForLogin,
                                                            });

                                                            toast.success("Demo phone login successful!");
                                                            onAuthenticated?.();
                                                            onClose();
                                                        })
                                                    }
                                                    className={`${primaryButtonClass} mt-4`}
                                                >
                                                    Verify OTP
                                                </button>

                                                <button
                                                    type="button"
                                                    disabled={resendSeconds > 0}
                                                    onClick={() => sendOtp("phone")}
                                                    className="mt-3 w-full text-sm font-medium text-[#a5743f] disabled:text-stone-400"
                                                >
                                                    {resendSeconds > 0
                                                        ? `Resend OTP in ${resendSeconds}s`
                                                        : "Resend OTP"}
                                                </button>
                                            </div>
                                        )}

                                        {!phoneOtpSent && (
                                            <button
                                                type="submit"
                                                className={primaryButtonClass}
                                            >
                                                Send OTP
                                            </button>
                                        )}
                                    </Form>
                                </Formik>
                            )}
                        </>
                    ) : (
                        <>
                            {/* Signup progress */}
                            <div className="mb-7 flex items-center gap-2">
                                {[1, 2, 3].map((step) => (
                                    <div
                                        key={step}
                                        className={`h-1.5 flex-1 rounded-full ${signupStep >= step
                                            ? "bg-[#b17d43]"
                                            : "bg-stone-200 dark:bg-stone-700"
                                            }`}
                                    />
                                ))}
                            </div>

                            <Formik
                                initialValues={{
                                    name: "",
                                    email: "",
                                    phone: "",
                                    password: "",
                                    confirmPassword: "",
                                    mpin: "",
                                    confirmMpin: "",
                                }}
                                validationSchema={signupSchema}
                                onSubmit={finishSignup}
                            >
                                {({
                                    validateForm,
                                    setTouched,
                                    setFieldValue,
                                    submitForm,
                                }) => (
                                    <Form className="space-y-5">
                                        {/* Signup step 1 */}
                                        {signupStep === 1 && (
                                            <>
                                                <div>
                                                    <label className="mb-2 block text-xs font-bold">
                                                        FULL NAME
                                                    </label>
                                                    <Field
                                                        name="name"
                                                        placeholder="Enter your full name"
                                                        className={inputClass}
                                                    />
                                                    <FieldError name="name" />
                                                </div>

                                                <div>
                                                    <label className="mb-2 block text-xs font-bold">
                                                        EMAIL ADDRESS
                                                    </label>

                                                    <Field
                                                        name="email"
                                                        type="email"
                                                        placeholder="you@example.com"
                                                        className={inputClass}
                                                        onChange={(
                                                            event: React.ChangeEvent<HTMLInputElement>
                                                        ) => {
                                                            setFieldValue(
                                                                "email",
                                                                event.target.value
                                                            );
                                                            setEmailVerified(false);
                                                            setEmailOtpSent(false);
                                                            setEmailOtp("");
                                                            setResendSeconds(0);
                                                        }}
                                                    />

                                                    <FieldError name="email" />
                                                </div>

                                                {emailOtpSent && (
                                                    <div>
                                                        <label className="mb-2 block text-xs font-bold">
                                                            EMAIL OTP
                                                        </label>

                                                        <OtpInput
                                                            value={emailOtp}
                                                            onChange={setEmailOtp}
                                                        />

                                                        <p className="mt-2 text-xs text-stone-400">
                                                            Demo OTP: {DEMO_OTP}
                                                        </p>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                verifyOtp("email")
                                                            }
                                                            className="mt-3 w-full rounded-full border border-[#b17d43] py-3 text-sm font-semibold text-[#a5743f]"
                                                        >
                                                            Verify email OTP
                                                        </button>

                                                        <button
                                                            type="button"
                                                            disabled={resendSeconds > 0}
                                                            onClick={() => sendOtp("email")}
                                                            className="mt-3 w-full text-sm font-medium text-[#a5743f] disabled:text-stone-400"
                                                        >
                                                            {resendSeconds > 0
                                                                ? `Resend OTP in ${resendSeconds}s`
                                                                : "Resend OTP"}
                                                        </button>
                                                    </div>
                                                )}

                                                {emailVerified && (
                                                    <p className="text-sm text-emerald-600">
                                                        Email verified successfully ✓
                                                    </p>
                                                )}

                                                {!emailOtpSent && (
                                                    <button
                                                        type="button"
                                                        onClick={async () => {
                                                            const errors =
                                                                await validateForm();

                                                            if (
                                                                errors.name ||
                                                                errors.email
                                                            ) {
                                                                setTouched({
                                                                    name: true,
                                                                    email: true,
                                                                });
                                                                toast.error(
                                                                    "Please enter your name and a valid email."
                                                                );
                                                                return;
                                                            }

                                                            sendOtp("email");
                                                        }}
                                                        className={primaryButtonClass}
                                                    >
                                                        Send email OTP
                                                    </button>
                                                )}

                                                {emailVerified && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setSignupStep(2)
                                                        }
                                                        className={primaryButtonClass}
                                                    >
                                                        Continue{" "}
                                                        <ArrowRight size={17} />
                                                    </button>
                                                )}
                                            </>
                                        )}

                                        {/* Signup step 2 */}
                                        {signupStep === 2 && (
                                            <>
                                                <div>
                                                    <label className="mb-2 block text-xs font-bold">
                                                        PHONE NUMBER
                                                    </label>

                                                    <Field
                                                        name="phone"
                                                        type="tel"
                                                        placeholder="+91 98765 43210"
                                                        className={inputClass}
                                                        onChange={(
                                                            event: React.ChangeEvent<HTMLInputElement>
                                                        ) => {
                                                            setFieldValue(
                                                                "phone",
                                                                event.target.value
                                                            );
                                                            setPhoneVerified(false);
                                                            setPhoneOtpSent(false);
                                                            setPhoneOtp("");
                                                            setResendSeconds(0);
                                                        }}
                                                    />

                                                    <FieldError name="phone" />
                                                </div>

                                                {phoneOtpSent && (
                                                    <div>
                                                        <label className="mb-2 block text-xs font-bold">
                                                            PHONE OTP
                                                        </label>

                                                        <OtpInput
                                                            value={phoneOtp}
                                                            onChange={setPhoneOtp}
                                                        />

                                                        <p className="mt-2 text-xs text-stone-400">
                                                            Demo OTP: {DEMO_OTP}
                                                        </p>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                verifyOtp("phone")
                                                            }
                                                            className="mt-3 w-full rounded-full border border-[#b17d43] py-3 text-sm font-semibold text-[#a5743f]"
                                                        >
                                                            Verify phone OTP
                                                        </button>

                                                        <button
                                                            type="button"
                                                            disabled={resendSeconds > 0}
                                                            onClick={() => sendOtp("phone")}
                                                            className="mt-3 w-full text-sm font-medium text-[#a5743f] disabled:text-stone-400"
                                                        >
                                                            {resendSeconds > 0
                                                                ? `Resend OTP in ${resendSeconds}s`
                                                                : "Resend OTP"}
                                                        </button>
                                                    </div>
                                                )}

                                                {phoneVerified && (
                                                    <p className="text-sm text-emerald-600">
                                                        Phone verified successfully ✓
                                                    </p>
                                                )}

                                                {!phoneOtpSent && (
                                                    <button
                                                        type="button"
                                                        onClick={async () => {
                                                            const errors =
                                                                await validateForm();

                                                            if (errors.phone) {
                                                                setTouched({
                                                                    phone: true,
                                                                });
                                                                toast.error(
                                                                    "Please enter a valid phone number."
                                                                );
                                                                return;
                                                            }

                                                            sendOtp("phone");
                                                        }}
                                                        className={primaryButtonClass}
                                                    >
                                                        Send phone OTP
                                                    </button>
                                                )}

                                                {phoneVerified && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            setSignupStep(3)
                                                        }
                                                        className={primaryButtonClass}
                                                    >
                                                        Continue{" "}
                                                        <ArrowRight size={17} />
                                                    </button>
                                                )}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSignupStep(1)
                                                    }
                                                    className="w-full py-2 text-sm text-stone-500"
                                                >
                                                    <ArrowLeft
                                                        size={15}
                                                        className="mr-1 inline"
                                                    />
                                                    Back
                                                </button>
                                            </>
                                        )}

                                        {/* Signup step 3 */}
                                        {signupStep === 3 && (
                                            <>
                                                <div>
                                                    <label className="mb-2 block text-xs font-bold">
                                                        CREATE PASSWORD
                                                    </label>

                                                    <div className="relative">
                                                        <Field
                                                            name="password"
                                                            type={
                                                                showSignupPassword
                                                                    ? "text"
                                                                    : "password"
                                                            }
                                                            placeholder="Minimum 8 characters"
                                                            className={`${inputClass} pr-12`}
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setShowSignupPassword(
                                                                    !showSignupPassword
                                                                )
                                                            }
                                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400"
                                                        >
                                                            {showSignupPassword ? (
                                                                <EyeOff size={18} />
                                                            ) : (
                                                                <Eye size={18} />
                                                            )}
                                                        </button>
                                                    </div>

                                                    <FieldError name="password" />
                                                </div>

                                                <div>
                                                    <label className="mb-2 block text-xs font-bold">
                                                        CONFIRM PASSWORD
                                                    </label>
                                                    <Field
                                                        name="confirmPassword"
                                                        type="password"
                                                        placeholder="Re-enter password"
                                                        className={inputClass}
                                                    />
                                                    <FieldError name="confirmPassword" />
                                                </div>

                                                <div>
                                                    <label className="mb-2 block text-xs font-bold">
                                                        CREATE 4-DIGIT MPIN
                                                    </label>

                                                    <div className="relative">
                                                        <Field
                                                            name="mpin"
                                                            type={
                                                                showSignupMpin
                                                                    ? "text"
                                                                    : "password"
                                                            }
                                                            maxLength={4}
                                                            inputMode="numeric"
                                                            placeholder="Choose MPIN"
                                                            className={`${inputClass} pr-12 tracking-[0.4em]`}
                                                        />

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setShowSignupMpin(
                                                                    !showSignupMpin
                                                                )
                                                            }
                                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400"
                                                        >
                                                            {showSignupMpin ? (
                                                                <EyeOff size={18} />
                                                            ) : (
                                                                <Eye size={18} />
                                                            )}
                                                        </button>
                                                    </div>

                                                    <FieldError name="mpin" />
                                                </div>

                                                <div>
                                                    <label className="mb-2 block text-xs font-bold">
                                                        CONFIRM MPIN
                                                    </label>
                                                    <Field
                                                        name="confirmMpin"
                                                        type="password"
                                                        maxLength={4}
                                                        inputMode="numeric"
                                                        placeholder="Re-enter MPIN"
                                                        className={`${inputClass} tracking-[0.4em]`}
                                                    />
                                                    <FieldError name="confirmMpin" />
                                                </div>

                                                <button
                                                    type="button"
                                                    onClick={async () => {
                                                        const errors =
                                                            await validateForm();

                                                        const requiredFields = [
                                                            "password",
                                                            "confirmPassword",
                                                            "mpin",
                                                            "confirmMpin",
                                                        ] as const;

                                                        const hasErrors =
                                                            requiredFields.some(
                                                                (field) =>
                                                                    Boolean(errors[field])
                                                            );

                                                        if (hasErrors) {
                                                            setTouched({
                                                                password: true,
                                                                confirmPassword: true,
                                                                mpin: true,
                                                                confirmMpin: true,
                                                            });

                                                            toast.error(
                                                                "Please correct the highlighted fields."
                                                            );
                                                            return;
                                                        }

                                                        if (
                                                            !emailVerified ||
                                                            !phoneVerified
                                                        ) {
                                                            toast.error(
                                                                "Please verify your email and phone number first."
                                                            );
                                                            return;
                                                        }

                                                        await submitForm();
                                                    }}
                                                    className={primaryButtonClass}
                                                >
                                                    Create my account
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSignupStep(2)
                                                    }
                                                    className="w-full py-2 text-sm text-stone-500"
                                                >
                                                    <ArrowLeft
                                                        size={15}
                                                        className="mr-1 inline"
                                                    />
                                                    Back
                                                </button>
                                            </>
                                        )}
                                    </Form>
                                )}
                            </Formik>
                        </>
                    )}

                    {/* Switch login/signup */}
                    <div className="mt-8 border-t border-stone-200 pt-6 text-center dark:border-stone-700">
                        <p className="text-sm text-stone-500 dark:text-stone-400">
                            {mode === "login"
                                ? "New to NESTORA?"
                                : "Already have an account?"}

                            <button
                                type="button"
                                onClick={() =>
                                    switchMode(
                                        mode === "login" ? "signup" : "login"
                                    )
                                }
                                className="ml-2 font-bold text-[#a5743f] hover:underline"
                            >
                                {mode === "login"
                                    ? "Create account"
                                    : "Sign in"}
                            </button>
                        </p>
                    </div>

                    <p className="mt-5 text-center text-[11px] leading-5 text-stone-400">
                        Demo interface only. OTP: 123456 · MPIN: 1234
                        <br />
                        Email: demo@nestora.com · Password: Nestora@123
                    </p>
                </div>
            </div>
        </div>
    );
}
