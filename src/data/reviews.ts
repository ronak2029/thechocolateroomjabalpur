export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  avatar: string;
}

export const REVIEWS: Review[] = [
  {
    id: "r-1",
    name: "Aishwarya Sharma",
    role: "Local Guide",
    rating: 5,
    text: "THE CHOCOLATE ROOM is by far the most aesthetic cafe in Jabalpur! Their Belgian Mint Hot Chocolate is pure bliss, and the waffle is a masterpiece. Exceptional service and gorgeous interiors.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "r-2",
    name: "Rohan Verma",
    role: "Food Blogger",
    rating: 5,
    text: "A chocolate lover's absolute paradise. The sizzling brownie sizzler is standard-setting. The espresso cortado is perfectly pulled too, which is a rare find. Definitely recommend visiting for late night cravings.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "r-3",
    name: "Kriti Sen",
    role: "Regular Guest",
    rating: 5,
    text: "The perfect spot for working remotely or meeting friends. Spacing between tables is great, the lighting is warm, and the chocolate freakshake is huge! Staff are incredibly friendly and attentive.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
  },
  {
    id: "r-4",
    name: "Aniket Dwivedi",
    role: "Coffee Enthusiast",
    rating: 4.8,
    text: "Being a coffee snob, I'm very selective. TCR Jabalpur serves an outstanding cappuccino. The espresso quality is premium, and the hazelnut hot chocolate is legendary. 10/10 visual presentation.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
  },
];
