
export type Property = {
    id: number;
    slug: string;
    name: string;
    location: string;
    category: string;
    image: string;
    rating: number;
    reviews: number;
    price: number;
    guests: number;
    bedrooms: number;
    bathrooms: number;
    featured: boolean;
    badge?: string;
};

export const properties: Property[] = [
    {
        id: 1,
        slug: "ocean-view-villa",
        name: "The Ocean View Villa",
        location: "Ubud, Bali",
        category: "Villas",
        image: "photo-1613490493576-7fde63acd811",
        rating: 4.98,
        reviews: 124,
        price: 285,
        guests: 6,
        bedrooms: 3,
        bathrooms: 3,
        featured: true,
        badge: "Guest favourite",
    },
    {
        id: 2,
        slug: "santorini-white-house",
        name: "Santorini White House",
        location: "Oia, Santorini",
        category: "Beachfront",
        image: "photo-1571896349842-33c89424de2d",
        rating: 4.96,
        reviews: 98,
        price: 320,
        guests: 4,
        bedrooms: 2,
        bathrooms: 2,
        featured: true,
        badge: "Exceptional stay",
    },
    {
        id: 3,
        slug: "alpine-mountain-chalet",
        name: "Alpine Mountain Chalet",
        location: "Zermatt, Switzerland",
        category: "Cabins",
        image: "photo-1449158743715-0a90ebb6d2d8",
        rating: 4.95,
        reviews: 87,
        price: 240,
        guests: 5,
        bedrooms: 3,
        bathrooms: 2,
        featured: true,
    },
    {
        id: 4,
        slug: "maldives-water-retreat",
        name: "Maldives Water Retreat",
        location: "North Malé, Maldives",
        category: "Beachfront",
        image: "photo-1514282401047-d79a71a590e8",
        rating: 4.99,
        reviews: 156,
        price: 450,
        guests: 2,
        bedrooms: 1,
        bathrooms: 1,
        featured: true,
        badge: "Rare find",
    },
    {
        id: 5,
        slug: "modern-city-residence",
        name: "Modern City Residence",
        location: "Dubai, UAE",
        category: "Apartments",
        image: "photo-1600607687939-ce8a6c25118c",
        rating: 4.91,
        reviews: 76,
        price: 180,
        guests: 4,
        bedrooms: 2,
        bathrooms: 2,
        featured: true,
    },
    {
        id: 6,
        slug: "forest-hideaway",
        name: "Forest Hideaway",
        location: "Ubud, Bali",
        category: "Cabins",
        image: "photo-1448375240586-882707db888b",
        rating: 4.97,
        reviews: 63,
        price: 195,
        guests: 3,
        bedrooms: 1,
        bathrooms: 1,
        featured: true,
    },
];

export const destinations = [
    {
        name: "Bali",
        country: "Indonesia",
        stays: "120+ stays",
        image: "photo-1537996194471-e657df975ab4",
    },
    {
        name: "Santorini",
        country: "Greece",
        stays: "85+ stays",
        image: "photo-1533105079780-92b9be482077",
    },
    {
        name: "Swiss Alps",
        country: "Switzerland",
        stays: "64+ stays",
        image: "photo-1464822759023-fed622ff2c3b",
    },
    {
        name: "Maldives",
        country: "Indian Ocean",
        stays: "92+ stays",
        image: "photo-1514282401047-d79a71a590e8",
    },
];
