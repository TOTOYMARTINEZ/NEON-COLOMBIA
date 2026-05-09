export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export const CATEGORIES: { id: string; label: string; video?: string }[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'conjuntos', label: 'Conjuntos', video: 'https://orcbzvsnbnyvhsjibhdx.supabase.co/storage/v1/object/public/VIDEO%20CONJUNTOS/video%20conjuntos%20ok.mp4' },
  { id: 'vestidos', label: 'Falda short y vestidos', video: 'https://orcbzvsnbnyvhsjibhdx.supabase.co/storage/v1/object/public/VIDEO%20%20vestido/video%20vestido.mp4' },
  { id: 'enterizos', label: 'Enterizos y leggins', video: 'https://orcbzvsnbnyvhsjibhdx.supabase.co/storage/v1/object/public/enterizo%202/Movement_of_sportswear_202604181405.mp4' },
  { id: 'buzos', label: 'Buzos', video: 'https://orcbzvsnbnyvhsjibhdx.supabase.co/storage/v1/object/public/video%20chaquetas/about_this_video_202604181434.mp4' },
  { id: 'top', label: 'Top', video: 'https://orcbzvsnbnyvhsjibhdx.supabase.co/storage/v1/object/public/v/Movement_of_sportswear_202604172134.mp4' },
  { id: 'bikers', label: 'Bikers y short running', video: 'https://orcbzvsnbnyvhsjibhdx.supabase.co/storage/v1/object/public/video%20chaquetas/Movement_of_sportswear_202604181452.mp4' },
];

const generateProducts = (category: string, count: number): Product[] => {
  return Array.from({ length: count }).map((_, i) => ({
    id: `${category}-${i}`,
    name: `${category.charAt(0).toUpperCase() + category.slice(1)} Neon ${i + 1}`,
    price: Math.floor(Math.random() * (150000 - 50000) + 50000),
    image: `https://picsum.photos/seed/${category}-${i}/400/600`,
    category,
  }));
};

export const PRODUCTS: Record<string, Product[]> = {
  conjuntos: generateProducts('conjuntos', 6),
  vestidos: generateProducts('vestidos', 6),
  enterizos: generateProducts('enterizos', 6),
  buzos: generateProducts('buzos', 6),
  top: generateProducts('top', 6),
  bikers: generateProducts('bikers', 6),
};
