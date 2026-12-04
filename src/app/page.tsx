
import Hero from "@/components/home/hero";
import Destinations from "@/components/home/destinations";
import FeaturedProperties from "@/components/home/featured-properties";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#faf9f6] text-stone-900 dark:bg-[#171a18] dark:text-white">
     
      <Hero />
      <Destinations />
      <FeaturedProperties />
    </main>
  );
}
