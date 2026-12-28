// DRAFT: all four recipes need client approval before launch.
export type Ingredient = { text: string; product?: string };
export type Recipe = {
  slug: string; name: string; intro: string; image: string | null; alt: string;
  prep: number; cook: number; serves: number; category: import("./products").CategorySlug;
  ingredients: Ingredient[]; steps: string[]; related: string;
};
export const recipes: Recipe[] = [
  {
    slug: "kerala-chicken-curry", name: "Kerala Chicken Curry", category: "masalas", related: "kashmiri-chilli-fish-curry",
    intro: "Roasted coriander, coconut milk and curry leaves in a gravy made for rice or appam.",
    image: "/img/recipe-chicken.jpg", alt: "Curry in a thick red-brown gravy on a white plate", prep: 20, cook: 40, serves: 4,
    ingredients: [
      { text: "750 g chicken, cut into curry pieces" },
      { text: "2 tsp Kashmiri chilli powder", product: "kashmiri-chilli-powder" },
      { text: "1½ tbsp coriander powder", product: "coriander-powder" },
      { text: "½ tsp turmeric powder", product: "turmeric-powder" },
      { text: "2 tsp chicken masala", product: "chicken-masala" },
      { text: "½ tsp garam masala, to finish", product: "garam-masala" },
      { text: "½ tsp crushed black pepper", product: "black-pepper" },
      { text: "1 small stick cinnamon", product: "cinnamon" },
      { text: "2 onions, sliced; 1 tomato, chopped" },
      { text: "1 tbsp ginger-garlic paste; 2 green chillies, slit" },
      { text: "1 cup thin coconut milk; ½ cup thick coconut milk" },
      { text: "2 tbsp coconut oil, 2 sprigs curry leaves, salt" },
    ],
    steps: [
      "Rub the chicken with turmeric, pepper and salt. Rest it for 15 minutes.",
      "Heat the coconut oil. Add cinnamon and one sprig of curry leaves, then the onions. Cook until golden brown.",
      "Add ginger-garlic paste and green chillies. Stir until the raw smell goes.",
      "Lower the flame. Add the chilli, coriander and chicken masala powders and stir for one minute without letting them burn.",
      "Add the tomato and cook until soft and the oil begins to separate.",
      "Add the chicken and thin coconut milk. Cover and simmer for 25 minutes, or until the chicken is cooked through.",
      "Stir in the thick coconut milk and garam masala. Warm gently without boiling, add the remaining curry leaves and rest for 5 minutes.",
    ],
  },
  {
    slug: "wheat-puttu", name: "Wheat Puttu", category: "puttu-podi-flours", related: "matta-rice-moru-curry",
    intro: "Steamed wheat and coconut, ready in the time it takes to make tea.",
    image: "/img/wheat-powder.jpg", alt: "Wheat grains", prep: 10, cook: 10, serves: 2,
    ingredients: [
      { text: "2 cups wheat puttu podi", product: "wheat-puttu-podi" },
      { text: "About ¾ cup water, with ½ tsp salt dissolved in it" },
      { text: "1 cup freshly grated coconut" },
      { text: "1 tsp ghee, to serve", product: "ghee" },
      { text: "Ripe banana or kadala curry, to serve" },
    ],
    steps: [
      "Put the puttu podi in a wide bowl. Sprinkle in the salted water a little at a time, rubbing it through with your fingertips.",
      "Stop when a handful holds its shape if pressed but crumbles when touched. Rest it for 5 minutes and break up any lumps.",
      "Boil water in the base of the puttu kutti.",
      "Layer the tube: a spoon of coconut, then flour to one third, and repeat. Finish with coconut. Do not press it down.",
      "Steam for 5 to 6 minutes, until steam comes steadily from the top. Rest for a minute.",
      "Push the puttu out and serve hot with ghee and banana, or with kadala curry.",
    ],
  },
  {
    slug: "kashmiri-chilli-fish-curry", name: "Kashmiri Chilli Fish Curry", category: "chilli-powders", related: "matta-rice-moru-curry",
    intro: "Deep red, sour with kudampuli, and better the next day.",
    image: "/img/recipe-fish.jpg", alt: "Fish curry in a steel bowl on a dark table", prep: 20, cook: 25, serves: 4,
    ingredients: [
      { text: "600 g firm fish, such as seer or kingfish, in thick pieces" },
      { text: "2½ tbsp Kashmiri chilli powder", product: "kashmiri-chilli-powder" },
      { text: "1 tbsp coriander powder", product: "coriander-powder" },
      { text: "½ tsp turmeric powder", product: "turmeric-powder" },
      { text: "3 pieces kudampuli, soaked in ½ cup warm water" },
      { text: "10 shallots, sliced; 6 garlic cloves; 1 inch ginger, sliced" },
      { text: "½ tsp mustard seeds; ¼ tsp fenugreek seeds" },
      { text: "3 tbsp coconut oil, 2 sprigs curry leaves, salt" },
      { text: "Matta rice, to serve", product: "matta-rice" },
    ],
    steps: [
      "Mix the chilli, coriander and turmeric powders with a little water to make a smooth paste.",
      "Heat the oil in a clay pot or heavy pan. Crackle the mustard, then add fenugreek, ginger, garlic, shallots and curry leaves. Cook until soft.",
      "Add the spice paste on a low flame. Stir until it darkens and the oil rises.",
      "Add the kudampuli with its water, 1½ cups of hot water and salt. Boil for 5 minutes.",
      "Slide in the fish. Simmer for 10 to 12 minutes until cooked through. Swirl the pan instead of stirring.",
      "Finish with a little raw coconut oil and curry leaves. Rest it for at least 30 minutes, then serve with matta rice.",
    ],
  },
  {
    slug: "matta-rice-moru-curry", name: "Matta Rice with Moru Curry", category: "rice-millets", related: "kashmiri-chilli-fish-curry",
    intro: "Red-streaked rice and warm, golden buttermilk curry. The everyday Kerala lunch.",
    image: "/img/recipe-moru.jpg", alt: "Yellow yogurt curry topped with curry leaves", prep: 15, cook: 45, serves: 4,
    ingredients: [
      { text: "2 cups matta rice", product: "matta-rice" },
      { text: "2 cups thick, slightly sour curd, whisked smooth" },
      { text: "½ tsp turmeric powder", product: "turmeric-powder" },
      { text: "½ cup grated coconut, 2 green chillies and ½ tsp cumin, ground to a paste" },
      { text: "½ tsp mustard seeds; ¼ tsp fenugreek seeds; 2 dried red chillies" },
      { text: "4 shallots, sliced; 1 sprig curry leaves" },
      { text: "1 tbsp coconut oil, salt" },
    ],
    steps: [
      "Wash the rice until the water runs clear. Boil it in about 8 cups of water for 35 to 45 minutes, until soft with a little bite. Drain.",
      "Mix the coconut paste with turmeric, salt and ½ cup of water. Simmer for 5 minutes.",
      "Turn the flame to its lowest. Stir in the curd and keep stirring until it is warm and steaming. Do not let it boil, or it will split.",
      "In a small pan, heat the oil and crackle the mustard. Add fenugreek, dried chillies, shallots and curry leaves and fry until golden.",
      "Pour the tempering over the curry. Rest for 5 minutes and serve over hot matta rice.",
    ],
  },
];
export const getRecipe = (s: string) => recipes.find((r) => r.slug === s);
