const dishes = {
  bruschetta: {
    name: "Bruschetta al Pomodoro",
    english: "Tomato Bruschetta",
    price: "€8",
    image: "images/food/bruschetta.jpg",
    description:
      "Grilled bread, ripe tomatoes, fresh basil, and extra virgin olive oil.",
    ingredients: [
      "Grilled bread",
      "Ripe tomatoes",
      "Fresh basil",
      "Extra virgin olive oil",
      "Garlic",
    ],
  },
  arancini: {
    name: "Arancini di Riso",
    english: "Saffron Rice Balls",
    price: "€10",
    image: "images/food/arancini.jpg",
    description:
      "Crispy saffron rice balls filled with mozzarella and ragù, fried until golden.",
    ingredients: [
      "Arborio rice",
      "Saffron",
      "Mozzarella",
      "Ragù",
      "Breadcrumbs",
      "Parmesan",
    ],
  },

  caprese: {
    name: "Caprese Classica",
    english: "Classic Caprese",
    price: "€12",
    image: "images/food/caprese.jpg",
    description:
      "Buffalo mozzarella, heirloom tomatoes, and aged balsamic, finished with fresh basil.",
    ingredients: [
      "Buffalo mozzarella",
      "Heirloom tomatoes",
      "Fresh basil",
      "Aged balsamic",
      "Extra virgin olive oil",
    ],
  },

  carpaccio: {
    name: "Carpaccio di Manzo",
    english: "Beef Carpaccio",
    price: "€14",
    image: "images/food/carpaccio.jpg",
    description:
      "Thinly sliced raw beef, rocket, parmesan shavings, and lemon dressing.",
    ingredients: [
      "Beef tenderloin",
      "Rocket",
      "Parmesan",
      "Lemon",
      "Capers",
      "Olive oil",
    ],
  },

  tagliatelle: {
    name: "Tagliatelle al Ragù",
    english: "Pasta with Meat Sauce",
    price: "€18",
    image: "images/food/tagliatelle.jpg",
    description:
      "Fresh egg pasta with slow-cooked Tuscan meat sauce, simmered for hours.",
    ingredients: [
      "Fresh egg pasta",
      "Ground beef",
      "Tomato sauce",
      "Red wine",
      "Carrot",
      "Celery",
      "Onion",
    ],
  },

  risotto: {
    name: "Risotto ai Funghi",
    english: "Mushroom Risotto",
    price: "€17",
    image: "images/food/risotto.jpg",
    description:
      "Creamy arborio rice with wild mushrooms and parmesan, finished with butter.",
    ingredients: [
      "Arborio rice",
      "Wild mushrooms",
      "Parmesan",
      "White wine",
      "Vegetable stock",
      "Butter",
    ],
  },

  margherita: {
    name: "Margherita Napoletana",
    english: "Classic Tomato Pizza",
    price: "€15",
    image: "images/food/margherita.jpg",
    description:
      "Wood-fired pizza with San Marzano tomatoes and fior di latte mozzarella.",
    ingredients: [
      "Pizza dough",
      "San Marzano tomatoes",
      "Fior di latte mozzarella",
      "Fresh basil",
      "Olive oil",
    ],
  },

  bistecca: {
    name: "Bistecca alla Fiorentina",
    english: "Florentine Steak",
    price: "€48",
    image: "images/food/bistecca.jpg",
    description:
      "Grilled T-bone steak, rosemary, and Tuscan olive oil — served for two.",
    ingredients: [
      "T-bone steak",
      "Rosemary",
      "Garlic",
      "Tuscan olive oil",
      "Sea salt",
      "Black pepper",
    ],
  },

  pollo: {
    name: "Pollo al Limone",
    english: "Chicken with Lemon",
    price: "€19",
    image: "images/food/pollo.jpg",
    description: "Pan-roasted chicken with lemon, capers, and fresh herbs.",
    ingredients: [
      "Chicken breast",
      "Lemon",
      "Capers",
      "White wine",
      "Butter",
      "Parsley",
    ],
  },

  tiramisu: {
    name: "Tiramisu della Casa",
    english: "House Tiramisu",
    price: "€9",
    image: "images/food/tiramisu.jpg",
    description:
      "Espresso-soaked ladyfingers, mascarpone, and cocoa dust — a house classic.",
    ingredients: [
      "Ladyfingers",
      "Espresso",
      "Mascarpone",
      "Eggs",
      "Sugar",
      "Cocoa powder",
    ],
  },

  "panna-cotta": {
    name: "Panna Cotta",
    english: "Vanilla Cream Pudding",
    price: "€8",
    image: "images/food/panna-cotta.jpg",
    description: "Silky vanilla cream with seasonal berry compote.",
    ingredients: [
      "Heavy cream",
      "Vanilla bean",
      "Sugar",
      "Gelatin",
      "Seasonal berries",
    ],
  },

  gelato: {
    name: "Gelato Artigianale",
    english: "Artisan Gelato",
    price: "€7",
    image: "images/food/gelato.jpg",
    description:
      "Three scoops of handmade gelato — pistachio, stracciatella, or limone.",
    ingredients: ["Milk", "Cream", "Sugar", "Pistachio / Chocolate / Lemon"],
  },

  cannoli: {
    name: "Cannoli Siciliani",
    english: "Sicilian Cannoli",
    price: "€8",
    image: "images/food/cannoli.jpg",
    description:
      "Crisp pastry shells filled with sweet ricotta and pistachios.",
    ingredients: [
      "Pastry shell",
      "Ricotta cheese",
      "Powdered sugar",
      "Pistachios",
      "Chocolate chips",
    ],
  },

  espresso: {
    name: "Espresso",
    english: "Black Coffee",
    price: "€3",
    image: "images/food/espresso.jpg",
    description: "Single or double shot, roasted locally in Firenze.",
    ingredients: ["Espresso beans", "Water"],
  },

  chianti: {
    name: "Chianti Classico",
    english: "Tuscan Red Wine",
    price: "€9 / €36",
    image: "images/food/chianti.jpg",
    description: "Glass or bottle — bold Tuscan red from local vineyards.",
    ingredients: ["Sangiovese grapes"],
  },

  limoncello: {
    name: "Limoncello",
    english: "Lemon Liqueur",
    price: "€6",
    image: "images/food/limoncello.jpg",
    description: "House-made lemon liqueur, served chilled.",
    ingredients: ["Lemon zest", "Alcohol", "Sugar", "Water"],
  },

  acqua: {
    name: "Acqua Minerale",
    english: "Mineral Water",
    price: "€4",
    image: "images/food/acqua.jpg",
    description: "Still or sparkling, served in a 750ml bottle.",
    ingredients: ["Mineral water"],
  },
};
