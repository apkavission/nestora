
import Link from "next/link";
import {
    ArrowRight,
    Heart,
    ShieldCheck,
    Sparkles,
    Compass,
    House,
    Users,
    Leaf,
} from "lucide-react";

const values = [
    {
        icon: Heart,
        title: "Thoughtful hospitality",
        description:
            "Every detail matters. We believe a memorable stay begins with thoughtful spaces and a welcoming experience.",
    },
    {
        icon: ShieldCheck,
        title: "Comfort & confidence",
        description:
            "We want guests to feel comfortable exploring their options and choosing a stay that suits their journey.",
    },
    {
        icon: Sparkles,
        title: "Distinctive spaces",
        description:
            "From peaceful retreats to stylish city homes, we celebrate places with character and personality.",
    },
    {
        icon: Leaf,
        title: "Travel with intention",
        description:
            "We believe the best journeys leave room to slow down, discover something new and feel at home.",
    },
];

export default function AboutPage() {
    return (
        <main className="overflow-hidden bg-[#faf9f6] text-[#171a18] dark:bg-[#171a18] dark:text-white">
            {/* Hero */}
            <section className="relative px-5 pb-20 pt-20 sm:px-8 sm:pb-28 sm:pt-28">
                <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#d6a66c]/10 blur-3xl" />
                <div className="absolute -bottom-20 -left-32 h-80 w-80 rounded-full bg-[#173f35]/10 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#b17d43]/30 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#a36d35]">
                            <Sparkles size={14} />
                            The Nestora story
                        </span>

                        <h1 className="mt-7 max-w-xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                            More than a stay.
                            <span className="mt-2 block text-[#b17d43]">
                                A feeling of home.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-lg text-base leading-8 text-stone-600 dark:text-stone-300 sm:text-lg">
                            We believe every journey deserves a place that feels just right.
                            Nestora is built around the idea that where you stay can become
                            one of the most meaningful parts of where you go.
                        </p>

                        <div className="mt-9 flex flex-wrap gap-4">
                            <Link
                                href="/properties"
                                className="inline-flex items-center gap-2 rounded-full bg-[#173f35] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#245548]"
                            >
                                Explore stays
                                <ArrowRight size={17} />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex items-center gap-2 rounded-full border border-stone-300 px-7 py-4 text-sm font-semibold transition hover:border-[#b17d43] hover:text-[#b17d43] dark:border-stone-700"
                            >
                                Get in touch
                            </Link>
                        </div>
                    </div>

                    <div className="relative mx-auto w-full max-w-xl">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#173f35] via-[#315e4d] to-[#b17d43] p-7 sm:p-10">
                            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full border border-white/15" />
                            <div className="absolute -right-4 -top-4 h-64 w-64 rounded-full border border-white/15" />
                            <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full border border-white/15" />

                            <div className="relative flex h-full flex-col justify-between">
                                <div className="flex items-center justify-between">
                                    <span className="text-2xl font-bold tracking-tight text-white">
                                        nestora<span className="text-[#f4b860]">.</span>
                                    </span>
                                    <House className="text-white/80" size={28} />
                                </div>

                                <div className="mx-auto flex h-48 w-48 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm sm:h-60 sm:w-60">
                                    <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/30 bg-white/10 sm:h-44 sm:w-44">
                                        <Heart size={64} strokeWidth={1} className="text-[#f4b860]" />
                                    </div>
                                </div>

                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f4b860]">
                                        Find your place
                                    </p>
                                    <p className="mt-3 max-w-sm text-3xl font-medium leading-tight text-white sm:text-4xl">
                                        Stay somewhere that feels like you.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="absolute -bottom-6 -left-3 rounded-2xl border border-stone-200/70 bg-white p-4 shadow-xl dark:border-stone-700 dark:bg-[#222824] sm:-left-8 sm:p-5">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4b860]/20 text-[#a36d35]">
                                    <Compass size={22} />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold">Made for journeys</p>
                                    <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
                                        Discover a different kind of stay
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Introduction */}
            <section className="border-y border-stone-200/70 bg-white px-5 py-20 dark:border-stone-800 dark:bg-[#1d231f] sm:px-8 sm:py-28">
                <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b17d43]">
                            Who we are
                        </p>
                        <h2 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                            A fresh perspective on getting away.
                        </h2>
                    </div>

                    <div className="space-y-6 text-base leading-8 text-stone-600 dark:text-stone-300 sm:text-lg">
                        <p>
                            Nestora is a hospitality and stay-discovery brand inspired by
                            the simple idea that travel should feel personal. A beautiful
                            place is more than its walls, views or interiors. It is the
                            memories you make while you are there.
                        </p>
                        <p>
                            Whether you are planning a relaxing escape, a family holiday or
                            a change of scenery, we want to make discovering your next stay
                            feel simple, inspiring and enjoyable.
                        </p>
                        <p>
                            Our vision is to bring together distinctive places and people
                            who appreciate comfort, thoughtful design and meaningful
                            experiences.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="px-5 py-20 sm:px-8 sm:py-28">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-2xl text-center">
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b17d43]">
                            What matters to us
                        </p>
                        <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                            The values behind every journey
                        </h2>
                        <p className="mt-5 leading-7 text-stone-600 dark:text-stone-300">
                            The principles that shape the kind of stay experience we want
                            to create.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <div
                                    key={value.title}
                                    className="rounded-3xl border border-stone-200/80 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#b17d43]/50 hover:shadow-xl dark:border-stone-800 dark:bg-[#1d231f]"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#173f35]/10 text-[#173f35] dark:bg-[#f4b860]/10 dark:text-[#f4b860]">
                                        <Icon size={26} strokeWidth={1.7} />
                                    </div>
                                    <h3 className="mt-7 text-xl font-semibold">
                                        {value.title}
                                    </h3>
                                    <p className="mt-4 text-sm leading-7 text-stone-600 dark:text-stone-400">
                                        {value.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Experience */}
            <section className="bg-[#173f35] px-5 py-20 text-white sm:px-8 sm:py-28">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#f4b860]">
                            The Nestora experience
                        </p>
                        <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
                            Your next chapter starts with the right place.
                        </h2>
                        <p className="mt-6 max-w-xl leading-8 text-white/75">
                            Discover places that inspire you to explore, unwind and make
                            every moment count. Your next memorable journey could begin
                            with a simple stay.
                        </p>

                        <Link
                            href="/properties"
                            className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#f4b860] px-7 py-4 text-sm font-semibold text-[#171a18] transition hover:bg-[#e9a94c]"
                        >
                            Discover our stays
                            <ArrowRight size={17} />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-8">
                            <House size={30} className="text-[#f4b860]" />
                            <h3 className="mt-7 text-xl font-semibold">Unique places</h3>
                            <p className="mt-3 text-sm leading-6 text-white/65">
                                Find spaces with their own character and charm.
                            </p>
                        </div>

                        <div className="mt-10 rounded-3xl border border-white/15 bg-white/10 p-6 sm:p-8">
                            <Users size={30} className="text-[#f4b860]" />
                            <h3 className="mt-7 text-xl font-semibold">Every journey</h3>
                            <p className="mt-3 text-sm leading-6 text-white/65">
                                From solo escapes to time spent together.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="px-5 py-20 text-center sm:px-8 sm:py-24">
                <div className="mx-auto max-w-3xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b17d43]">
                        Ready when you are
                    </p>
                    <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                        Let your next journey begin.
                    </h2>
                    <p className="mx-auto mt-5 max-w-xl leading-7 text-stone-600 dark:text-stone-300">
                        Explore our collection and find a place that feels right for your
                        next getaway.
                    </p>
                    <Link
                        href="/properties"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#173f35] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#245548]"
                    >
                        Explore stays
                        <ArrowRight size={17} />
                    </Link>
                </div>
            </section>
        </main>
    );
}
