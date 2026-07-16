const defaultProducts = [
  {
    id: 1,
    name: "AirBeat Pro Headphones",
    category: "Electronics",
    price: 4999,
    oldPrice: 6999,
    rating: 4.8,
    stock: 18,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1641563786213-185d68345426?auto=format&fit=crop&w=1200&q=85",
    description: "Immersive wireless headphones with active noise cancellation, rich bass and 36-hour battery life.",
    features: ["Active noise cancellation", "36-hour battery", "Low-latency gaming mode", "Type-C fast charging"]
  },
  {
    id: 2,
    name: "Pulse X Smartwatch",
    category: "Electronics",
    price: 3299,
    oldPrice: 4499,
    rating: 4.6,
    stock: 24,
    badge: "New",
    image: "https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?auto=format&fit=crop&w=1200&q=85",
    description: "A bright AMOLED smartwatch with health tracking, Bluetooth calling and more than 100 sports modes.",
    features: ["1.96-inch AMOLED display", "Bluetooth calling", "Heart-rate and SpO2", "IP68 water resistance"]
  },
  {
    id: 3,
    name: "Urban Sprint Sneakers",
    category: "Fashion",
    price: 2799,
    oldPrice: 3999,
    rating: 4.7,
    stock: 12,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1680204101489-2c1319c872b2?auto=format&fit=crop&w=1200&q=85",
    description: "Lightweight everyday sneakers with breathable mesh, flexible cushioning and a street-ready silhouette.",
    features: ["Breathable knit upper", "Memory foam insole", "Anti-slip sole", "Lightweight construction"]
  },
  {
    id: 4,
    name: "Metro Carry Backpack",
    category: "Fashion",
    price: 1899,
    oldPrice: 2599,
    rating: 4.5,
    stock: 30,
    badge: "Value Pick",
    image: "https://images.unsplash.com/photo-1583300418584-8332e32b710e?auto=format&fit=crop&w=1200&q=85",
    description: "A minimal water-resistant backpack with a padded laptop sleeve and organised storage for daily use.",
    features: ["Fits up to 16-inch laptop", "Water-resistant fabric", "Hidden security pocket", "Padded shoulder straps"]
  },
  {
    id: 5,
    name: "SnapGo Mirrorless Camera",
    category: "Electronics",
    price: 44999,
    oldPrice: 52999,
    rating: 4.9,
    stock: 7,
    badge: "Premium",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=85",
    description: "A compact mirrorless camera for creators with crisp 4K video, fast autofocus and excellent low-light output.",
    features: ["24.2MP sensor", "4K video recording", "Eye-detection autofocus", "Wi-Fi and Bluetooth"]
  },
  {
    id: 6,
    name: "CloudRest Office Chair",
    category: "Home",
    price: 8499,
    oldPrice: 10999,
    rating: 4.7,
    stock: 9,
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=85",
    description: "An ergonomic mesh office chair with adjustable lumbar support, headrest and a reclining backrest.",
    features: ["Adjustable lumbar support", "Breathable mesh back", "3D armrests", "135° recline"]
  },
  {
    id: 7,
    name: "Nova One Smartphone",
    category: "Electronics",
    price: 18999,
    oldPrice: 21999,
    rating: 4.4,
    stock: 15,
    badge: "Hot Deal",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85",
    description: "A stylish 5G smartphone with a smooth 120Hz display, all-day battery and AI-enhanced camera system.",
    features: ["6.7-inch 120Hz display", "50MP dual camera", "5000mAh battery", "8GB RAM + 128GB storage"]
  },
  {
    id: 8,
    name: "HydraSteel Bottle",
    category: "Lifestyle",
    price: 799,
    oldPrice: 1099,
    rating: 4.6,
    stock: 42,
    badge: "Eco Choice",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=85",
    description: "A double-wall stainless-steel bottle that keeps drinks cold for 24 hours and hot for 12 hours.",
    features: ["750ml capacity", "BPA-free", "Leak-proof lid", "Double-wall insulation"]
  }
];

function getProducts() {
  const custom = JSON.parse(localStorage.getItem("orangecart_custom_products") || "[]");
  return [...defaultProducts, ...custom];
}
