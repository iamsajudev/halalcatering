export type MenuCategorySlug =
    | "breakfast"
    | "lunch"
    | "specialty-sides"
    | "party-platters"
    | "hors-doeuvres"
    | "themed-menus"
    | "vegetarian-healthy"
    | "desserts"
    | "beverages";

export type MenuCategoryIcon =
    | "breakfast"
    | "lunch"
    | "sides"
    | "platters"
    | "hors-doeuvres"
    | "themed"
    | "vegetarian"
    | "desserts"
    | "beverages";

export interface MenuCategory {
    id: MenuCategorySlug;
    slug: MenuCategorySlug;
    index: string;
    title: string;
    itemCountLabel: string;
    description: string;
    href: string;
    image: string;
    icon: MenuCategoryIcon;
}

export interface CateringProduct {
    id: string;
    slug: string;
    category: string;
    categorySlug: MenuCategorySlug;
    course: string;
    name: string;
    description: string;
    price: string;
    serves: string;
    tag: string;
    dietaryTags: string[];
    image: string;
    href: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
    {
        id: "breakfast",
        slug: "breakfast",
        index: "01",
        title: "Breakfast Menu",
        itemCountLabel: "30+ items",
        description: "Artisanal pastries, shakshuka skillets, and morning spreads.",
        href: "/menus/breakfast",
        image: "/images/category/breakfast.webp",
        icon: "breakfast",
    },
    {
        id: "lunch",
        slug: "lunch",
        index: "02",
        title: "Lunch Menu",
        itemCountLabel: "25+ items",
        description: "Executive boxes, herb-roasted bowls, and crisp seasonal salads.",
        href: "/menus/lunch",
        image: "/images/category/Lunch-Menu.jpg",
        icon: "lunch",
    },
    {
        id: "specialty-sides",
        slug: "specialty-sides",
        index: "03",
        title: "Specialty Sides",
        itemCountLabel: "30+ items",
        description: "Saffron rice pilafs, charred brassicas, and whipped labneh.",
        href: "/menus/specialty-sides",
        image: "/images/category/Specialty-Sides.webp",
        icon: "sides",
    },
    {
        id: "party-platters",
        slug: "party-platters",
        index: "04",
        title: "Party Platters",
        itemCountLabel: "30+ items",
        description: "Generous mezze boards, skewers, and grazing tables for groups.",
        href: "/menus/party-platters",
        image: "/images/category/Party-Platters.jpg",
        icon: "platters",
    },
    {
        id: "hors-doeuvres",
        slug: "hors-doeuvres",
        index: "05",
        title: "Hors D'oeuvres",
        itemCountLabel: "25+ items",
        description: "Passed canapés, crisp tartlets, and bite-sized reception plates.",
        href: "/menus/hors-doeuvres",
        image: "/images/category/hors-doeuvres.webp",
        icon: "hors-doeuvres",
    },
    {
        id: "themed-menus",
        slug: "themed-menus",
        index: "06",
        title: "Themed Menus",
        itemCountLabel: "30+ items",
        description: "Levantine feasts, coastal grill nights, and heritage banquets.",
        href: "/menus/themed-menus",
        image: "/images/category/Themed-Menus.jpg",
        icon: "themed",
    },
    {
        id: "vegetarian-healthy",
        slug: "vegetarian-healthy",
        index: "07",
        title: "Vegetarian & Healthy",
        itemCountLabel: "30+ items",
        description: "Plant-forward compositions, cold-pressed greens, and ancient grains.",
        href: "/menus/vegetarian-healthy",
        image: "/images/category/Vegetarian & Healthy.jpg",
        icon: "vegetarian",
    },
    {
        id: "desserts",
        slug: "desserts",
        index: "08",
        title: "Desserts",
        itemCountLabel: "25+ items",
        description: "Pistachio baklava mille-feuille, rose tarts, and citrus mousses.",
        href: "/menus/desserts",
        image: "/images/category/Desserts.jpg",
        icon: "desserts",
    },
    {
        id: "beverages",
        slug: "beverages",
        index: "09",
        title: "Beverages",
        itemCountLabel: "30+ items",
        description: "Botanical mocktails, cardamom cold brew, and house infusions.",
        href: "/menus/beverages",
        image: "/images/category/Beverages.avif",
        icon: "beverages",
    },
];

export const DEFAULT_MENU_CATEGORIES = MENU_CATEGORIES;

export const CATERING_PRODUCTS: CateringProduct[] = [
    {
        id: "prod-1",
        slug: "artisanal-breakfast-box",
        category: "Breakfast Menu",
        categorySlug: "breakfast",
        course: "Morning",
        name: "Artisanal Breakfast Box",
        description:
            "Warm za'atar croissants, smoked salmon tartines, seasonal fruit cups, and honey labneh.",
        price: "$24 / guest",
        serves: "Min. 10 guests",
        tag: "Bestseller",
        dietaryTags: ["Halal", "Vegetarian option"],
        image: "/images/category/breakfast.webp",
        href: "/products/artisanal-breakfast-box",
    },
    {
        id: "prod-2",
        slug: "grand-levantine-mezze-board",
        category: "Party Platters",
        categorySlug: "party-platters",
        course: "Grazing",
        name: "Grand Levantine Mezze Board",
        description:
            "Whipped hummus, smoky baba ghanoush, muhammara, marinated olives, and warm stone-baked pita.",
        price: "$145 / platter",
        serves: "Serves 12–15",
        tag: "For Groups",
        dietaryTags: ["Halal", "Vegan"],
        image: "/images/category/Party-Platters.jpg",
        href: "/products/grand-levantine-mezze-board",
    },
    {
        id: "prod-3",
        slug: "charred-lamb-kofta-skewers",
        category: "Hors D'oeuvres",
        categorySlug: "hors-doeuvres",
        course: "Reception",
        name: "Charred Lamb Kofta Skewers",
        description:
            "Hand-minced spiced lamb finished over open charcoal with mint-sumac yogurt dip.",
        price: "$165 / tray",
        serves: "24 skewers",
        tag: "Chef's Pick",
        dietaryTags: ["Halal", "Gluten-free"],
        image: "/images/category/hors-doeuvres.webp",
        href: "/products/charred-lamb-kofta-skewers",
    },
    {
        id: "prod-4",
        slug: "roasted-beet-grain-bowl",
        category: "Vegetarian & Healthy",
        categorySlug: "vegetarian-healthy",
        course: "Mains",
        name: "Roasted Beet & Heirloom Grain Bowl",
        description:
            "Salt-baked beets, whipped cashew cream, toasted pecan dukkah, and heritage Carolina rice.",
        price: "$22 / guest",
        serves: "Min. 8 guests",
        tag: "Plant-Based",
        dietaryTags: ["Vegan", "Gluten-free"],
        image: "/images/category/Vegetarian & Healthy.jpg",
        href: "/products/roasted-beet-grain-bowl",
    },
    {
        id: "prod-5",
        slug: "wood-grilled-herb-chicken",
        category: "Lunch Menu",
        categorySlug: "lunch",
        course: "Mains",
        name: "Wood-Grilled Herb Chicken",
        description:
            "Free-range Halal chicken glazed with lemon salsa verde alongside blistered baby potatoes.",
        price: "$155 / tray",
        serves: "Serves 10–12",
        tag: "Executive Lunch",
        dietaryTags: ["Halal", "Dairy-free"],
        image: "/images/category/Lunch-Menu.jpg",
        href: "/products/wood-grilled-herb-chicken",
    },
    {
        id: "prod-6",
        slug: "saffron-almond-rice-pilaf",
        category: "Specialty Sides",
        categorySlug: "specialty-sides",
        course: "Sides",
        name: "Saffron Almond Rice Pilaf",
        description:
            "Aromatic long-grain rice steamed with saffron threads, caramelized shallots, and toasted almonds.",
        price: "$65 / tray",
        serves: "Serves 12–15",
        tag: "Popular Side",
        dietaryTags: ["Halal", "Vegan", "Gluten-free"],
        image: "/images/category/Specialty-Sides.webp",
        href: "/products/saffron-almond-rice-pilaf",
    },
    {
        id: "prod-7",
        slug: "pistachio-baklava-box",
        category: "Desserts",
        categorySlug: "desserts",
        course: "Dessert",
        name: "Pistachio Baklava Box",
        description:
            "Crisp layered phyllo filled with crushed roasted pistachios, orange blossom syrup, and rose petals.",
        price: "$95 / box",
        serves: "24 pieces",
        tag: "Sweet Finish",
        dietaryTags: ["Halal", "Vegetarian"],
        image: "/images/category/Desserts.jpg",
        href: "/products/pistachio-baklava-box",
    },
    {
        id: "prod-8",
        slug: "citrus-cardamom-elixir",
        category: "Beverages",
        categorySlug: "beverages",
        course: "Drinks",
        name: "Citrus & Cardamom Elixir",
        description:
            "House-steeped zero-proof botanical cooler with blood orange, fresh mint, and crushed cardamom.",
        price: "$70 / dispenser",
        serves: "Serves 20 cups",
        tag: "Zero-Proof",
        dietaryTags: ["Halal", "Vegan"],
        image: "/images/category/Beverages.avif",
        href: "/products/citrus-cardamom-elixir",
    },
    {
        id: "prod-9",
        slug: "sumac-chicken-flatbread-lunch",
        category: "Lunch Menu",
        categorySlug: "lunch",
        course: "Mains",
        name: "Sumac Chicken & Herb Flatbreads",
        description:
            "Charred Halal chicken thighs, pickled red onion, toum, and crisp arugula on flatbreads.",
        price: "$135 / tray",
        serves: "Serves 10–12",
        tag: "Lunch Favorite",
        dietaryTags: ["Halal"],
        image: "/images/category/Lunch-Menu.jpg",
        href: "/products/sumac-chicken-flatbread-lunch",
    },
    {
        id: "prod-10",
        slug: "mediterranean-lunch-boxes",
        category: "Lunch Menu",
        categorySlug: "lunch",
        course: "Boxes",
        name: "Executive Mediterranean Lunch Boxes",
        description:
            "Individually packed spiced rice bowls, marinated chickpeas, cucumber salad, and date bites.",
        price: "$26 / guest",
        serves: "Min. 8 guests",
        tag: "Team Ready",
        dietaryTags: ["Halal", "Vegetarian option"],
        image: "/images/category/Lunch-Menu.jpg",
        href: "/products/mediterranean-lunch-boxes",
    },
    {
        id: "prod-11",
        slug: "baked-shakshuka-skillet-tray",
        category: "Breakfast Menu",
        categorySlug: "breakfast",
        course: "Morning",
        name: "Baked Shakshuka Skillet Tray",
        description:
            "Spiced heirloom tomato and pepper ragout baked with eggs, feta, herbs, and crusty sourdough.",
        price: "$140 / tray",
        serves: "Serves 10–12",
        tag: "Chef's Pick",
        dietaryTags: ["Halal", "Vegetarian"],
        image: "/images/category/breakfast.webp",
        href: "/products/baked-shakshuka-skillet-tray",
    },
    {
        id: "prod-12",
        slug: "zaatar-croissant-morning-basket",
        category: "Breakfast Menu",
        categorySlug: "breakfast",
        course: "Bakery",
        name: "Za'atar Croissant & Pastry Basket",
        description:
            "Flaky butter croissants, cardamom knots, and honey-drizzled labneh danishes.",
        price: "$98 / basket",
        serves: "18 pastries",
        tag: "Morning Favorite",
        dietaryTags: ["Halal", "Vegetarian"],
        image: "/images/category/breakfast.webp",
        href: "/products/zaatar-croissant-morning-basket",
    },
];

export function getMenuCategoryBySlug(
    slug?: string | null
): MenuCategory | undefined {
    if (typeof slug !== "string") return undefined;
    const normalized = slug.trim().toLowerCase();
    if (!normalized) return undefined;
    return MENU_CATEGORIES.find(
        (item) => item.slug === normalized || item.id === normalized
    );
}

export function getProductsByCategorySlug(
    slug?: string | null
): CateringProduct[] {
    if (typeof slug !== "string") return [];
    const normalized = slug.trim().toLowerCase();
    if (!normalized) return [];
    return CATERING_PRODUCTS.filter((item) => item.categorySlug === normalized);
}

export function getMenuDishesByCategory(
    categoryOrSlug: string
): CateringProduct[] {
    const byCategorySlug = getProductsByCategorySlug(categoryOrSlug);
    if (byCategorySlug.length > 0) return byCategorySlug;
    return CATERING_PRODUCTS.slice(0, 6);
}

export function getProductBySlug(
    slug?: string | null
): CateringProduct | undefined {
    if (typeof slug !== "string") return undefined;
    const normalized = slug.trim().toLowerCase();
    if (!normalized) return undefined;
    return CATERING_PRODUCTS.find(
        (item) => item.slug === normalized || item.id === normalized
    );
}

export function getRelatedProducts(
    product: CateringProduct,
    limit = 4
): CateringProduct[] {
    const sameCategory = CATERING_PRODUCTS.filter(
        (item) =>
            item.slug !== product.slug && item.categorySlug === product.categorySlug
    );
    const others = CATERING_PRODUCTS.filter(
        (item) =>
            item.slug !== product.slug && item.categorySlug !== product.categorySlug
    );
    return [...sameCategory, ...others].slice(0, limit);
}