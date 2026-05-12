export interface Product {
  id: string;
  name: string;
  price: number;
  category: "bags" | "cloth" | "tshirt";
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Canvas Tote Bag",
    price: 45,
    category: "bags",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500&h=500&fit=crop",
    description: "Durable canvas tote bag for everyday use",
  },
  {
    id: "2",
    name: "Leather Crossbody",
    price: 120,
    category: "bags",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop",
    description: "Premium leather crossbody bag",
  },
  {
    id: "7",
    name: "Minimalist Backpack",
    price: 85,
    category: "bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    description: "Water-resistant minimalist backpack for work and travel",
  },
  {
    id: "8",
    name: "Classic Duffle Bag",
    price: 110,
    category: "bags",
    image: "https://images.unsplash.com/photo-1550800366-07abed84fb2c?w=500&h=500&fit=crop",
    description: "Spacious duffle bag perfect for weekend getaways",
  },
  {
    id: "3",
    name: "Linen Dress",
    price: 85,
    category: "cloth",
    image: "https://images.unsplash.com/photo-1595777707802-c7d7ecad90d8?w=500&h=500&fit=crop",
    description: "Lightweight linen dress for warm days",
  },
  {
    id: "4",
    name: "Cotton Shirt",
    price: 55,
    category: "cloth",
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=500&fit=crop",
    description: "Classic cotton button-up shirt",
  },
  {
    id: "5",
    name: "Minimalist T-Shirt",
    price: 35,
    category: "tshirt",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    description: "Premium cotton t-shirt in neutral colors",
  },
  {
    id: "6",
    name: "Classic White Tee",
    price: 28,
    category: "tshirt",
    image: "https://images.unsplash.com/photo-1582084284860-dc5a4a66f0b9?w=500&h=500&fit=crop",
    description: "Timeless white t-shirt",
  },
];
