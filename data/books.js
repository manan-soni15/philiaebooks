// The single source of truth for every ebook in the store.
//
// To add or replace a cover: put the image in /public/images/books/ and set
//   cover: "/images/books/<file>.jpg"
// Leave `cover: null` to show the category-tinted placeholder.
//
// To set a price:      price: "$9"  (price labels stay hidden until an amount is set)
// To publish a book:   set status: "published" and add its gumroadUrl.
// `order` controls "Newest First" sorting: a higher number means newer.
//
// NOTE: descriptions, highlights and audiences for the published books are starter
// text written from their titles. Replace them with your real book copy.

export const books = [
  // ---------------------------------------------------------------- Published
  {
    id: "bk-001",
    slug: "bold-and-easy-animals-coloring-book",
    title: "Bold and Easy Animals Coloring Book",
    cover: "/images/books/bold-easy-animals-coloring-cover.png",
    category: "Kids-Activities",
    description:
      "Big, bold animal outlines that are easy to color and fun to finish. A relaxed coloring book for young artists and anyone who likes a calm creative break.",
    highlights: [
      "Bold, simple animal designs that are easy to color inside",
      "Pages to enjoy on screen or print at home",
      "A relaxed, low-pressure creative activity",
    ],
    audience: "Young children, parents looking for screen-free activities, and anyone who enjoys easy coloring.",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/coloring",
    status: "published",
    featured: true,
    releaseDate: null,
    order: 1,
  },
  {
    id: "bk-002",
    slug: "attention-reset",
    title: "Attention Reset",
    cover: "/images/books/attention-reset-cover.jpeg",
    category: "mind-lifestyle",
    description:
      "A practical guide to winning back your focus from constant notifications, scrolling, and noise, one small reset at a time.",
    highlights: [
      "Why attention feels so scattered in a connected world",
      "Simple resets you can try in an ordinary day",
      "Habits that make calmer, more focused days easier to keep",
    ],
    audience: "Anyone who feels distracted, overstimulated, or tired of living through a screen.",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/attention-reset",
    status: "published",
    featured: true,
    releaseDate: null,
    order: 2,
  },
  {
    id: "bk-003",
    slug: "ai-side-hustles-for-retirees-and-50-plus",
    title: "AI Side Hustles for Retirees and 50+",
    cover: "/images/books/ai-side-hustles-cover.png",
    category: "money-careers",
    description:
      "Ideas for using everyday AI tools to explore flexible side income, written with retirees and the 50+ audience in mind.",
    highlights: [
      "Beginner-friendly ways to start using AI tools",
      "Side hustle ideas that suit flexible, at-home schedules",
      "Practical starting points rather than technical jargon",
    ],
    audience: "Retirees and people over 50 who want to explore extra income with modern tools.",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/aihustles",
    status: "published",
    featured: true,
    releaseDate: null,
    order: 3,
  },
  {
    id: "bk-004",
    slug: "divedeep",
    title: "DiveDeep",
    cover: "/images/books/dive-deep-cover.jpg",
    category: "learning-discovery",
    description:
      "A curious reader's guide to going beneath the surface, packed with fascinating things worth knowing.",
    highlights: [
      "Fascinating ideas explained clearly",
      "A visual, easy-to-browse reading experience",
      "Plenty to share and talk about afterwards",
    ],
    audience: "Curious readers of all ages who enjoy learning something new.",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/divedeep",
    status: "published",
    featured: true,
    releaseDate: null,
    order: 4,
  },
  {
    id: "bk-005",
    slug: "fryhappy",
    title: "FryHappy",
    cover: "/images/books/fryhappy-cover.jpeg",
    category: "food-home",
    description:
      "Air fryer recipes for busy people: quick, simple meals that fit around a full schedule.",
    highlights: [
      "Straightforward air fryer recipes for everyday meals",
      "Designed for busy weeknights",
      "Easy to follow, with no fancy equipment beyond the air fryer",
    ],
    audience: "Busy people and air fryer owners who want easy, dependable meals.",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/fryhappy",
    status: "published",
    featured: true,
    releaseDate: null,
    order: 5,
  },


  {
    id: "bk-010",
    slug: "children-draw-the-same-thing",
    title: "The Children Draw the Same Thing",
    cover: "/images/books/children-draw-the-same-thing-cover.png",
    category: "fiction-stories",
    description: "A mysterious story inspired by the unsettling image of children repeatedly drawing the same thing.",
    highlights: [
      "A mysterious, story-led premise",
      "An atmospheric reading experience",
      "A tale for readers who enjoy unusual fiction",
    ],
    audience: "Readers who enjoy imaginative and mysterious fiction.",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/children_draw_the_same_thing",
    status: "published",
    featured: false,
    releaseDate: null,
    order: 10,
  },
  {
    id: "bk-011",
    slug: "the-ultimate-christmas-party-book",
    title: "The Ultimate Christmas Party Book",
    cover: "/images/books/ultimate-christmas-party-book-cover.jpg",
    category: "Kids-Activities",
    description: "A festive collection of Christmas party games and activities for bringing people together during the holidays.",
    highlights: [
      "100+ games, challenges, and fun activities",
      "Ideas for festive gatherings",
      "Activities for memorable holiday parties",
    ],
    audience: "Hosts, families, and groups planning a Christmas celebration.",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/the_ultimate_christmas_party_book",
    status: "published",
    featured: false,
    releaseDate: null,
    order: 11,
  },
  // -------------------------------------------------------------- End of catalog
  {
    id: "bk-006",
    slug: "the-joy-of-an-unproductive-weekend",
    title: "The Joy of an Unproductive Weekend",
    category: "mind-lifestyle",
    description:
      "A refreshing approach to enjoying your weekends without productivity pressure, constant planning, or guilt.",
    highlights: [
      "Enjoying free time without feeling you must earn it",
      "Letting go of constant planning and optimizing",
      "Shaking off weekend guilt",
    ],
    audience: "Overworked professionals who never quite switch off.",
    cover: "/images/books/joy-of-an-unproductive-weekend-cover.jpg",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/the_joy_of_an_unproductive_weekend",
    status: "published",
    featured: false,
    releaseDate: null,
    order: 6,
  },
  {
    id: "bk-007",
    slug: "the-grocery-reset",
    title: "The Grocery Reset",
    subtitle: "How to Plan 30 Days of Meals Without Wasting Food or Money",
    category: "food-home",
    description:
      "Practical meal planning, grocery organization, less food waste, and smarter household spending, all in one 30-day plan.",
    highlights: [
      "Meal planning that fits a real household",
      "Organizing your grocery shopping",
      "Wasting less food and spending less money",
    ],
    audience: "Budget-conscious American households.",
    cover: "/images/books/the-grocery-reset-cover.jpeg",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/the_grocery_reset",
    status: "published",
    featured: false,
    releaseDate: null,
    order: 7,
  },
  {
    id: "bk-008",
    slug: "the-analog-rebellion",
    title: "The Analog Rebellion",
    category: "mind-lifestyle",
    description:
      "A screen-free lifestyle experiment for people who feel their entire lives happen through a phone.",
    highlights: [
      "A guided experiment in stepping away from the screen",
      "What changes when your phone is no longer the center of the day",
      "Ideas for what to do with the time you get back",
    ],
    audience: "People who feel their whole life happens through a phone.",
    cover: "/images/books/the-analog-rebellion-cover.jpg",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/the_analog_rebellion",
    status: "published",
    featured: false,
    releaseDate: null,
    order: 8,
  },
  {
    id: "bk-009",
    slug: "the-hobby-roulette",
    title: "The Hobby Roulette",
    category: "mind-lifestyle",
    description:
      "A hobby discovery guide for adults who feel burnt out, disconnected from their interests, or unsure what they enjoy anymore.",
    highlights: [
      "A gentle way to find out what you enjoy again",
      "Ideas for adults who feel burnt out or disconnected",
      "Low-pressure ways to try something new",
    ],
    audience: "Adults who feel burnt out, disconnected from their interests, or unsure what they enjoy anymore.",
    cover: "/images/books/the-hobby-roulette-cover.jpeg",
    price: null,
    gumroadUrl: "https://philiaebooks.gumroad.com/l/the_hobby_roulette",
    status: "published",
    featured: false,
    releaseDate: null,
    order: 9,
  },
];
