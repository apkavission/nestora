
import Link from "next/link";
import {
    CalendarDays,
    MapPin,
    Users,
    ArrowRight,
    ClipboardList,
} from "lucide-react";

const demoBookings = [
    {
        id: "NEST-DEMO-001",
        property: "Ocean View Villa",
        location: "Bali, Indonesia",
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000",
        checkIn: "12 March 2027",
        checkOut: "16 March 2027",
        guests: 2,
        total: "₹24,000",
        status: "Demo booking",
    },
];

export default function MyBookingsPage() {
    return (
        <main className="min-h-screen bg-[#faf9f6] px-5 py-14 text-[#171a18] dark:bg-[#171a18] dark:text-white sm:px-8 sm:py-20">
            <div className="mx-auto max-w-7xl">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#b17d43]">
                    Your journeys
                </p>
                <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
                    My bookings
                </h1>
                <p className="mt-3 text-stone-600 dark:text-stone-400">
                    View and manage your stay reservations.
                </p>

                <div className="mt-10 space-y-6">
                    {demoBookings.map((booking) => (
                        <article
                            key={booking.id}
                            className="overflow-hidden rounded-3xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-[#1d231f]"
                        >
                            <div className="grid lg:grid-cols-[280px_1fr]">
                                <div
                                    className="min-h-64 bg-cover bg-center"
                                    style={{ backgroundImage: `url("${booking.image}")` }}
                                    role="img"
                                    aria-label={booking.property}
                                />

                                <div className="p-6 sm:p-8">
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <span className="rounded-full bg-[#f4b860]/20 px-3 py-1.5 text-xs font-semibold text-[#95632f] dark:text-[#f4b860]">
                                            {booking.status}
                                        </span>
                                        <span className="text-xs text-stone-400">
                                            Reference: {booking.id}
                                        </span>
                                    </div>

                                    <h2 className="mt-5 text-2xl font-semibold">
                                        {booking.property}
                                    </h2>
                                    <p className="mt-2 flex items-center gap-2 text-sm text-stone-500">
                                        <MapPin size={15} /> {booking.location}
                                    </p>

                                    <div className="mt-7 grid gap-5 sm:grid-cols-3">
                                        <div>
                                            <p className="text-xs text-stone-500">Check-in</p>
                                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                                                <CalendarDays size={16} /> {booking.checkIn}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-stone-500">Check-out</p>
                                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                                                <CalendarDays size={16} /> {booking.checkOut}
                                            </p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-stone-500">Guests</p>
                                            <p className="mt-2 flex items-center gap-2 text-sm font-semibold">
                                                <Users size={16} /> {booking.guests} guests
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-stone-100 pt-5 dark:border-stone-800">
                                        <div>
                                            <p className="text-xs text-stone-500">Demo total</p>
                                            <p className="mt-1 text-xl font-bold">{booking.total}</p>
                                        </div>
                                        <Link
                                            href="/properties"
                                            className="inline-flex items-center gap-2 rounded-full bg-[#173f35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#245548]"
                                        >
                                            Explore more stays <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-8 rounded-2xl border border-dashed border-stone-300 p-6 text-center dark:border-stone-700">
                    <p className="text-sm leading-6 text-stone-500 dark:text-stone-400">
                        These are sample booking details for the frontend preview. Real
                        reservations will appear here after the booking backend is connected.
                    </p>
                </div>

                <div className="mt-10 rounded-3xl bg-[#173f35] p-8 text-white sm:p-10">
                    <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                        <div>
                            <ClipboardList size={28} className="text-[#f4b860]" />
                            <h2 className="mt-4 text-2xl font-semibold">
                                Planning your next getaway?
                            </h2>
                            <p className="mt-2 text-sm text-white/70">
                                Discover a place worth looking forward to.
                            </p>
                        </div>
                        <Link
                            href="/properties"
                            className="inline-flex items-center gap-2 rounded-full bg-[#f4b860] px-6 py-3.5 text-sm font-semibold text-[#171a18] hover:bg-[#e9a94c]"
                        >
                            Browse stays <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
