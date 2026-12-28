export type CategorySlug =
  | "chilli-powders" | "spice-powders" | "masalas" | "whole-spices"
  | "puttu-podi-flours" | "rice-millets" | "pantry";

export type Category = { slug: CategorySlug; name: string; blurb: string; accent: string; image: string | null; related: [CategorySlug, CategorySlug] };

export type Variant = { id: string; label: string; grams?: number; price: number | null; mrp?: number };
export type Product = {
  slug: string; name: string; nameMl?: string; category: CategorySlug;
  short: string; description: string; uses: string[];
  images: { src: string; alt: string }[]; accent: string;
  variants: Variant[]; inStock: boolean; active: boolean; featured?: boolean;
  bulkAvailable: boolean; related: string[]; recipes: string[];
};

export const categories: Category[] = [
  { slug: "chilli-powders", name: "Chilli Powders", blurb: "Colour, warmth and heat, each in its own measure.", accent: "#A3341C", image: "/img/dried-chillies.jpg", related: ["spice-powders", "masalas"] },
  { slug: "spice-powders", name: "Spice Powders", blurb: "Turmeric and coriander, the start of most Kerala curries.", accent: "#B49018", image: "/img/cat-spice-powders.jpg", related: ["chilli-powders", "masalas"] },
  { slug: "masalas", name: "Masalas", blurb: "Blends for chicken, meat and the last pinch at the end.", accent: "#8A4B1F", image: "/img/meat-masala.jpg", related: ["chilli-powders", "whole-spices"] },
  { slug: "whole-spices", name: "Whole Spices", blurb: "Bark, berry, seed and leaf, left as they are.", accent: "#5A4632", image: "/img/cat-whole-spices.jpg", related: ["masalas", "spice-powders"] },
  { slug: "puttu-podi-flours", name: "Puttu Podi & Flours", blurb: "Breakfast flours, ready for the puttu kutti.", accent: "#A9823F", image: "/img/cat-puttu.jpg", related: ["rice-millets", "pantry"] },
  { slug: "rice-millets", name: "Rice & Millets", blurb: "Matta rice and small grains for everyday meals.", accent: "#8C4A3A", image: "/img/cat-rice.jpg", related: ["puttu-podi-flours", "pantry"] },
  { slug: "pantry", name: "Honey, Ghee, Nuts & Dried Fruit", blurb: "Good things to keep within reach.", accent: "#B8741A", image: "/img/cat-pantry.jpg", related: ["rice-millets", "whole-spices"] },
];

type Seed = Pick<Product, "slug" | "name" | "nameMl" | "short" | "description" | "uses"> & Partial<Pick<Product, "featured" | "recipes" | "images" | "variants" | "inStock">>;

const CHICKEN = "kerala-chicken-curry", PUTTU = "wheat-puttu", FISH = "kashmiri-chilli-fish-curry", MORU = "matta-rice-moru-curry";

/** Confirmed products. Add real packs and prices with `variants: [{ id, label, grams, price }]`. */
const confirmed: Record<CategorySlug, Seed[]> = {
  "chilli-powders": [
    { slug: "kashmiri-chilli-powder", name: "Kashmiri Chilli Powder", nameMl: "കാശ്മീരി മുളകുപൊടി", featured: true, recipes: [FISH, CHICKEN], short: "Deep red colour with a gentle heat.", uses: ["Fish curry", "Tandoori marinades", "Finishing oil"], description: "Known for a deep red colour and a mild, rounded heat. It has a faintly sweet, warm aroma that opens up in hot oil. Use it when a dish should look rich and red without becoming fiery: fish curry, marinades, gravies, or a spoonful bloomed in coconut oil at the end." },
    { slug: "kdl-chilli-powder", name: "KDL Chilli Powder", recipes: [CHICKEN], short: "A red chilli powder for everyday curries.", uses: ["Everyday curries", "Stir-fries", "Pickles"], description: "A red chilli powder for daily cooking, with a warm aroma and a clear chilli taste. Fry it briefly on a low flame with onions, or stir it into a spice paste, so the colour spreads evenly and the raw edge disappears. Start with a little, taste, and build the heat to suit your table." },
    { slug: "dabbi-chilli-powder", name: "Dabbi Chilli Powder", recipes: [CHICKEN], short: "Milled from Dabbi chillies, for colour and aroma.", uses: ["Gravies", "Marinades", "Sambar"], description: "Dabbi chillies are short, wrinkled and valued for colour more than fierce heat. Milled to a powder, they give gravies a strong red tone and a full, slightly smoky aroma. Stir into warm oil before adding liquid, or work into curd with salt for a marinade that clings well to meat and vegetables." },
  ],
  "spice-powders": [
    { slug: "turmeric-powder", name: "Turmeric Powder", nameMl: "മഞ്ഞൾപ്പൊടി", featured: true, recipes: [CHICKEN, MORU, FISH], short: "Warm yellow, earthy and quietly bitter.", uses: ["Curries", "Fish and meat rubs", "Moru curry"], description: "Bright yellow with an earthy, slightly peppery aroma and a gentle bitterness that steadies a curry. A small spoon is usually enough. Rub it on fish with salt before frying, stir it into dal and vegetables as they simmer, or let it colour a pot of moru curry a soft, even gold." },
    { slug: "coriander-powder", name: "Coriander Powder", nameMl: "മല്ലിപ്പൊടി", featured: true, recipes: [CHICKEN, FISH], short: "Citrusy, nutty body for Kerala curries.", uses: ["Chicken curry", "Sambar", "Vegetable gravies"], description: "Coriander gives a curry its body. The powder is light brown, with a citrusy, nutty aroma that deepens when it is roasted. Toast it slowly in a dry pan or in coconut oil until it darkens slightly and smells sweet, then add onions, tomatoes or coconut milk for a thick, rounded gravy." },
  ],
  masalas: [
    { slug: "chicken-masala", name: "Chicken Masala", nameMl: "ചിക്കൻ മസാല", recipes: [CHICKEN], short: "A blend for curries, roasts and marinades.", uses: ["Chicken curry", "Chicken roast", "Marinades"], description: "A spice blend made for chicken, with warmth, fragrance and enough body to carry a gravy. Rub it on with salt and a little oil and let the meat rest, or cook it slowly with browned onions and tomato. It suits a loose curry for rice as well as a dry, dark roast for parotta." },
    { slug: "meat-masala", name: "Meat Masala", nameMl: "മീറ്റ് മസാല", short: "A fuller blend for slow-cooked meat.", uses: ["Beef and mutton curry", "Ularthiyathu", "Slow roasts"], description: "A fuller, darker blend for beef and mutton, where the spice has to stand up to long cooking. Marinate the meat with it, then simmer until tender and the gravy clings. For a dry ularthiyathu, keep turning the meat with coconut slivers and curry leaves until the edges turn deep brown and fragrant." },
    { slug: "garam-masala", name: "Garam Masala", nameMl: "ഗരം മസാല", recipes: [CHICKEN], short: "The fragrant last pinch.", uses: ["Finishing curries", "Biryani", "Cutlets"], description: "A warm, fragrant blend that works best near the end of cooking. Add a pinch in the last few minutes and cover the pan, so the aroma stays in the dish. It lifts chicken and egg curries, biryani, cutlets and vegetable kurma. Use lightly at first, since it is stronger than everyday curry powders." },
  ],
  "whole-spices": [
    { slug: "black-pepper", name: "Black Pepper", nameMl: "കുരുമുളക്", recipes: [CHICKEN], short: "Sharp, woody heat. Crush just before use.", uses: ["Pepper roasts", "Rasam", "Eggs and salads"], description: "Whole black peppercorns with a sharp, woody heat and a clean aroma that is strongest when freshly cracked. Crush them coarsely for pepper chicken and beef roast, simmer them in rasam, or grind over eggs and salads. Added early they give background warmth; added late they stay bright and pungent." },
    { slug: "nutmeg", name: "Nutmeg", nameMl: "ജാതിക്ക", short: "Sweet, warm and best grated fresh.", uses: ["Garam masala", "Bakes", "Milk sweets"], description: "A hard brown seed with a sweet, warm, slightly woody aroma. Grate only what you need, straight into the pot, because a little goes a long way. It belongs in garam masala, biryani and rich meat gravies, and works just as well in cakes, custards, payasam and other milk-based sweets." },
    { slug: "mace", name: "Mace", nameMl: "ജാതിപത്രി", short: "The lacy cover of nutmeg, softer in taste.", uses: ["Biryani", "Kurma", "Spice blends"], description: "Mace is the lacy layer that wraps the nutmeg seed. Its aroma is related but lighter, floral and a little peppery, with a warm orange-red colour. Drop a small blade into hot ghee for biryani and kurma, or dry roast and grind it with other whole spices for a fragrant homemade masala." },
    { slug: "ajwain", name: "Ajwain", nameMl: "അയമോദകം", short: "Small seeds with a bold, thyme-like taste.", uses: ["Breads and parathas", "Fritters", "Tempering"], description: "Small ridged seeds with a bold taste close to thyme, slightly bitter and pungent. Rub them between your palms to release the aroma, then knead into paratha dough or stir into batter for bajji and pakoda. A brief sizzle in hot oil mellows the sharpness and brings out a savoury, nutty side." },
    { slug: "shah-jeera", name: "Shah Jeera", nameMl: "സാജീരകം", short: "Finer and more fragrant than cumin.", uses: ["Biryani", "Pulao", "Meat gravies"], description: "Slim, dark seeds that look like cumin but taste finer, with a sweet, smoky, lightly floral aroma. They suit dishes where the fragrance should linger, such as biryani, pulao and slow-cooked meat gravies. Let them sizzle gently in warm ghee for a few seconds, taking care that they do not burn." },
    { slug: "bay-leaf", name: "Bay Leaf", short: "A quiet, herbal note for rice and gravies.", uses: ["Ghee rice", "Biryani", "Stocks"], description: "Dried leaves that give a quiet, herbal, slightly woody note to anything cooked slowly. Add one or two to hot ghee with cinnamon and cloves before the rice goes in, or let them steep in meat gravies and stocks. The leaf softens but stays firm, so lift it out before serving." },
    { slug: "allspice", name: "Allspice", nameMl: "സർവ്വസുഗന്ധി", short: "One berry that recalls clove, cinnamon and nutmeg.", uses: ["Meat marinades", "Stews", "Bakes"], description: "A dried berry whose aroma recalls clove, cinnamon and nutmeg together, which is how it got its English name. Use the berries whole in stews, pickles and ghee rice, or grind them for meat marinades and fruit cakes. The taste is warm and sweet, with a mild peppery finish that carries through long cooking." },
    { slug: "cinnamon", name: "Cinnamon", nameMl: "കറുവപ്പട്ട", recipes: [CHICKEN], short: "Sweet, warm bark for savoury and sweet pots.", uses: ["Curries", "Ghee rice", "Tea and desserts"], description: "Dried bark with a sweet, woody warmth that suits both savoury and sweet cooking. Snap off a piece and let it open in hot oil or ghee at the start of a curry, or simmer it with tea, payasam and stewed fruit. Ground, it adds a familiar fragrance to bakes and spice blends." },
    { slug: "black-seed", name: "Black Seed", nameMl: "കരിഞ്ചീരകം", short: "Matt black seeds with a nutty, oniony bite.", uses: ["Breads", "Pickles", "Vegetable stir-fries"], description: "Small, matt black seeds with a nutty, slightly bitter taste and a hint of onion and oregano. Scatter them over naan, buns and savoury biscuits before baking, or let them crackle in oil for vegetable stir-fries and pickles. Light toasting in a dry pan softens the bitterness and makes the aroma fuller." },
  ],
  "puttu-podi-flours": [
    { slug: "wheat-powder", name: "Wheat Powder", nameMl: "ഗോതമ്പുപൊടി", short: "Wheat flour for chapathi, dosa and more.", uses: ["Chapathi", "Wheat dosa", "Ada"], description: "Wheat flour for the everyday kitchen, with a light brown colour and a mild, nutty, grain-like taste. Knead it with warm water and a little oil, then rest the dough for soft chapathi and poori. Thin it into a batter for quick wheat dosa, or use it to wrap sweet coconut ada." },
    { slug: "wheat-puttu-podi", name: "Wheat Puttu Podi", nameMl: "ഗോതമ്പ് പുട്ടുപൊടി", recipes: [PUTTU], short: "Wheat flour milled for steamed puttu.", uses: ["Wheat puttu", "Breakfast with kadala curry", "Puttu with banana"], description: "Wheat flour with the coarser grain that puttu needs. Sprinkle in salted water and rub with your fingertips until it holds when pressed and crumbles when touched, then layer with grated coconut and steam. The result is nutty, soft and lightly brown, good with kadala curry, ripe banana or a spoon of ghee." },
    { slug: "steamed-rice-puttu-podi", name: "Steamed Rice Puttu Podi", nameMl: "ആവിയിൽ പുഴുങ്ങിയ അരി പുട്ടുപൊടി", recipes: [PUTTU], short: "Steamed rice flour for soft white puttu.", uses: ["Rice puttu", "Breakfast with kadala curry", "Puttu with pappadam"], description: "Steamed rice flour with the coarse, even grain that gives classic puttu its texture. Moisten little by little with salted water, rest it for a few minutes, then layer with fresh coconut and steam until fragrant. The cylinders come out white and mild, ready for kadala curry, green gram, pappadam or banana." },
    { slug: "steamed-cholam-puttu-podi", name: "Steamed Cholam Puttu Podi", nameMl: "ചോളം പുട്ടുപൊടി", recipes: [PUTTU], short: "Steamed cholam flour for a sweeter, grainier puttu.", uses: ["Cholam puttu", "Mixed-grain puttu", "Breakfast with curry"], description: "Steamed cholam flour for a change from rice and wheat at breakfast. The taste is mild and grainy with a natural sweetness that pairs well with fresh coconut. Moisten slowly, rest until the flour takes up the water, and steam as usual. Serve with a spicy curry, or keep it simple with banana." },
  ],
  "rice-millets": [
    { slug: "matta-rice", name: "Matta Rice", nameMl: "മട്ട അരി", featured: true, recipes: [MORU, FISH], short: "Kerala's red-streaked rice, full and earthy.", uses: ["Everyday meals", "Kanji", "Sadya"], description: "The plump, red-streaked rice of the Kerala table, with an earthy taste and a satisfying bite. Wash it well, boil in plenty of water until the grains swell and soften, then drain. It stands up to fish curry, sambar and moru curry, and the leftovers make a comforting bowl of kanji." },
    { slug: "millets", name: "Millets", short: "Small grains for rice-style meals and batters.", uses: ["Rice-style meals", "Upma", "Dosa batter"], description: "Small, quick-cooking grains with a mild, nutty taste. Rinse and soak them, then steam like rice for lunch, stir through vegetables for upma, or grind with urad dal for dosa and idli batter. They take on the flavour of whatever they are served with. Message us to ask which varieties are on the shelf." },
  ],
  pantry: [
    { slug: "honey", name: "Honey", nameMl: "തേൻ", featured: true, short: "Golden, floral sweetness for table and kitchen.", uses: ["Toast and pancakes", "Drinks", "Glazes and dressings"], description: "Golden and slow-pouring, with a floral sweetness that is rounder than sugar. Drizzle it over toast, fruit, pancakes or warm puttu, stir it into lime juice, or whisk it into glazes and dressings. Honey can thicken or crystallise naturally in a cool kitchen; stand the closed jar in warm water to loosen it." },
    { slug: "ghee", name: "Ghee", nameMl: "നെയ്യ്", featured: true, recipes: [PUTTU], short: "Rich, nutty and deeply aromatic.", uses: ["Ghee rice", "Tempering", "Sweets"], description: "Golden ghee with a rich, nutty aroma and a soft, grainy texture as it sets. Spoon it over hot matta rice and dal, use it to temper whole spices, or roast cashews and raisins in it for ghee rice and payasam. It melts quickly and carries the fragrance of spices through the whole dish." },
    { slug: "roasted-cashew", name: "Roasted Cashew", nameMl: "വറുത്ത കശുവണ്ടി", short: "Buttery and crisp, ready to eat.", uses: ["Snacking", "Rice dishes", "Sweets"], description: "Cashews roasted until crisp, with a buttery, lightly sweet taste. Eat them straight from the pack, scatter over ghee rice, biryani and payasam, or grind to a smooth paste that thickens kurma and gravies. Close the pack tightly after opening, as roasted nuts soften when they meet Kerala's humid air." },
    { slug: "salted-cashew", name: "Salted Cashew", nameMl: "ഉപ്പിട്ട കശുവണ്ടി", short: "Crisp cashews with a savoury edge.", uses: ["Tea-time snack", "Sharing bowls", "Salads"], description: "Crisp cashews with a savoury edge that balances their natural sweetness. Put a bowl out with evening tea, pack a handful for a journey, or toss them through salads and fried rice for crunch. When using them in cooking, taste first and hold back on added salt, since the nuts bring their own." },
    { slug: "almond-gold", name: "Almond Gold", short: "Almonds for snacking, sweets and bakes.", uses: ["Snacking", "Milk drinks", "Desserts"], description: "Firm almonds with a clean, sweet, gently nutty taste. Eat them as they are, soak overnight and peel for a softer bite, or blend with milk and cardamom for a cool drink. Sliced and lightly toasted, they add crunch and a warm aroma to kheer, cakes, halwa and breakfast bowls." },
    { slug: "dried-lemon", name: "Dried Lemon", nameMl: "ഉണക്ക നാരങ്ങ", short: "Tart, smoky citrus for slow cooking.", uses: ["Meat stews", "Rice dishes", "Lemon tea"], description: "Lemons dried until hard and light, with a concentrated tart, slightly smoky and pleasantly bitter flavour. Pierce one and drop it whole into meat stews, lentils and Arabian-style rice, where it softens and gives up its sourness slowly. Broken pieces can also be steeped in hot water for a sharp, fragrant tea." },
  ],
};

/** CONFIRM: names partly hidden in source posts. Kept inactive (never shown); write copy once each is confirmed. */
const toVerify: Partial<Record<CategorySlug, string[]>> = {
  "chilli-powders": ["Super 10 Chilli Powder", "Syngenta Chilli Powder", "KDC Chilli Powder"],
  "spice-powders": ["Sliced Turmeric Powder"],
  "whole-spices": ["Cardamom 8 mm", "Ceylon Cinnamon", "Indonesian Cinnamon", "Star Anise", "Basil Seed or Leaf"],
  "puttu-podi-flours": ["Appam Podi"],
  pantry: ["Dried Banana", "Bottled Oil"],
};

/** Raw-ingredient photos (Unsplash, see /public/img/CREDITS.md). Replace with brand photos as they arrive. Missing = engraved tile. */
const photos: Record<string, string> = {
  "kashmiri-chilli-powder": "Dried red chillies, close up", "kdl-chilli-powder": "Bowl of red chilli powder with dried chillies",
  "dabbi-chilli-powder": "Wrinkled dried red chillies", "turmeric-powder": "Bright turmeric powder, close up",
  "coriander-powder": "Whole coriander seeds in a bowl", "chicken-masala": "Spoons of ground spices on a dark table",
  "meat-masala": "Whole and ground spices on a dark table", "garam-masala": "Star anise, cinnamon, bay leaf and fennel",
  "black-pepper": "Whole black peppercorns, close up", nutmeg: "Whole nutmeg with cloves", mace: "Nutmeg seeds wrapped in red mace",
  "shah-jeera": "Slim dark seeds, close up", "bay-leaf": "A dried bay leaf", cinnamon: "Cinnamon sticks",
  "black-seed": "Small black seeds", "wheat-powder": "Wheat grains", "wheat-puttu-podi": "Flour with ears of wheat",
  "steamed-rice-puttu-podi": "Bowl of white flour", "steamed-cholam-puttu-podi": "Flour, close up", "matta-rice": "Red-streaked rice grains",
  millets: "Millet grains", honey: "Honey being poured", "roasted-cashew": "Roasted cashews", "salted-cashew": "Cashew nuts",
  "almond-gold": "Almonds, close up", "dried-lemon": "Whole dried lemons",
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function build(cat: Category, seed: Seed, active: boolean): Product {
  // Four related: same shelf first, then the two related shelves.
  const pool = [cat.slug, ...cat.related].flatMap((c) => confirmed[c]).map((s) => s.slug);
  return {
    images: photos[seed.slug] ? [{ src: `/img/${seed.slug}.jpg`, alt: photos[seed.slug] }] : [], inStock: true, recipes: [], // CONFIRM: pack sizes and prices
    variants: [{ id: "standard", label: "Standard pack", price: null }],
    ...seed,
    category: cat.slug, accent: cat.accent, active, bulkAvailable: true,
    related: pool.filter((s) => s !== seed.slug).slice(0, 4),
  };
}

export const allProducts: Product[] = categories.flatMap((cat) => [
  ...confirmed[cat.slug].map((s) => build(cat, s, true)),
  ...(toVerify[cat.slug] ?? []).map((name) => build(cat, { slug: slugify(name), name, short: "", description: "", uses: [] }, false)),
]);

/** Everything a visitor may see. */
export const products = allProducts.filter((p) => p.active);
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const productsIn = (slug: CategorySlug) => products.filter((p) => p.category === slug);
