export interface Experience {
  id: number;
  title: string;
  category: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  duration: string;
  image: string;
  tag: string;
  featured?: boolean;
}

export const categories = [
  { id: 'all', label: 'Tout', icon: '✦' },
  { id: 'aventure', label: 'Aventure', icon: '⛰' },
  { id: 'gastronomie', label: 'Gastronomie', icon: '🍷' },
  { id: 'culture', label: 'Culture', icon: '🎭' },
  { id: 'bien-etre', label: 'Bien-être', icon: '🧘' },
  { id: 'nature', label: 'Nature', icon: '🌿' },
];

export const experiences: Experience[] = [
  {
    id: 1,
    title: 'Vol en montgolfière au lever du soleil',
    category: 'aventure',
    location: 'Provence, France',
    price: 189,
    rating: 4.9,
    reviews: 342,
    duration: '3h',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    tag: 'Best-seller',
    featured: true,
  },
  {
    id: 2,
    title: 'Atelier cuisine avec un chef étoilé',
    category: 'gastronomie',
    location: 'Lyon, France',
    price: 95,
    rating: 4.8,
    reviews: 218,
    duration: '4h',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
    tag: 'Nouveau',
    featured: true,
  },
  {
    id: 3,
    title: 'Dégustation de vins en cave centenaire',
    category: 'gastronomie',
    location: 'Bordeaux, France',
    price: 75,
    rating: 4.7,
    reviews: 156,
    duration: '2h30',
    image: 'https://images.unsplash.com/photo-1510812431401-41e2bd2701d2?w=800&q=80',
    tag: 'Populaire',
  },
  {
    id: 4,
    title: 'Cours de surf pour débutants',
    category: 'aventure',
    location: 'Biarritz, France',
    price: 65,
    rating: 4.6,
    reviews: 289,
    duration: '2h',
    image: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=800&q=80',
    tag: 'Été',
  },
  {
    id: 5,
    title: 'Retraite yoga en pleine nature',
    category: 'bien-etre',
    location: 'Annecy, France',
    price: 120,
    rating: 4.9,
    reviews: 174,
    duration: '1 jour',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    tag: 'Détente',
    featured: true,
  },
  {
    id: 6,
    title: 'Visite nocturne secrète de Paris',
    category: 'culture',
    location: 'Paris, France',
    price: 55,
    rating: 4.8,
    reviews: 412,
    duration: '3h',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800&q=80',
    tag: 'Unique',
  },
  {
    id: 7,
    title: 'Randonnée guidée dans les Calanques',
    category: 'nature',
    location: 'Marseille, France',
    price: 45,
    rating: 4.7,
    reviews: 198,
    duration: '5h',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
    tag: 'Nature',
  },
  {
    id: 8,
    title: 'Spectacle flamenco authentique',
    category: 'culture',
    location: 'Barcelone, Espagne',
    price: 68,
    rating: 4.9,
    reviews: 267,
    duration: '2h',
    image: 'https://images.unsplash.com/photo-1504609770536-a671a48629ce?w=800&q=80',
    tag: 'Culture',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Camille R.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    text: 'Une expérience magique ! Le vol en montgolfière restera gravé dans ma mémoire pour toujours.',
    rating: 5,
    experience: 'Vol en montgolfière',
  },
  {
    id: 2,
    name: 'Thomas M.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    text: "L'atelier cuisine était incroyable. Le chef est passionné et les plats délicieux.",
    rating: 5,
    experience: 'Atelier cuisine',
  },
  {
    id: 3,
    name: 'Sophie L.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    text: "La visite nocturne de Paris m'a révélé une ville que je ne connaissais pas. Fascinant !",
    rating: 5,
    experience: 'Visite nocturne Paris',
  },
];

export const stats = [
  { value: '12 000+', label: 'Expériences vécues' },
  { value: '850+', label: 'Activités uniques' },
  { value: '4.9', label: 'Note moyenne' },
  { value: '98%', label: 'Clients satisfaits' },
];
