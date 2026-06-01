import { randomUUID } from "crypto";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  country?: string;
  password: string;
  photo?: string;
  created_at: string;
}

export interface Voyage {
  id: string;
  destination: string;
  country: string;
  description: string;
  price: number;
  duration: number;
  image: string;
  category: string;
  available_spots: number;
  rating: number;
  departure_dates: string[];
}

export interface Reservation {
  id: string;
  user_id: string;
  voyage_id: string;
  voyage: Voyage;
  departure_date: string;
  passengers: number;
  total_price: number;
  status: "en_attente" | "confirmee" | "annulee";
  created_at: string;
}

export interface PaymentMethod {
  id: string;
  user_id: string;
  type: "visa" | "mastercard" | "amex";
  last4: string;
  expiry: string;
  holder: string;
  is_default: boolean;
}

export interface Payment {
  id: string;
  user_id: string;
  reservation_id: string;
  amount: number;
  status: "reussi" | "echec" | "en_attente";
  method: string;
  created_at: string;
  description: string;
}

const users = new Map<string, User>();
const tokens = new Map<string, string>();
const reservations = new Map<string, Reservation>();
const paymentMethods = new Map<string, PaymentMethod>();
const payments = new Map<string, Payment>();

export const voyages: Voyage[] = [
  {
    id: "1",
    destination: "Paris",
    country: "France",
    description: "Découvrez la ville lumière, ses musées, sa gastronomie et la tour Eiffel.",
    price: 899,
    duration: 7,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&q=80",
    category: "Europe",
    available_spots: 12,
    rating: 4.8,
    departure_dates: ["2026-06-15", "2026-07-01", "2026-08-10"],
  },
  {
    id: "2",
    destination: "Marrakech",
    country: "Maroc",
    description: "Perdez-vous dans les souks colorés et profitez des palais de la ville rouge.",
    price: 599,
    duration: 5,
    image: "https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=600&q=80",
    category: "Afrique",
    available_spots: 20,
    rating: 4.7,
    departure_dates: ["2026-05-20", "2026-06-10", "2026-07-15"],
  },
  {
    id: "3",
    destination: "Istanbul",
    country: "Turquie",
    description: "Vivez la rencontre unique de l'Orient et de l'Occident entre mosquées et bazars.",
    price: 749,
    duration: 6,
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=600&q=80",
    category: "Moyen-Orient",
    available_spots: 15,
    rating: 4.6,
    departure_dates: ["2026-06-01", "2026-07-20", "2026-09-05"],
  },
  {
    id: "4",
    destination: "Dubaï",
    country: "Émirats Arabes Unis",
    description: "Luxe, architecture futuriste et désert dorée au cœur des Émirats.",
    price: 1299,
    duration: 8,
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80",
    category: "Moyen-Orient",
    available_spots: 8,
    rating: 4.9,
    departure_dates: ["2026-06-25", "2026-08-01", "2026-10-15"],
  },
  {
    id: "5",
    destination: "Barcelone",
    country: "Espagne",
    description: "Architecture Gaudí, plages méditerranéennes et vie nocturne animée.",
    price: 649,
    duration: 5,
    image: "https://images.unsplash.com/photo-1583422409516-2895a77efded?w=600&q=80",
    category: "Europe",
    available_spots: 18,
    rating: 4.7,
    departure_dates: ["2026-05-30", "2026-07-10", "2026-08-20"],
  },
  {
    id: "6",
    destination: "Rome",
    country: "Italie",
    description: "La ville éternelle vous offre le Colisée, le Vatican et la dolce vita.",
    price: 699,
    duration: 6,
    image: "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=600&q=80",
    category: "Europe",
    available_spots: 14,
    rating: 4.8,
    departure_dates: ["2026-06-05", "2026-07-25", "2026-09-10"],
  },
  {
    id: "7",
    destination: "Bangkok",
    country: "Thaïlande",
    description: "Temples bouddhistes, street food époustouflant et marchés flottants.",
    price: 1099,
    duration: 10,
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&q=80",
    category: "Asie",
    available_spots: 10,
    rating: 4.5,
    departure_dates: ["2026-07-05", "2026-08-15", "2026-11-01"],
  },
  {
    id: "8",
    destination: "New York",
    country: "États-Unis",
    description: "La ville qui ne dort jamais — Times Square, Central Park, et Broadway.",
    price: 1499,
    duration: 8,
    image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=600&q=80",
    category: "Amériques",
    available_spots: 6,
    rating: 4.9,
    departure_dates: ["2026-06-20", "2026-08-05", "2026-10-01"],
  },
  {
    id: "9",
    destination: "Maldives",
    country: "Maldives",
    description: "Îles de rêve, eaux turquoise cristallines et bungalows sur pilotis.",
    price: 2199,
    duration: 7,
    image: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=600&q=80",
    category: "Océan Indien",
    available_spots: 4,
    rating: 5.0,
    departure_dates: ["2026-07-15", "2026-09-01", "2026-12-20"],
  },
  {
    id: "10",
    destination: "Tokyo",
    country: "Japon",
    description: "Tradition et modernité, temples ancestraux et quartiers néons de Shibuya.",
    price: 1799,
    duration: 10,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=600&q=80",
    category: "Asie",
    available_spots: 9,
    rating: 4.9,
    departure_dates: ["2026-06-10", "2026-08-25", "2026-10-20"],
  },
];

export const store = {
  users,
  tokens,
  reservations,
  paymentMethods,
  payments,

  createToken(email: string): string {
    const token = randomUUID();
    tokens.set(token, email);
    return token;
  },

  getUserByToken(token: string): User | undefined {
    const email = tokens.get(token);
    if (!email) return undefined;
    return users.get(email);
  },

  invalidateToken(token: string): void {
    tokens.delete(token);
  },

  getUserReservations(userId: string): Reservation[] {
    return Array.from(reservations.values()).filter(
      (r) => r.user_id === userId
    );
  },

  getUserPayments(userId: string): Payment[] {
    return Array.from(payments.values()).filter(
      (p) => p.user_id === userId
    );
  },

  getUserPaymentMethods(userId: string): PaymentMethod[] {
    return Array.from(paymentMethods.values()).filter(
      (m) => m.user_id === userId
    );
  },
};
