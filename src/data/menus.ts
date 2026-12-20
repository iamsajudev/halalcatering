export type MenuCategoryId = "tasting" | "sharing" | "dietary";

export interface MenuDish {
    id: string;
    category: MenuCategoryId;
    course: string;
    name: string;
    description: string;
    dietaryTags: string[];
    featured?: boolean;
}

export interface MenuCollection {
    id: MenuCategoryId;
    slug: MenuCategoryId;
    eyebrow: string;
    title: string;
    subtitle: string;
    pricePerGuest: string;
    minimumGuests: string;
    imageSrc: string;
    imageAlt: string;
}

export const MENU_COLLECTIONS: MenuCollection[] = [
    {
        id: "tasting",
        slug: "tasting",
        eyebrow: "Five-Course Progression",
        title: "Tasting Menus",
        subtitle:
            "Plated seasonal courses balancing wood-fired depth, coastal acidity, and unhurried pacing.",
        pricePerGuest: "From $155 / guest",
        minimumGuests: "Min. 10 guests",
        imageSrc: "/images/menus/tasting.jpg",
        imageAlt: "Plated tasting course with herbs and stoneware",
    },
    {
        id: "sharing",
        slug: "sharing",
        eyebrow: "Generous Centerpieces",
        title: "Sharing Tables",
        subtitle:
            "Abundant family-style platters, slow-braised cuts, and warm flatbreads built for conversation.",
        pricePerGuest: "From $125 / guest",
        minimumGuests: "Min. 20 guests",
        imageSrc: "/images/menus/sharing.jpg",
        imageAlt: "Family-style feast spread across a linen table",
    },
    {
        id: "dietary",
        slug: "dietary",
        eyebrow: "Certified & Inclusive",
        title: "Dietary & Halal",
        subtitle:
            "100% verified Halal proteins, dedicated prep separation, plant-forward mains, and allergen-clear pairings.",
        pricePerGuest: "From $135 / guest",
        minimumGuests: "Custom counts",
        imageSrc: "/images/menus/dietary.jpg",
        imageAlt: "Botanical mezze and Halal-certified seasonal plates",
    },
];

export const MENU_DISHES: MenuDish[] = [
    {
        id: "t-1",
        category: "tasting",
        course: "Opening",
        name: "Charred Fig & Labneh Tartlet",
        description:
            "Whipped goat-style labneh, black mission fig, toasted pistachio, wild thyme oil.",
        dietaryTags: ["Halal", "Vegetarian"],
        featured: true,
    },
    {
        id: "t-2",
        category: "tasting",
        course: "First Course",
        name: "Cured Sea Bass Crudo",
        description:
            "Preserved Meyer lemon, green chili oil, fennel pollen, crisp sourdough tuile.",
        dietaryTags: ["Halal", "Pescatarian", "Gluten-Free Option"],
    },
    {
        id: "t-3",
        category: "tasting",
        course: "Main",
        name: "Hearth-Roasted Lamb Saddle",
        description:
            "Smoked eggplant purée, pomegranate molasses jus, crispy curry leaves.",
        dietaryTags: ["Halal", "Gluten-Free"],
        featured: true,
    },
    {
        id: "s-1",
        category: "sharing",
        course: "Table Centerpiece",
        name: "Whole Spice-Rubbed Brisket",
        description:
            "14-hour oak-smoked Halal brisket carved tableside with pickled shallots and jus.",
        dietaryTags: ["Halal", "Gluten-Free"],
        featured: true,
    },
    {
        id: "s-2",
        category: "sharing",
        course: "Sides",
        name: "Saffron Rice & Barberry Pilaf",
        description:
            "Aged basmati steamed with saffron infusion, jewel barberries, and slivered almonds.",
        dietaryTags: ["Halal", "Vegan", "Gluten-Free"],
    },
    {
        id: "s-3",
        category: "sharing",
        course: "Bakery",
        name: "Wood-Fired Za'atar Flatbreads",
        description:
            "Blistered dough brushed with cold-pressed olive oil and wild mountain thyme.",
        dietaryTags: ["Halal", "Vegan"],
    },
    {
        id: "d-1",
        category: "dietary",
        course: "Plant-Forward",
        name: "Coal-Roasted Maitake & Miso Glaze",
        description: "Date-tamari glaze, charred scallion ash, sesame dashi broth.",
        dietaryTags: ["Halal", "Vegan", "Gluten-Free"],
        featured: true,
    },
    {
        id: "d-2",
        category: "dietary",
        course: "Zero-Proof Pairing",
        name: "Cardamom Smoked Tea & Verjus",
        description:
            "Cold-steeped black tea, green cardamom pods, crisp verjus, citrus peel.",
        dietaryTags: ["Halal", "Vegan", "Alcohol-Free"],
    },
    {
        id: "d-3",
        category: "dietary",
        course: "Dessert",
        name: "Rosewater Pistachio Pavlova",
        description:
            "Crisp meringue, mascarpone cream, macerated berries, crushed Bronte pistachio.",
        dietaryTags: ["Halal", "Gluten-Free"],
    },
];

export function getMenuCollectionBySlug(slug: string): MenuCollection | undefined {
    return MENU_COLLECTIONS.find(
        (collection) => collection.slug === slug || collection.id === slug
    );
}

export function getMenuDishesByCategory(category: MenuCategoryId): MenuDish[] {
    return MENU_DISHES.filter((dish) => dish.category === category);
}