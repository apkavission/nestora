
import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { destinations } from "@/data/properties";

export default function Destinations() {
    return (
        <section className="bg-[#faf9f6] py-24 dark:bg-[#171a18]">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">

                <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div>
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#b17d43]">
                            The world awaits
                        </span>

                        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-stone-900 dark:text-white md:text-5xl">
                            Explore by destination
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-stone-500 dark:text-stone-400 md:text-base">
                            From tropical hideaways to breathtaking mountain escapes,
                            discover places that inspire your next journey.
                        </p>
                    </div>

                    <Link
                        href="/properties"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-[#173f35] transition hover:gap-4 dark:text-[#e3bc8c]"
                    >
                        Explore all destinations
                        <ArrowUpRight size={18} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {destinations.map((destination, index) => (
                        <Link
                            key={destination.name}
                            href={`/properties?destination=${encodeURIComponent(destination.name)}`}
                            className="destination-card group relative h-[340px] overflow-hidden rounded-2xl"
                        >
                            <div
                                className="destination-image absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                style={{
                                    backgroundImage: `url(https://images.unsplash.com/${destination.image}?auto=format&fit=crop&w=900&q=85)`,
                                }}
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
                                <div>
                                    <div className="mb-2 flex items-center gap-1.5 text-xs text-white/80">
                                        <MapPin size={13} />
                                        {destination.country}
                                    </div>

                                    <h3 className="text-2xl font-semibold">
                                        {destination.name}
                                    </h3>

                                    <p className="mt-1 text-sm text-white/75">
                                        {destination.stays}
                                    </p>
                                </div>

                                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-white/10 backdrop-blur-md transition duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-[#173f35]">
                                    <ArrowUpRight size={20} />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>

            </div>
        </section>
    );
}
