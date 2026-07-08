export interface GalleryItem {
  id: string;
  title: string;
  tag: "Coffee" | "Desserts" | "Interior" | "Food";
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Artisanal Pour-Over Coffee",
    tag: "Coffee",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-2",
    title: "Signature Sizzling Brownie",
    tag: "Desserts",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-3",
    title: "Cozy Modern Lounge Space",
    tag: "Interior",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-4",
    title: "Waffle Fantasy",
    tag: "Desserts",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-5",
    title: "Golden Hour Espresso",
    tag: "Coffee",
    image: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-6",
    title: "Artisanal Chocolate Mousse",
    tag: "Desserts",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-7",
    title: "Warm Lighting & Coffee Bar",
    tag: "Interior",
    image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-8",
    title: "Fresh Baked Garlic Bread",
    tag: "Food",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-9",
    title: "Premium Pasta Delight",
    tag: "Food",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-10",
    title: "Iced Frappé Float",
    tag: "Coffee",
    image: "https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-11",
    title: "Insta-worthy Corner",
    tag: "Interior",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "g-12",
    title: "Belgian Choc Shake",
    tag: "Desserts",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
  },
];
