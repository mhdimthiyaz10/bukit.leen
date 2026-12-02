import { Product } from "@/types";

export const productsData: Product[] = [
  {
    id: "eclat",
    name: "Éclat",
    subtitle: "Eau de Parfum",
    price: 8500,
    formattedPrice: "₹ 8,500",
    image: "/images/product-eclat.jpg",
    volume: "100ml / 3.4 FL. OZ.",
    description: "An evocative golden fragrance opening with luminous bergamot, steeped in warm amber resin and sun-baked cedarwood.",
    notes: ["Bergamot", "Golden Amber", "Smoked Cedar", "Warm Vanilla"],
  },
  {
    id: "solstice",
    name: "Solstice",
    subtitle: "Eau de Parfum",
    price: 7900,
    formattedPrice: "₹ 7,900",
    image: "/images/product-solstice.jpg",
    volume: "100ml / 3.4 FL. OZ.",
    description: "Captures the lingering warmth of the longest day, with bright citrus blossoms, radiant sandalwood, and mineral undertones.",
    notes: ["Neroli", "Solar Accord", "Australian Sandalwood", "White Musk"],
  },
  {
    id: "obsidian",
    name: "Obsidian",
    subtitle: "Eau de Parfum",
    price: 9200,
    formattedPrice: "₹ 9,200",
    image: "/images/product-obsidian.jpg",
    volume: "100ml / 3.4 FL. OZ.",
    description: "A dark, hypnotic nocturnal study of charred volcanic woods, leather, black pepper, and rich Indonesian patchouli.",
    notes: ["Black Pepper", "Incense", "Dark Leather", "Volcanic Vetiver"],
  },
];

