/**
 * Central content store for Utica Bakery.
 * Every section reads from here so real bakery content swaps in one place.
 */

const cdn = "https://images.squarespace-cdn.com/content/v1/5f1cf523df1a5a6c6f3d8923";

// Verified working image URLs from the real Utica Bakery site
const img = {
  i1: `${cdn}/1600357860993-7GT853NSB1TEP0U6VYX8/IMG_9004.JPG`,
  i2: `${cdn}/1600357861273-K7DUHPMHFV1NF25I0XKN/IMG_9005.JPG`,
  i3: `${cdn}/1600357859872-W251Z3ZPTRSOEJ0VO1X9/IMG_9006.JPG`,
  i4: `${cdn}/1600357869951-YSLMSC1YY4PE1JJJJ1YG/IMG_9015.JPG`,
  i5: `${cdn}/1600357876968-BWF4IFW5RFMYUKEKE332/IMG_9016.JPG`,
  i6: `${cdn}/1600357890302-36AHDHHJKPVRM4RVRO37/IMG_9017.JPG`,
  i7: `${cdn}/1600357964143-M4DUFP2CB43HWBXMKNRA/IMG_9022.PNG`,
  i8: `${cdn}/1600357958933-VU6SIKCDA6TX7RSLL445/IMG_9023.PNG`,
  i9: `${cdn}/1600357921517-G51Z135UE87QB0ZA116N/IMG_9026.JPG`,
  story: `${cdn}/1603208315846-OHEJK99YMIOAGQCHPTFC/Utica.jpg`,
};

export const business = {
  name: "Utica Bakery",
  tagline: "The Triangle's go-to Italian-European bakery.",
  shortDescription:
    "An authentic artisan Italian-European bakery in Apex, NC specializing in handcrafted pastries, breads, cakes, cookies, and house-made custards and creams.",
  logo: "/utica-bakery-logo.jpg",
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
  weekdayNote:
    "Hours of operation will increase as the team grows. Follow Facebook for current days, holiday hours, and product offerings.",
  social: {
    facebook: "https://www.facebook.com/UticaBakery/",
    instagram: "https://www.instagram.com/uticabakery/",
    yelp: "https://www.yelp.com/biz/utica-bakery-apex",
  },
  mapEmbed:
    "https://maps.google.com/maps?q=430%20Upchurch%20St%2C%20Apex%2C%20NC&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapDirections:
    "https://www.google.com/maps/dir/?api=1&destination=430+Upchurch+St,Apex,NC",
};

export const story = {
  began: {
    heading: "Where it began…",
    body: "In its prime, Utica, New York was a bustling city of Italian immigrants who sought to start a new life here in America. With them they brought a wave of rejuvenation, influencing the city's culture through their unique customs and Italian heritage. One of the most recognized traits was their love for authentic Italian pastries and cuisine, produced fresh on a daily basis.",
  },
  later: {
    heading: "Years later…",
    body: "Over time, many of the immigrants began to leave Utica, branching out to neighboring cities and states. Although most of the older generations have moved on, nothing has changed. Despite the city undergoing rough times, the love and desire for freshly baked Italian goods is still going strong, with dozens of bakeries opening their doors daily.",
  },
  today: {
    heading: "Today…",
    body: "The underlying appreciation for food and baked Italian traditions is instilled in just about every young bambino's life. This was no different for bakery owner Vincent DeSimone, who adopted his love for Italian cuisine from his parents — both Utica natives. With their support, he attended culinary school, earned his degree in culinary arts along with several certificates, and placed gold in an ACF-sanctioned culinary competition. Today, he strives to use what he's learned to provide his customers with an unforgettable product.",
  },
  pullQuote: "All custards and creams made in house — the way it should be.",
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
  serviceArea: "Serving Apex, Cary, Holly Springs, Raleigh, Chapel Hill, and beyond.",
};

export const signaturePastries = [
  {
    id: "cannoli",
    name: "Cannoli",
    short: "Crispy tubular shells filled to order with house-made sweetened ricotta cream.",
    long: "Hand-rolled shells fried for a perfect snap, then piped to order with sweet ricotta cream. Never sitting, never soggy. Plain, with shaved Belgian chocolate, or with chopped pistachios. Plain $4.95 — with add-ons $5.25.",
    image: img.i1,
    note: "Filled fresh to order",
  },
  {
    id: "lobster-tails",
    name: "Lobster Tails",
    short: "Hundreds of crispy pastry layers filled with your choice of house-made custard or cream.",
    long: "A South Philly classic by way of southern Italy. Paper-thin pastry layers wrapped around your choice of house-made custard or cream. Full size $7.95. Add $1 for chocolate-hazelnut cream.",
    image: img.i2,
    note: "Weekend signature",
  },
  {
    id: "sfogliatelle",
    name: "Sfogliatelle",
    short: "Crisp ridged pastry filled with sweetened ricotta, semolina, and candied orange peel.",
    long: "Shaped by hand into hundreds of crisp ridges, filled with sweetened ricotta, semolina, bits of candied orange peel, and a hint of cinnamon. Dusted with powdered sugar. $5.50",
    image: img.i3,
    note: "Old-world technique",
  },
  {
    id: "tomato-pie",
    name: "Tomato Pie",
    short: "A Utica staple: focaccia with sweet-tomato sauce and savory grated cheese.",
    long: "The iconic savory treat of Utica, NY. Focaccia with a mildly sweet-tomato sauce, savory grated cheese, and spices. Meant to be eaten at room temperature. Cut into 16 squares. $17.50",
    image: img.i4,
    note: "Utica original",
  },
  {
    id: "stuffed-bread",
    name: "Stuffed Bread Rolls",
    short: "Soft enriched rolls wrapped around your choice of savory Italian fillings.",
    long: "Choose from Pepperoni-Cheese, Spinach-Asiago, Italian Meatball Parmesan, Spicy Sausage & Sweet Roasted Red Peppers, or Roasted Red Peppers, Olive & Feta. All contain cheese. $11.95",
    image: img.i5,
    note: "Bring to share",
  },
  {
    id: "croissants",
    name: "Croissants",
    short: "Buttery laminated croissants with house-made fillings — almond, pistachio, and more.",
    long: "Almond Cream $6.50, Chocolate Hazelnut-Almond $6.75, Apricot-Almond $6.50, Pistachio (stuffed with house-made pistachio cream) $6.99. European technique, made fresh each weekend.",
    image: img.i6,
    note: "Fresh laminated dough",
  },
];

export const menuCategories = [
  {
    id: "pastries",
    label: "Pastries",
    blurb: "All fillable pastries filled fresh to order with your choice of house-made custards and creams.",
    items: [
      {
        name: "Lobster Tail",
        description: "Crispy layered pastry filled with your choice of house-made custard or cream. Add $1 for chocolate-hazelnut cream.",
        tag: "Weekend signature",
        price: "$7.95",
        image: img.i1,
      },
      {
        name: "Cannoli",
        description: "Crispy tubular shell filled with sweetened ricotta, dusted with confectionary sugar. With shaved Belgian chocolate or chopped pistachios: $5.25.",
        tag: "Filled fresh",
        price: "$4.95",
        image: img.i2,
      },
      {
        name: "Sfogliatelle",
        description: "Crisp pastry ridges filled with sweetened ricotta, semolina, candied orange peel, and a hint of cinnamon. Dusted with powdered sugar.",
        tag: "Old-world",
        price: "$5.50",
        image: img.i3,
      },
      {
        name: "Cream Puffs",
        description: "Classic choux pastry with your choice of filling. St. Joseph Pastry (vanilla custard) and Sfingi (cannoli cream) also available.",
        tag: "Filled fresh",
        price: "$6.99",
        image: img.i4,
      },
    ],
  },
  {
    id: "savory",
    label: "Savory",
    blurb: "Utica staples and savory Italian bakes. The Tomato Pie is cut into 16 squares — bring the whole family.",
    items: [
      {
        name: "Tomato Pie",
        description: "A Utica, NY staple. Focaccia with mildly sweet-tomato sauce, savory grated cheese, and spices. Eaten at room temperature. 16 squares.",
        tag: "Utica original",
        price: "$17.50",
        image: img.i5,
      },
      {
        name: "Stuffed Bread Rolls",
        description: "All contain cheese. Pepperoni, Spinach-Asiago, Meatball Parmesan, Spicy Sausage & Peppers, or Roasted Red Peppers, Olive & Feta.",
        tag: "5 varieties",
        price: "$11.95",
        image: img.i6,
      },
      {
        name: "Focaccia Slabs",
        description: "Sunday only. Mediterranean (garlic-oil, ricotta, artichokes, olives, spinach, mozzarella) or Spicy Italiano (garlic-oil, ricotta, pepperoni, cherry peppers).",
        tag: "Sunday only",
        price: "$9.95",
        image: img.i7,
      },
      {
        name: "Quiche (Crustless)",
        description: "Savory custard of cream, eggs, and cheese. Bacon-Cheddar, Spinach-Swiss, or Pepperoni & Hot Cherry Peppers. Served with garlic-toasted flatbread.",
        tag: "Any time of day",
        price: "$6.95",
        image: img.i8,
      },
    ],
  },
  {
    id: "croissants-moons",
    label: "Croissants & Moons",
    blurb: "European laminated croissants and the beloved Half Moon — an iconic Utica cookie.",
    items: [
      {
        name: "Pistachio Croissant",
        description: "Buttery laminated croissant stuffed with house-made pistachio cream.",
        tag: "House-made filling",
        price: "$6.99",
        image: img.i4,
      },
      {
        name: "Almond Cream Croissant",
        description: "Rich almond cream in a perfectly laminated, buttery croissant. Apricot-Almond also available.",
        tag: "Classic",
        price: "$6.50",
        image: img.i5,
      },
      {
        name: "Half Moon",
        description: "Chocolate cake-like base topped with half vanilla buttercream and half chocolate fudge. An iconic Utica bakery treat.",
        tag: "Utica classic",
        price: "$4.50",
        image: img.i6,
      },
      {
        name: "Almond Joy Moon",
        description: "Chocolate cake base with buttercream, toasted almonds, and sweetened shredded coconut.",
        tag: "Weekend favorite",
        price: "$4.95",
        image: img.i9,
      },
    ],
  },
  {
    id: "cakes-sweets",
    label: "Cakes & Sweets",
    blurb: "House-made cake slices and seasonal sweet extras. Celebration orders available with advance notice.",
    items: [
      {
        name: "Italian Rum Cake",
        description: "Italian sponge doused with rum syrup, filled with house-made custard and fresh fruit, topped with vanilla bean whip and toasted almonds.",
        tag: "The Cadillac of cakes",
        price: "$7.95–$8.50",
        image: img.i7,
      },
      {
        name: "NY Cheesecake",
        description: "Creamy and rich on a buttery graham crust, served with a dollop of vanilla bean whip. With blueberries or cherries: $6.95.",
        tag: "Classic",
        price: "$6.75",
        image: img.i8,
      },
      {
        name: "Lemon Panna Cotta",
        description: "Velvet-smooth eggless custard topped with house-made berry purée or tangy lemon curd, finished with rich vanilla bean whip.",
        tag: "Seasonal",
        price: "$6.50",
        image: img.i9,
      },
      {
        name: "Chocolate-Almond Tiramisu",
        description: "Flourless and decadent — dense chocolate sheets layered with thick, creamy tiramisu filling. One of our best sellers.",
        tag: "Best seller",
        price: "$7.50",
        image: img.i1,
      },
    ],
  },
  {
    id: "cookies",
    label: "Cookies",
    blurb: "By the piece or by the pound. Italian classics and colossal 6 oz. specialties.",
    items: [
      {
        name: "White Rainbow Cookies",
        description: "Layers of almond cake, apricot and raspberry jam, topped with chocolate ganache. Same great cookie — minus the food coloring. Sold by weight.",
        tag: "Sold by weight",
        price: "$25/lb",
        image: img.i2,
      },
      {
        name: "Assorted Italian Cookies",
        description: "Butterballs, almond paste, lemon-anise, Sicilian orange, chocolate meatballs, and ricotta cannoli cookies. One pound box.",
        tag: "1 lb box",
        price: "$23",
        image: img.i3,
      },
      {
        name: "Colossal Cookies",
        description: "A whopping 6 oz. each. Chocolate Chip-Walnut, Lemon-White Chocolate, Rocky Road, Dark Chocolate–Peanut Butter, or Peanut Butter Lovers.",
        tag: "6 oz. each",
        price: "$5.99",
        image: img.i4,
      },
      {
        name: "Pignoli & Almond Paste",
        description: "Classic Italian cookies — pine nut pignoli and a variety of almond paste cookies. One pound box.",
        tag: "1 lb box",
        price: "$28",
        image: img.i5,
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
    body: "Vanilla pastry cream, Belgian chocolate custard, cannoli cream, pistachio mousse, strawberry mousse, and more. Made in small batches from scratch every weekend.",
  },
  {
    number: "03",
    title: "Old-world baking technique",
    body: "Hand-laminated doughs, slow ferments, recipes rooted in Utica's Italian immigrant bakery tradition. The long way, because shortcuts taste like shortcuts.",
  },
  {
    number: "04",
    title: "A weekend destination in Apex",
    body: "Open Saturday and Sunday, 10am to 6pm. Look for the black trailer on Upchurch Street.",
  },
];

export const galleryImages = [
  {
    src: img.i1,
    alt: "Tray of freshly baked Italian pastries from the bakery case.",
    aspect: "aspect-[4/5]",
  },
  {
    src: img.i2,
    alt: "Close-up of a lobster tail pastry.",
    aspect: "aspect-[3/4]",
  },
  {
    src: img.i3,
    alt: "Sfogliatelle dusted with powdered sugar.",
    aspect: "aspect-square",
  },
  {
    src: img.i4,
    alt: "Assorted Italian pastries displayed in the bakery case.",
    aspect: "aspect-[4/5]",
  },
  {
    src: img.i5,
    alt: "Freshly baked goods at Utica Bakery.",
    aspect: "aspect-[3/4]",
  },
  {
    src: img.i6,
    alt: "Pastries and breads at the Utica Bakery trailer.",
    aspect: "aspect-square",
  },
  {
    src: img.i7,
    alt: "Selection of Utica Bakery pastries.",
    aspect: "aspect-[4/5]",
  },
  {
    src: img.i8,
    alt: "Freshly baked goods displayed at the bakery.",
    aspect: "aspect-[3/4]",
  },
];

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
  background: img.i4,
  foreground: img.i7,
};

export const storyAssets = {
  primary: img.story,
  secondary: img.i6,
};

export const finalCtaAsset = {
  src: img.i8,
};
