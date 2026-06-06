/**
 * Central content store for Utica Bakery.
 * Every section reads from here so real bakery content swaps in one place.
 * TODO: Replace placeholder imagery with real Utica Bakery product photography.
 */

export const business = {
  name: "Utica Bakery",
  tagline: "Handcrafted Italian pastries, filled fresh to order.",
  shortDescription:
    "An authentic Italian-European bakery in Apex, NC. Old-world technique, weekend hours, fresh-filled pastries.",
  address: {
    street: "430 Upchurch St",
    city: "Apex",
    region: "NC",
    postal: "27502",
    full: "430 Upchurch St, Apex, NC 27502",
  },
  phone: "919-267-4844",
  phoneHref: "tel:+19192674844",
  email: "Uticabakery@gmail.com",
  emailHref: "mailto:Uticabakery@gmail.com",
  hours: [
    { day: "Saturday", open: "10:00", close: "18:00", label: "10am to 6pm" },
    { day: "Sunday", open: "10:00", close: "18:00", label: "10am to 6pm" },
  ],
  weekdayNote: "Closed Monday through Friday. Follow Facebook for special weekday pop-ups.",
  social: {
    facebook: "https://www.facebook.com/", // TODO: Replace with real Utica Bakery Facebook URL
    instagram: "https://www.instagram.com/", // TODO: Replace with real Utica Bakery Instagram URL
  },
  // Google Maps embed for 430 Upchurch St, Apex, NC. Uses the public iframe form so no API key is needed.
  mapEmbed:
    "https://maps.google.com/maps?q=430%20Upchurch%20St%2C%20Apex%2C%20NC&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapDirections:
    "https://www.google.com/maps/dir/?api=1&destination=430+Upchurch+St,Apex,NC",
};

export const navLinks = [
  { label: "Menu", href: "#menu" },
  { label: "Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
  { label: "Order", href: "#order" },
];

export const trustStats = {
  rating: 4.9,
  ratingMax: 5,
  reviewThemes: [
    "Customers call it the real deal.",
    "Fresh-filled cannoli that taste like home.",
    "House-made creams worth the drive.",
    "Old-world bakery, right in Apex.",
    "A weekend ritual for Cary and Holly Springs locals.",
  ],
  serviceArea: "Loved by Apex, Cary, Holly Springs, and Raleigh.",
};

/**
 * Signature pastries. Each item is used by the pinned scroll section and the
 * menu cards. Image URLs are Unsplash placeholders.
 * TODO: Replace every image with real Utica Bakery product photography.
 */
export const signaturePastries = [
  {
    id: "cannoli",
    name: "Cannoli",
    short: "Crisp shells filled fresh with house-made cream.",
    long:
      "Hand-rolled shells, fried for a perfect snap, then piped to order with sweet ricotta cream. Never sitting. Never soggy. Filled the moment you order.",
    image:
      "https://images.unsplash.com/photo-1631206753348-db44968fd440?auto=format&fit=crop&w=1400&q=80",
    note: "Filled fresh",
  },
  {
    id: "lobster-tails",
    name: "Lobster Tails",
    short: "Flaky, layered, rich, and made for weekend cravings.",
    long:
      "A South Philly classic by way of southern Italy. Hundreds of paper-thin pastry layers wrapped around French cream and chocolate, baked golden, finished with powdered sugar.",
    image:
      "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1400&q=80",
    note: "Weekend favorite",
  },
  {
    id: "sfogliatelle",
    name: "Sfogliatelle",
    short: "Delicate pastry folds with old-world texture.",
    long:
      "Shaped by hand into hundreds of crisp ridges, filled with sweet ricotta and candied citrus. The Napoli pastry, the way it was meant to be eaten.",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=80",
    note: "Old-world technique",
  },
  {
    id: "eclairs",
    name: "Éclairs",
    short: "Classic pastry, glossy finish, house-made filling.",
    long:
      "Crisp choux pastry, piped with vanilla cream, finished with a glossy chocolate top. A patisserie staple, made the long way.",
    image:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1400&q=80",
    note: "Filled fresh",
  },
  {
    id: "stuffed-breads",
    name: "Stuffed Breads",
    short: "Savory, hearty, and made for sharing.",
    long:
      "Soft enriched dough wrapped around prosciutto, salami, cheeses, and roasted vegetables. Cut into slabs at the table. Built for Sunday afternoons.",
    image:
      "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=1400&q=80",
    note: "Bring to share",
  },
  {
    id: "cookies-cakes",
    name: "Cookies & Cakes",
    short: "Weekend treats, special orders, and celebration classics.",
    long:
      "Pignoli, biscotti, sfogliatine, ricotta cake, cassata for big occasions. Order ahead for birthdays, anniversaries, and holiday tables.",
    image:
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1400&q=80",
    note: "Special order",
  },
];

/**
 * Full menu, organized by category. Used by the menu cards.
 * TODO: Confirm weekly rotation list with the bakery.
 */
export const menuCategories = [
  {
    id: "pastries",
    label: "Pastries",
    blurb: "Filled to order. Never pre-piped.",
    items: [
      {
        name: "Cannoli",
        description: "Sweet ricotta cream, crisp shell.",
        tag: "Filled fresh",
        image:
          "https://images.unsplash.com/photo-1631206753348-db44968fd440?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Lobster Tail",
        description: "Layered shell, French cream, chocolate finish.",
        tag: "Weekend favorite",
        image:
          "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Sfogliatella",
        description: "Hand-folded ridges, ricotta and citrus.",
        tag: "Old-world",
        image:
          "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Éclair",
        description: "Vanilla cream, glossy chocolate top.",
        tag: "Filled fresh",
        image:
          "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "breads",
    label: "Breads & Savory",
    blurb: "Sliced by the loaf or stuffed for sharing.",
    items: [
      {
        name: "Stuffed Bread",
        description: "Prosciutto, salami, provolone, roasted veg.",
        tag: "Bring to share",
        image:
          "https://images.unsplash.com/photo-1549931319-a545dcf3bc73?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Italian Loaf",
        description: "Crackling crust, open crumb, baked fresh.",
        tag: "Weekend favorite",
        image:
          "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Focaccia",
        description: "Olive oil, sea salt, herbs, sliced to order.",
        tag: "By the slab",
        image:
          "https://images.unsplash.com/photo-1573599852326-2d4da0bbe613?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Savory Hand Pies",
        description: "Spinach, ricotta, sausage, seasonal fillings.",
        tag: "Rotating",
        image:
          "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "cookies",
    label: "Cookies",
    blurb: "By the piece or by the tray.",
    items: [
      {
        name: "Pignoli",
        description: "Almond paste rolled in pine nuts.",
        tag: "Classic",
        image:
          "https://images.unsplash.com/photo-1568051243851-f9b136146e97?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Biscotti",
        description: "Twice-baked, anise or almond.",
        tag: "Travel well",
        image:
          "https://images.unsplash.com/photo-1559656914-a30970c1affd?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Rainbow Cookies",
        description: "Almond layers, raspberry, chocolate finish.",
        tag: "Holiday tray",
        image:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Italian Butter Cookies",
        description: "Assorted shapes, dipped and decorated.",
        tag: "By the dozen",
        image:
          "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
  {
    id: "cakes",
    label: "Cakes & Special Orders",
    blurb: "Plan ahead for birthdays, weddings, and holidays.",
    items: [
      {
        name: "Ricotta Cake",
        description: "Honey, citrus zest, light crumb.",
        tag: "Special order",
        image:
          "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Cassata",
        description: "Sponge, ricotta, candied fruit, marzipan.",
        tag: "Celebration",
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Tiramisu",
        description: "Espresso, mascarpone, cocoa, made fresh.",
        tag: "By the tray",
        image:
          "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=80",
      },
      {
        name: "Custom Celebration Cake",
        description: "Tell us the occasion. We will design it with you.",
        tag: "Order ahead",
        image:
          "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80",
      },
    ],
  },
];

export const processPoints = [
  {
    number: "01",
    title: "Filled fresh to order",
    body: "Pastries are filled when you order them, not the night before. The shell stays crisp, the cream stays cold.",
  },
  {
    number: "02",
    title: "House-made custards and creams",
    body: "Ricotta, pastry cream, mascarpone, lemon curd. Made in small batches, from scratch, every weekend.",
  },
  {
    number: "03",
    title: "Old-world baking technique",
    body: "Hand-laminated doughs, slow ferments, recipes passed down. The long way, because shortcuts taste like shortcuts.",
  },
  {
    number: "04",
    title: "A weekend destination in Apex",
    body: "Open Saturday and Sunday, 10am to 6pm. Look for the black trailer on Upchurch Street.",
  },
];

/**
 * Curated gallery. Mixes product, process, and place to give visual rhythm.
 * TODO: Replace with real Utica Bakery photography. Vary aspect ratios per intent.
 */
export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1100&q=80",
    alt: "Tray of assorted Italian pastries from the bakery case.",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1100&q=80",
    alt: "Crusty Italian bread loaves cooling on a rack.",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1568051243851-f9b136146e97?auto=format&fit=crop&w=1100&q=80",
    alt: "Close up of pignoli cookies dusted with powdered sugar.",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&w=1100&q=80",
    alt: "Hands shaping bread dough on a floured surface.",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1100&q=80",
    alt: "Slice of ricotta cake on a small ceramic plate.",
    aspect: "aspect-[3/4]",
  },
  {
    src: "https://images.unsplash.com/photo-1573599852326-2d4da0bbe613?auto=format&fit=crop&w=1100&q=80",
    alt: "Slab of focaccia with herbs and olive oil.",
    aspect: "aspect-square",
  },
  {
    src: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1100&q=80",
    alt: "Italian rainbow cookies stacked on parchment.",
    aspect: "aspect-[4/5]",
  },
  {
    src: "https://images.unsplash.com/photo-1488477304112-4944851de03d?auto=format&fit=crop&w=1100&q=80",
    alt: "Baker pulling a tray of pastries from the oven.",
    aspect: "aspect-[3/4]",
  },
];

/**
 * Paraphrased local-love themes. NOT scraped exact quotes. Safe for portfolio use.
 */
export const reviews = [
  {
    body: "The cannoli are filled in front of you. Shells stay crisp. Cream tastes like Sicily.",
    name: "A weekend regular",
    source: "Google",
  },
  {
    body: "Found the black trailer on a Saturday morning. Now we drive in from Cary every weekend.",
    name: "Local family",
    source: "Facebook",
  },
  {
    body: "Sfogliatelle this good are usually a flight away. Right here in Apex. Worth the line.",
    name: "Italian-American transplant",
    source: "Yelp",
  },
  {
    body: "Ordered a celebration cake for a birthday. They asked the right questions and delivered.",
    name: "Special-order customer",
    source: "Google",
  },
  {
    body: "Stuffed bread for a cookout. Disappeared in ten minutes. Already planning the next one.",
    name: "Holly Springs neighbor",
    source: "Facebook",
  },
  {
    body: "Old-school bakery taste with real care. The kind of place you bring people to brag about.",
    name: "Raleigh foodie",
    source: "Google",
  },
];

export const heroAssets = {
  // TODO: Replace with real Utica Bakery hero macro pastry photograph
  background:
    "https://images.unsplash.com/photo-1620921568790-c1cf8984624c?auto=format&fit=crop&w=2400&q=85",
  // TODO: Replace with cutout pastry PNG sitting on transparent background for fake-depth foreground
  foreground:
    "https://images.unsplash.com/photo-1631206753348-db44968fd440?auto=format&fit=crop&w=900&q=85",
};

export const storyAssets = {
  // TODO: Replace with real baker / process photograph from Utica Bakery
  primary:
    "https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&w=1600&q=85",
  // TODO: Replace with secondary process detail shot
  secondary:
    "https://images.unsplash.com/photo-1488477304112-4944851de03d?auto=format&fit=crop&w=1100&q=85",
};

export const finalCtaAsset = {
  // TODO: Replace with cinematic full-bleed pastry close-up
  src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=2400&q=85",
};
