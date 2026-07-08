export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  subcategory?: string;
  image: string;
  isPopular?: boolean;
  isChefSpecial?: boolean;
}

export const CATEGORIES = [
  "Signature Cocoa",
  "Coffee & Tea",
  "Thick Shakes",
  "Waffles & Pancakes",
  "Desserts & Sundaes",
  "Savory Bites",
  "Pizzas & Pastas",
  "Burgers & Paninos",
  "Mocktails & Shots",
];

export const MENU_ITEMS: MenuItem[] = [
  // ==========================================
  // SIGNATURE COCOA
  // ==========================================
  // Italian Hot Chocolates
  {
    id: "sc-ihc-1",
    name: "Classic Hot Chocolate",
    description: "Rich, creamy, thick milk chocolate made from only the finest quality French cocoa. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "sc-ihc-2",
    name: "Hazelnut Hot Chocolate",
    description: "Select hazelnuts covered in nougat caramel & drowned in thin Dutch cocoa. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ihc-3",
    name: "Caramel Hot Chocolate",
    description: "Vigorous & aromatic caramel melted to excellent vanilla cocoa. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ihc-4",
    name: "Dark Hot Chocolate",
    description: "For the chocolate connoisseur, a rich, intensely flavoured dark chocolate with premium cocoa beans. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "sc-ihc-5",
    name: "Tiramisu Hot Chocolate",
    description: "A seductively creamy classic chocolate with undertones of coffee, mascarpone & cocoa. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ihc-6",
    name: "Kids Hot Chocolate",
    description: "Rich, creamy, thick milk chocolate made with vermicelli & colorful M&M chocolates. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ihc-7",
    name: "Jamaican Rum Hot Chocolate",
    description: "Exquisite Caribbean rum flavor served to tantalize your taste buds. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ihc-8",
    name: "Bourbon Whiskey Hot Chocolate",
    description: "A smooth bourbon whiskey flavor given in the rich form of hot chocolate. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ihc-9",
    name: "Torroncino Hot Chocolate",
    description: "From the Sicilian tradition, a splendid equilibrium of honey, almonds & nougat, elegantly amalgamated in fine cocoa. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ihc-10",
    name: "Hot Chocolate with Crunchy Magic Balls",
    description: "Whipped milk chocolate topped with balls of chocolate coated waffles. Choose Cuddle Cup (₹129) or Warming Mug (₹149).",
    price: 129,
    category: "Signature Cocoa",
    subcategory: "Italian Hot Chocolate",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=800"
  },
  // Choctails
  {
    id: "sc-ct-1",
    name: "Classic Chocolate Choctail",
    description: "Rich, creamy, thick milk chocolate made from only the finest quality French cocoa.",
    price: 189,
    category: "Signature Cocoa",
    subcategory: "Choctails",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "sc-ct-2",
    name: "Hazelnut Choctail",
    description: "Hazelnuts & nougat caramel drowned in thin Dutch cocoa.",
    price: 189,
    category: "Signature Cocoa",
    subcategory: "Choctails",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ct-3",
    name: "Caramel Choctail",
    description: "Vigorous & aromatic caramel melted to excellent vanilla cocoa.",
    price: 189,
    category: "Signature Cocoa",
    subcategory: "Choctails",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ct-4",
    name: "Dark Choctail",
    description: "For the chocolate connoisseur, a rich, intensely flavoured dark chocolate choctail.",
    price: 189,
    category: "Signature Cocoa",
    subcategory: "Choctails",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "sc-ct-5",
    name: "Tiramisu Choctail",
    description: "A classic choctail with undertones of coffee, mascarpone and cocoa.",
    price: 189,
    category: "Signature Cocoa",
    subcategory: "Choctails",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ct-6",
    name: "Torroncino Choctail",
    description: "Almond flavoured rich, creamy choctail, garnished with almond flakes, an equilibrium of honey & nougats.",
    price: 189,
    category: "Signature Cocoa",
    subcategory: "Choctails",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-ct-7",
    name: "Coffee Nirvana",
    description: "A smooth blend of cream & coffee, drenched with chocolate sauce, topped up with a shot of whipped cream and coffee beans.",
    price: 189,
    category: "Signature Cocoa",
    subcategory: "Choctails",
    image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=800"
  },
  // Chocolate Bombs
  {
    id: "sc-cb-1",
    name: "Choco Surprise Bomb",
    description: "A gorgeous chocolate shell bomb that melts away under hot fudge, revealing a delicious surprise.",
    price: 299,
    category: "Signature Cocoa",
    subcategory: "Chocolate Bombs",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "sc-cb-2",
    name: "Choco Ecstasy Bomb",
    description: "The ultimate chocolate bomb filled with rich fudge, cake, and chocolatey goodness.",
    price: 299,
    category: "Signature Cocoa",
    subcategory: "Chocolate Bombs",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-cb-3",
    name: "Choco Lava Bomb",
    description: "Warm chocolate bomb containing a molten liquid chocolate core.",
    price: 299,
    category: "Signature Cocoa",
    subcategory: "Chocolate Bombs",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-cb-4",
    name: "Choco Brownie Bomb",
    description: "Chocolate bomb combined with walnut brownie pieces inside. Available in Dark, Milk, or White Chocolate.",
    price: 299,
    category: "Signature Cocoa",
    subcategory: "Chocolate Bombs",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  // Chocolate Fondue
  {
    id: "sc-cf-1",
    name: "Dark Fondue",
    description: "Rich, creamy, thick dark chocolate made from only the finest quality French cocoa. Served with gourmet dips.",
    price: 349,
    category: "Signature Cocoa",
    subcategory: "Chocolate Fondue",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "sc-cf-2",
    name: "Milk Fondue",
    description: "Rich, creamy, thick milk chocolate made from only the finest quality French cocoa. Served with gourmet dips.",
    price: 349,
    category: "Signature Cocoa",
    subcategory: "Chocolate Fondue",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-cf-3",
    name: "White Fondue",
    description: "Rich, creamy, thick white chocolate made from only the finest quality French cocoa. Served with gourmet dips.",
    price: 349,
    category: "Signature Cocoa",
    subcategory: "Chocolate Fondue",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-cf-4",
    name: "Nutella Fondue",
    description: "Rich, creamy, thick milk chocolate mixed with Nutella, served with brownie cubes, choco sticks, cookies, muffins, and banana.",
    price: 349,
    category: "Signature Cocoa",
    subcategory: "Chocolate Fondue",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "sc-cf-5",
    name: "Traditional Cheese Fondue",
    description: "The classic Swiss favourite cheese sauce served with grilled panini sticks, french fries, skinned potato wedges & chilli garlic pops.",
    price: 389,
    category: "Signature Cocoa",
    subcategory: "Chocolate Fondue",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sc-cf-6",
    name: "Curry Fondue",
    description: "Savory curry fondue served with selection of dips: TCR cookie, brownie, muffin, choco sticks, marshmallow, seasonal fruits.",
    price: 389,
    category: "Signature Cocoa",
    subcategory: "Chocolate Fondue",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&q=80&w=800"
  },

  // ==========================================
  // COFFEE & TEA
  // ==========================================
  // Coffee
  {
    id: "ct-c-1",
    name: "Espresso Coffee",
    description: "A single, intense shot of our signature freshly pulled espresso.",
    price: 49,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-c-2",
    name: "Americano",
    description: "Espresso shots diluted with hot water for a smooth, black coffee experience.",
    price: 79,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-c-3",
    name: "Cappuccino",
    description: "Classic espresso with equal parts steamed milk and thick milk foam.",
    price: 99,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ct-c-4",
    name: "Café Latte",
    description: "Espresso with steamed milk and a thin layer of microfoam on top.",
    price: 109,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-c-5",
    name: "Café Moch",
    description: "Cappuccino or café latte mixed with rich melted chocolate.",
    price: 129,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-c-6",
    name: "Cookie Crumble Coffee",
    description: "Cappuccino served with delicious crunchy chip cookies to enhance your taste buds.",
    price: 139,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-c-7",
    name: "Hazelnut Coffee",
    description: "One shot of hazelnut, one shot of vanilla syrup, and espresso with steamed milk.",
    price: 139,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-c-8",
    name: "Caramel Macchiato (Hot)",
    description: "A sweet cappuccino prepared with buttery caramel syrup for coffee lovers.",
    price: 139,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-c-9",
    name: "Mugguccino",
    description: "A gigantic, double-sized mug of our classic creamy cappuccino.",
    price: 179,
    category: "Coffee & Tea",
    subcategory: "Specialty Coffee",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=800"
  },
  // Tea
  {
    id: "ct-t-1",
    name: "Chai Latte",
    description: "A creamy and lightly spiced tea latte.",
    price: 69,
    category: "Coffee & Tea",
    subcategory: "Premium Teas",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-t-2",
    name: "Earl Grey Tea",
    description: "Classic black tea scented with oil of bergamot orange.",
    price: 69,
    category: "Coffee & Tea",
    subcategory: "Premium Teas",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-t-3",
    name: "Green Tea",
    description: "Light and refreshing premium green tea.",
    price: 69,
    category: "Coffee & Tea",
    subcategory: "Premium Teas",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-t-4",
    name: "Masala Tea",
    description: "Traditional Indian spiced milk tea brewed with ginger and cardamom.",
    price: 69,
    category: "Coffee & Tea",
    subcategory: "Premium Teas",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ct-t-5",
    name: "English Breakfast Tea",
    description: "Robust and full-bodied traditional black tea blend.",
    price: 69,
    category: "Coffee & Tea",
    subcategory: "Premium Teas",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800"
  },
  // Frozen Coffee
  {
    id: "ct-fc-1",
    name: "Diet Iced Coffee",
    description: "A refreshing, sugar-free cold coffee option.",
    price: 139,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-fc-2",
    name: "Iced Cappuccino",
    description: "A perfect, refreshing blend of espresso and chilled foamed milk over ice.",
    price: 139,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-fc-3",
    name: "Iced Café Americano",
    description: "Espresso shots blended over ice with a zesty coffee kick.",
    price: 139,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-fc-4",
    name: "Coffee Frappe",
    description: "A perfect icy blend of rich espresso, milk, and vanilla ice cream.",
    price: 159,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-fc-5",
    name: "Irish Coffee (Frozen)",
    description: "Cold coffee with a kick of non-alcoholic Irish cream flavor and vanilla cream.",
    price: 179,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-fc-6",
    name: "Almond Coffee (Frozen)",
    description: "Classic espresso blend with crunchy almond flakes and vanilla ice cream.",
    price: 179,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-fc-7",
    name: "Triple Sec Coffee (Frozen)",
    description: "Cold coffee with a unique kick of orange-flavored triple sec syrup and vanilla cream.",
    price: 179,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-fc-8",
    name: "TCR's Coffee",
    description: "A premium cold coffee blended with our signature chocolate sauce, topped with whipped cream.",
    price: 199,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ct-fc-9",
    name: "Iced Caramel Macchiato",
    description: "On-the-rocks cold coffee with sweet caramel sauce and a vanilla punch.",
    price: 199,
    category: "Coffee & Tea",
    subcategory: "Frozen Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  // Belgian Frappes
  {
    id: "ct-bf-1",
    name: "Double Choco Chip Frappe",
    description: "Choco chips and milk blended with ice and ice cream, topped with cream and chocolate drizzle.",
    price: 199,
    category: "Coffee & Tea",
    subcategory: "Belgian Frappe",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ct-bf-2",
    name: "Choco Crunch Mocha",
    description: "Cold mocha topped with crushed biscotti and chocolate crunchies.",
    price: 199,
    category: "Coffee & Tea",
    subcategory: "Belgian Frappe",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-bf-3",
    name: "Nutella Frappe",
    description: "A smooth blend with Nutella paste, milk & ice cream, topped with ice cream.",
    price: 199,
    category: "Coffee & Tea",
    subcategory: "Belgian Frappe",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "ct-bf-4",
    name: "Peanut Butter Almond Frappe",
    description: "A blend of peanut butter paste, milk, ice cream & chocolate sauce, topped with ice cream with a coating of milk chocolates, peanut & almond sprinkles.",
    price: 199,
    category: "Coffee & Tea",
    subcategory: "Belgian Frappe",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ct-bf-5",
    name: "Mocha Frappe",
    description: "A delightfully sweet and creamy combination of mocha sauce, our signature frappe and fresh milk blended with ice, topped with whipped cream.",
    price: 199,
    category: "Coffee & Tea",
    subcategory: "Belgian Frappe",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&q=80&w=800"
  },

  // ==========================================
  // THICK SHAKES
  // ==========================================
  // Old School Shakes
  {
    id: "ts-oss-1",
    name: "Oreo Cookie Shake",
    description: "Vanilla ice cream blended with crushed Oreo cookies, topped with whipped cream & Oreo cookie.",
    price: 189,
    category: "Thick Shakes",
    subcategory: "Old School Shake",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ts-oss-2",
    name: "Black Forest Shake",
    description: "A slice of classic Black Forest cake blended with chocolate ice cream, topped with whipped cream & Swiss chocolate.",
    price: 189,
    category: "Thick Shakes",
    subcategory: "Old School Shake",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ts-oss-3",
    name: "Cookie & Cream Shake",
    description: "Our famous chocolate chip cookie blended with milk, vanilla ice cream, topped with whipped cream & cookie.",
    price: 189,
    category: "Thick Shakes",
    subcategory: "Old School Shake",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ts-oss-4",
    name: "Kit Kat Shake",
    description: "The famous crunchy Kit Kat chocolate bar blended with chocolate ice cream, topped with whipped cream & Kit Kat.",
    price: 189,
    category: "Thick Shakes",
    subcategory: "Old School Shake",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ts-oss-5",
    name: "Dutch Truffle Cake Shake",
    description: "A chocolate shake so sinful and rich, you might want to go for a confession.",
    price: 189,
    category: "Thick Shakes",
    subcategory: "Old School Shake",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "ts-oss-6",
    name: "Brownie Shake",
    description: "Our homemade chocolate brownie blended with vanilla ice cream and topped with whipped cream.",
    price: 189,
    category: "Thick Shakes",
    subcategory: "Old School Shake",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ts-oss-7",
    name: "M & M Shake",
    description: "Get nostalgic with a childhood favourite candy shake. It still tastes as good!",
    price: 199,
    category: "Thick Shakes",
    subcategory: "Old School Shake",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ts-oss-8",
    name: "Ferrero Rocher Shake",
    description: "Crunchy chunks of Ferrero in perfect blend with vanilla ice cream and rich chocolate sauce.",
    price: 249,
    category: "Thick Shakes",
    subcategory: "Old School Shake",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  // Freaky Shakes
  {
    id: "ts-fs-1",
    name: "Banoffee Pie Shake",
    description: "Fresh bananas, caramel, toffee & pie biscuit blended together to make a monstrous freaky shake.",
    price: 299,
    category: "Thick Shakes",
    subcategory: "Freaky Shake",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ts-fs-2",
    name: "Wild Chocolate Indulgence Shake",
    description: "Chocolate & brownie blended freaky shake served in a mason jar, filled up with lots of chocolate brownie & goodies.",
    price: 299,
    category: "Thick Shakes",
    subcategory: "Freaky Shake",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "ts-fs-3",
    name: "Freaky Waffle Shake",
    description: "In-house favourite waffle blended with caramel and served in a mason jar, piled with fresh waffles & toppings.",
    price: 299,
    category: "Thick Shakes",
    subcategory: "Freaky Shake",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ts-fs-4",
    name: "Red Velvet Shake",
    description: "Red velvet blended freaky shake served in a mason jar & filled up with delicious sweet goodies.",
    price: 299,
    category: "Thick Shakes",
    subcategory: "Freaky Shake",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },

  // ==========================================
  // WAFFLES & PANCAKES
  // ==========================================
  // Waffle Wonders
  {
    id: "wp-ww-1",
    name: "Waffle Wonder (One Serve)",
    description: "Warm, freshly baked classic waffle served with butter and sugar.",
    price: 209,
    category: "Waffles & Pancakes",
    subcategory: "Waffle Wonders",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-ww-2",
    name: "Waffle Wonder (Two Serves)",
    description: "Double serving of our warm, freshly baked classic waffle.",
    price: 259,
    category: "Waffles & Pancakes",
    subcategory: "Waffle Wonders",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-ww-3",
    name: "Sugar Rush Waffle",
    description: "Warm waffle with butter. Served with choice of maple syrup or melted chocolate, dusted with icing sugar.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Waffle Wonders",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "wp-ww-4",
    name: "Oreo Waffle",
    description: "Warm Belgian waffles made with Oreo cookies blend and topped with crushed Oreo cookies.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Waffle Wonders",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-ww-5",
    name: "Honey Dew Waffle",
    description: "Warm waffle with butter and fresh honey. Served with choice of maple syrup or melted chocolate, and icing sugar.",
    price: 329,
    category: "Waffles & Pancakes",
    subcategory: "Waffle Wonders",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-ww-6",
    name: "Eskimo Waffle",
    description: "2 scoops of vanilla and chocolate ice cream on a warm waffle, served with chocolate sauce, crunchy waffle balls, and chocolate chips.",
    price: 329,
    category: "Waffles & Pancakes",
    subcategory: "Waffle Wonders",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "wp-ww-7",
    name: "Nutella Waffle",
    description: "Warm Belgian waffle served with a generous layer of rich Nutella spread.",
    price: 329,
    category: "Waffles & Pancakes",
    subcategory: "Waffle Wonders",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "wp-ww-8",
    name: "Peanut Butter Waffle",
    description: "Warm waffle spread with peanut butter paste, melted milk chocolate, and caramel sauce, served with vanilla ice cream.",
    price: 329,
    category: "Waffles & Pancakes",
    subcategory: "Waffle Wonders",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  // Mini Pancakes
  {
    id: "wp-mp-1",
    name: "Choc-o-Block Pancake",
    description: "Mini chocolate pancakes with classic chocolate sauce, vanilla ice cream & a sprinkle of chocolate chips.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "wp-mp-2",
    name: "Choc 'n' Troppo Pancake",
    description: "Buttermilk mini pancakes served with walnuts, fresh cream, chocolate ice cream & our signature chocolate sauce.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-mp-3",
    name: "Our Famous Pancakes Stacks",
    description: "A delicious stack of pancakes served with your choice of whipped butter, fresh cream, or ice cream, and maple syrup.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-mp-4",
    name: "Bananarama",
    description: "Two mini pancakes layered with fresh banana, topped with vanilla ice cream, dressed with maple syrup & dusted with icing sugar.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-mp-5",
    name: "Strawberry Patch Pancake (Seasonal)",
    description: "Vanilla pancakes with fresh strawberries, cream, vanilla ice cream & sweet strawberry syrup.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-mp-6",
    name: "Double Delight Pancake",
    description: "One vanilla and one chocolate pancake served with vanilla and chocolate ice cream, chocolate sauce, and chocolate chips.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "wp-mp-7",
    name: "The Chunk Munk",
    description: "Mini pancakes topped with Nutella, sweet flakes, fresh banana, vanilla ice cream, and premium caramel sauce.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-mp-8",
    name: "Hey Fruity Cake",
    description: "Vanilla pancakes topped with apple, banana, strawberries, raisins, and almond flakes, served with maple syrup.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-mp-9",
    name: "Death By Chocolate Pancake",
    description: "To die for double layered chocolate pancakes with cherry, fresh cream & chocolate ice cream, drizzled with chocolate sauce.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "wp-mp-10",
    name: "Apple Cinnamon Pancake",
    description: "Mini pancakes topped with spiced apple chunks, a dash of cinnamon, and sweet maple syrup.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Mouth-Watering Mini Pancakes",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=80&w=800"
  },
  // Chocizza
  {
    id: "wp-cz-1",
    name: "Brownie Fudge Chocizza",
    description: "Chocolate pizza base smothered with our own mix of dark & milk chocolate sauce, walnut brownie & red velvet brownie topped with white chocolate shavings & cherries.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Chocizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "wp-cz-2",
    name: "Nutella Banana Chocizza",
    description: "Chocolate pizza base smothered with our own mix of dark & milk chocolate sauce, grilled bananas and marshmallows.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Chocizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-cz-3",
    name: "Peanut Butter Cup Chocizza",
    description: "Chocolate pizza base smothered with peanut butter, white chocolate buttons, baked and topped with white chocolate shavings & spreaded vermicelli.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Chocizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "wp-cz-4",
    name: "Choco Ecstasy Surprise Pizza",
    description: "Chocolate pizza base smothered with our own mix of dark & milk chocolate sauce, chocolate sponge cake & lots of chocolate.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Chocizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "wp-cz-5",
    name: "Banana Marshmallow Chocizza",
    description: "Chocolate pizza base smothered with rich dark chocolate, sliced banana, and fluffy sweet marshmallows.",
    price: 299,
    category: "Waffles & Pancakes",
    subcategory: "Chocizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800"
  },

  // ==========================================
  // DESSERTS & SUNDAES
  // ==========================================
  // Pastry & Dessert
  {
    id: "ds-pd-1",
    name: "The Chocolate Room Cookie",
    description: "Big white or dark chocolate chunk and nut cookies served with our hot chocolate sauce.",
    price: 49,
    category: "Desserts & Sundaes",
    subcategory: "Pastry & Dessert",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-pd-2",
    name: "The Chocolate Room Brownie",
    description: "Rich, dense chocolate brownie served with hot chocolate sauce.",
    price: 99,
    category: "Desserts & Sundaes",
    subcategory: "Pastry & Dessert",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ds-pd-3",
    name: "The Chocolate Room Muffin",
    description: "Seriously rich chocolate muffin topped with hot chocolate sauce.",
    price: 99,
    category: "Desserts & Sundaes",
    subcategory: "Pastry & Dessert",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-pd-4",
    name: "The Chocolate Room Mousse",
    description: "Our famous delicious chocolate cream mousse.",
    price: 99,
    category: "Desserts & Sundaes",
    subcategory: "Pastry & Dessert",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-pd-5",
    name: "The Chocolate Room Pudding",
    description: "Our famous delicious chocolate pudding added with crunchy chocolate chips.",
    price: 109,
    category: "Desserts & Sundaes",
    subcategory: "Pastry & Dessert",
    image: "https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800"
  },
  // Sundaes
  {
    id: "ds-s-1",
    name: "The Chocolate Room Brownie Sundae",
    description: "Warm chocolate fudge brownie with nuts, melted chocolate and vanilla ice cream.",
    price: 179,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ds-s-2",
    name: "Chocolate Molten Pudding Sundae",
    description: "Chocolate pudding with vanilla ice cream and hot chocolate sauce.",
    price: 179,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-s-3",
    name: "Choc Fudge",
    description: "A classic chocolate fudge sundae you can't resist, loaded with vanilla gelato and hot fudge.",
    price: 179,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-s-4",
    name: "Ecstasy Sundae",
    description: "Our special chocolate excess pastry served with ice cream and hot chocolate sauce.",
    price: 179,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-s-5",
    name: "Mousse Made Of Pure Chocolate",
    description: "Premium chocolate mousse served with fresh whipped cream, cherries, banana and chocolate sauce.",
    price: 179,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-s-6",
    name: "Chocolate Lava Lava Sundae",
    description: "Simmering hot melted chocolate under a brownie crust, served with vanilla ice cream. It's not like we didn't warn you!",
    price: 199,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "ds-s-7",
    name: "Chocolate Chocolate Sundae",
    description: "Delicious chocolate chip muffin crushed with ice cream and topped with nuts & chocolate sauce & chocolate sprinkles.",
    price: 199,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-s-8",
    name: "Smoking Brownie",
    description: "Our special walnut brownie served on a hot sizzler plate with vanilla ice cream & hot chocolate sauce.",
    price: 199,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ds-s-9",
    name: "Chocolate Avalanche",
    description: "Chocolate mousse, brownie, sponge and chocolate truffle served together to treat you. The ultimate indulgence.",
    price: 249,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "ds-s-10",
    name: "Thank God Its Sundae",
    description: "Chocolate mousse, chocolate brownie, chocolate fudge and chocolate truffles, topped with chocolate ice cream. A chocolate craver's dream.",
    price: 249,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-s-11",
    name: "Monti's Madagascar",
    description: "Chocolate & vanilla ice cream, Oreo cookie crumble, banana, whipped cream with premium caramel sauce, vanilla sponge with red velvet topping.",
    price: 249,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-s-12",
    name: "Havana Club",
    description: "Chocolate & vanilla ice cream, peanut butter crush, chocolate brownie, crushed biscottis, whipped cream, hot chocolate fudge sauce and almond flakes.",
    price: 249,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ds-s-13",
    name: "Chocolate Sizzler",
    description: "Chocolate, chocolate & chocolate served on a hot sizzling plate, drenched in bubbling fudge.",
    price: 249,
    category: "Desserts & Sundaes",
    subcategory: "Gourmet Sundaes",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800"
  },

  // ==========================================
  // SAVORY BITES
  // ==========================================
  // Just Bites (Sides)
  {
    id: "sb-jb-1",
    name: "French Fries",
    description: "Classic golden crispy potato french fries.",
    price: 109,
    category: "Savory Bites",
    subcategory: "Just Bites",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-jb-2",
    name: "Masala Fries",
    description: "Crispy french fries tossed in a spicy Indian masala blend.",
    price: 129,
    category: "Savory Bites",
    subcategory: "Just Bites",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-jb-3",
    name: "Potato Wedges",
    description: "Crispy, seasoned thick-cut potato wedges.",
    price: 129,
    category: "Savory Bites",
    subcategory: "Just Bites",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-jb-4",
    name: "Cheesy Garlic Pops",
    description: "Crispy bite-sized garlic potato pops with a cheese center.",
    price: 129,
    category: "Savory Bites",
    subcategory: "Just Bites",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-jb-5",
    name: "Schezwan Fries",
    description: "Crispy potato fries topped with spicy Schezwan sauce and mixed veggies.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Just Bites",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-jb-6",
    name: "Salsa Mexican Fries",
    description: "French fries served with warm cheese sauce, Mexican salsa & sour cream.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Just Bites",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "sb-jb-7",
    name: "Peri Peri Fries",
    description: "French fries served with cheese sauce, peri peri sauce & sour cream.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Just Bites",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-jb-8",
    name: "Poutine",
    description: "Hot french fries topped with orange cheddar cheese sauce & sour cream.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Just Bites",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800"
  },
  // Breads & More
  {
    id: "sb-bm-1",
    name: "Garlic Bread",
    description: "Toasted slices of bread brushed with garlic butter and herbs.",
    price: 129,
    category: "Savory Bites",
    subcategory: "Breads & More",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-bm-2",
    name: "Cheesy Garlic Bread",
    description: "Oven baked cheesy garlic bread with a bubbly layer of mozzarella.",
    price: 129,
    category: "Savory Bites",
    subcategory: "Breads & More",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "sb-bm-3",
    name: "Chilli & Corn Garlic Bread",
    description: "Garlic bread topped with cheese, red chillies & sweet corn.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Breads & More",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-bm-4",
    name: "Exotic Garlic Bread",
    description: "Garlic bread topped with cheese, black olives, jalapenos, tomatoes & onions.",
    price: 169,
    category: "Savory Bites",
    subcategory: "Breads & More",
    image: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  // Cheesy Italian Toast
  {
    id: "sb-cit-1",
    name: "Onion & Capsicum Cheesy Italian Toast",
    description: "Oven baked onion & capsicum cheesy Italian toast.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Cheesy Italian Toast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-cit-2",
    name: "Tomato & Onion Cheesy Italian Toast",
    description: "Oven baked tomato & onion cheesy Italian toast.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Cheesy Italian Toast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-cit-3",
    name: "Sweet Corn & Chilli Cheesy Italian Toast",
    description: "Cheesy toast made with sweet corn & green chilli.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Cheesy Italian Toast",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800"
  },
  // Mexican Bells
  {
    id: "sb-mb-1",
    name: "Cheese Nachos",
    description: "Crispy and fresh tortilla chips served with warm nacho cheese sauce and Mexican salsa on the side.",
    price: 149,
    category: "Savory Bites",
    subcategory: "Mexican Bells",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "sb-mb-2",
    name: "Nachos Supreme",
    description: "Warm nachos cheese sauce top up on the crispy tortilla chips, garnished with hearty beans, chopped capsicums, jalapeno & olives.",
    price: 169,
    category: "Savory Bites",
    subcategory: "Mexican Bells",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "sb-mb-3",
    name: "Nachos Bellgrande",
    description: "A large platter of tortilla chips covered with hearty beans, warm cheese sauce, diced ripe tomatoes, jalapeno, olives, and pickled gherkins.",
    price: 189,
    category: "Savory Bites",
    subcategory: "Mexican Bells",
    image: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },

  // ==========================================
  // PIZZAS & PASTAS
  // ==========================================
  // Italian Thin Crust Pizza
  {
    id: "pp-itp-1",
    name: "Margherita Pizza",
    description: "A traditional Italian thin crust pizza with loads of mozzarella cheese.",
    price: 249,
    category: "Pizzas & Pastas",
    subcategory: "Italian Thin Crust Pizza",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "pp-itp-2",
    name: "Neapolitan Pizza",
    description: "A traditional Italian thin crust pizza with onion, capsicum, tomato & mozzarella cheese.",
    price: 249,
    category: "Pizzas & Pastas",
    subcategory: "Italian Thin Crust Pizza",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pp-itp-3",
    name: "Veg Supreme Pizza",
    description: "A traditional Italian thin crust pizza with onion, capsicum, tomato, jalapeno, black olives & mozzarella cheese.",
    price: 249,
    category: "Pizzas & Pastas",
    subcategory: "Italian Thin Crust Pizza",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pp-itp-4",
    name: "Spicy Paneer Pizza",
    description: "A traditional Italian thin crust pizza with spicy BBQ paneer, black olives, capsicum, onion & mozzarella cheese.",
    price: 249,
    category: "Pizzas & Pastas",
    subcategory: "Italian Thin Crust Pizza",
    image: "https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  // Pastas
  {
    id: "pp-p-1",
    name: "Mediterranean Pasta",
    description: "Devilishly spicy chilli in tomato herb sauce with black olives & bell peppers.",
    price: 299,
    category: "Pizzas & Pastas",
    subcategory: "Gourmet Pastas",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pp-p-2",
    name: "Al-funghi Pasta",
    description: "Penne pasta & sliced mushrooms in delicious creamy cheese sauce.",
    price: 299,
    category: "Pizzas & Pastas",
    subcategory: "Gourmet Pastas",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "pp-p-3",
    name: "Pan Toasted Penne \"alfredo\"",
    description: "Penne pasta cooked in delicious creamy cheese sauce with bell peppers & olives.",
    price: 299,
    category: "Pizzas & Pastas",
    subcategory: "Gourmet Pastas",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "pp-p-4",
    name: "Mix Sauce Pasta",
    description: "A perfect blend of creamy white alfredo and rich red tomato sauce cooked with fresh veggies.",
    price: 299,
    category: "Pizzas & Pastas",
    subcategory: "Gourmet Pastas",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "pp-p-5",
    name: "Lasagne",
    description: "Classic Italian layered pasta sheets baked with garden fresh veggies, rich sauce, and cheese.",
    price: 399,
    category: "Pizzas & Pastas",
    subcategory: "Gourmet Pastas",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800"
  },

  // ==========================================
  // BURGERS & PANINOS
  // ==========================================
  // Burger
  {
    id: "bp-bg-1",
    name: "TCR Classic Desi Burger",
    description: "A classic Indian style spiced potato and veggie patty burger with fresh onion, tomato and special sauce.",
    price: 149,
    category: "Burgers & Paninos",
    subcategory: "Gourmet Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "bp-bg-2",
    name: "Tex Mex Burger",
    description: "A burger made with Tex-Mex vegetables & a potato patty, served with coleslaw & french fries.",
    price: 199,
    category: "Burgers & Paninos",
    subcategory: "Gourmet Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-bg-3",
    name: "Spinach & Corn Open Burger",
    description: "A burger made with TCR special spinach & corn veg patty, served with coleslaw & french fries.",
    price: 199,
    category: "Burgers & Paninos",
    subcategory: "Gourmet Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-bg-4",
    name: "Chilli Cottage Cheese Steak Burger",
    description: "Spicy cottage cheese paneer steak patty burger, served with coleslaw & french fries.",
    price: 199,
    category: "Burgers & Paninos",
    subcategory: "Gourmet Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "bp-bg-5",
    name: "Porto Bella Mushroom Burger",
    description: "A delicious burger made with roasted mushrooms & cheese, served with coleslaw & french fries.",
    price: 199,
    category: "Burgers & Paninos",
    subcategory: "Gourmet Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800"
  },
  // Sandwich
  {
    id: "bp-sw-1",
    name: "Classic Veg. Sandwich",
    description: "Slices of tomatoes, cucumber, onion served in toasted bread.",
    price: 129,
    category: "Burgers & Paninos",
    subcategory: "Classic Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-sw-2",
    name: "Cheese Tomato Chilli Sandwich",
    description: "A sandwich made with processed cheese, fresh tomato slices and spicy green chilli.",
    price: 129,
    category: "Burgers & Paninos",
    subcategory: "Classic Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-sw-3",
    name: "Coleslaw Sandwich",
    description: "A sandwich served with fresh crunchy veggies and creamy mayonnaise coleslaw.",
    price: 129,
    category: "Burgers & Paninos",
    subcategory: "Classic Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-sw-4",
    name: "Veg. Cheese Sandwich",
    description: "A classic sandwich packed with slices of tomatoes, cucumber, onion & processed cheese.",
    price: 129,
    category: "Burgers & Paninos",
    subcategory: "Classic Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "bp-sw-5",
    name: "Garden Fresh Sandwich",
    description: "Garden fresh vegetables, mushrooms with melted cheese served in toasted sandwich.",
    price: 149,
    category: "Burgers & Paninos",
    subcategory: "Classic Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-sw-6",
    name: "Spicy Paneer Sandwich",
    description: "Cottage cheese, capsicum, onion, cheese & spicy red sauce served with french fries.",
    price: 149,
    category: "Burgers & Paninos",
    subcategory: "Classic Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  {
    id: "bp-sw-7",
    name: "3 Tier Club Sandwich",
    description: "A triple-layered classic club with fresh vegetables, mayonnaise, processed cheese, served with tangy spicy sauce.",
    price: 169,
    category: "Burgers & Paninos",
    subcategory: "Classic Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  // Italian Panino
  {
    id: "bp-pan-1",
    name: "Pesto Panino",
    description: "Fresh basil, mozzarella and tomato served in Italian herb bread with french fries & salsa.",
    price: 199,
    category: "Burgers & Paninos",
    subcategory: "Italian Panino",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-pan-2",
    name: "Russian Panino",
    description: "Creamy Russian coleslaw served in Italian herb bread with french fries & salsa.",
    price: 199,
    category: "Burgers & Paninos",
    subcategory: "Italian Panino",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-pan-3",
    name: "Garden Fresh Panino",
    description: "Garden fresh vegetables, mushrooms and cheese served in Italian herb bread with french fries & salsa.",
    price: 249,
    category: "Burgers & Paninos",
    subcategory: "Italian Panino",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "bp-pan-4",
    name: "Cottage Cheese Panino",
    description: "Capsicum, cottage cheese, pesto, onions and cheese served in Italian herb bread with french fries & salsa.",
    price: 249,
    category: "Burgers & Paninos",
    subcategory: "Italian Panino",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-pan-5",
    name: "Spinach Corn Cheese Panino",
    description: "Healthy spinach, sweet corn, and melted mozzarella served in Italian herb bread with french fries & salsa.",
    price: 249,
    category: "Burgers & Paninos",
    subcategory: "Italian Panino",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "bp-pan-6",
    name: "TCR Open House Panino",
    description: "Signature open-faced panino with garden fresh vegetables, mushrooms, special sauces, and melted cheese, served with fries.",
    price: 299,
    category: "Burgers & Paninos",
    subcategory: "Italian Panino",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },

  // ==========================================
  // MOCKTAILS & SHOTS
  // ==========================================
  // Mocktails
  {
    id: "ms-mt-1",
    name: "Guava Twist",
    description: "Zesty guava juice blend spiced up with Indian masala spices.",
    price: 199,
    category: "Mocktails & Shots",
    subcategory: "Refreshing Mocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ms-mt-2",
    name: "Pineapple Twist",
    description: "Pineapple blend muddled with fresh mint and Indian spices.",
    price: 199,
    category: "Mocktails & Shots",
    subcategory: "Refreshing Mocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ms-mt-3",
    name: "Impeach Mint",
    description: "Sweet peach blend muddled with fresh mint leaves and zesty lime juice.",
    price: 199,
    category: "Mocktails & Shots",
    subcategory: "Refreshing Mocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ms-mt-4",
    name: "Cremosinas / Soda",
    description: "A bubbly Italian soda. Flavor choices: Green Apple, Mix Berry, Strawberry, Mango, or Lavender.",
    price: 199,
    category: "Mocktails & Shots",
    subcategory: "Refreshing Mocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ms-mt-5",
    name: "Granita",
    description: "An icy, refreshing slushy granita. Choose from: Mix Berry, Green Apple, Mango, or Peach.",
    price: 199,
    category: "Mocktails & Shots",
    subcategory: "Refreshing Mocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ms-mt-6",
    name: "Iced Tea",
    description: "Refreshing, house-brewed iced tea. Flavor choices: Lemon, Strawberry, Peach, Cucumber & Mint, Elderflower Passionfruit, or Lavender.",
    price: 209,
    category: "Mocktails & Shots",
    subcategory: "Refreshing Mocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    isPopular: true
  },
  {
    id: "ms-mt-7",
    name: "Mojito",
    description: "Minty mocktail classics. Flavor choices: Virgin Mojito, Mint Mojito, or Cucumber & Mint.",
    price: 209,
    category: "Mocktails & Shots",
    subcategory: "Refreshing Mocktails",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
    isChefSpecial: true
  },
  // Shots on the Bar
  {
    id: "ms-sb-1",
    name: "Choco Bailey",
    description: "Rich, velvety non-alcoholic chocolate shot with notes of Irish cream.",
    price: 59,
    category: "Mocktails & Shots",
    subcategory: "Shots on the Bar",
    image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ms-sb-2",
    name: "Armaritte",
    description: "Rich non-alcoholic chocolate dessert shot infused with amaretto almond flavor.",
    price: 59,
    category: "Mocktails & Shots",
    subcategory: "Shots on the Bar",
    image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ms-sb-3",
    name: "Choco Brulee",
    description: "Creamy dessert shot with caramelized chocolate custard flavors.",
    price: 59,
    category: "Mocktails & Shots",
    subcategory: "Shots on the Bar",
    image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "ms-sb-4",
    name: "Green Night",
    description: "A cool, dessert style chocolate shot infused with refreshing mint essence.",
    price: 59,
    category: "Mocktails & Shots",
    subcategory: "Shots on the Bar",
    image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?auto=format&fit=crop&q=80&w=800"
  }
];
