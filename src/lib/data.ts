// Frontend-only mock data.
// Listing photos use picsum seeds as reliable placeholders, these get replaced
// by real photos once live listings are connected.

export const agent = {
  name: "Mikko Lucernas",
  title: "Las Vegas REALTOR®",
  focus: "New Construction & Relocation Specialist",
  email: "mikko.lucernas@lvpinoyrealtor.com",
  // Real number from Mikko's Google Business Profile
  phone: "(702) 488-1206",
  phoneHref: "tel:+17024881206",
  license: "REALTOR®",
  brokerage: "Real Broker",
};

export type NavChild = { label: string; href: string };
export type NavItem = { label: string; href?: string; children?: NavChild[] };

// Primary menu requested by the client: Home, Search Homes, About, Guides, Contact.
export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Search Homes", href: "/buy" },
  { label: "About", href: "/#about" },
  {
    label: "Guides",
    children: [
      { label: "All Guides & Checklists", href: "/guides" },
      { label: "First-Time Buyers", href: "/guides/first-time-buyers" },
      { label: "VA & Military Buyers", href: "/guides/va-loan" },
      { label: "New Construction", href: "/guides/new-construction" },
      { label: "Relocating to Las Vegas", href: "/guides/relocation" },
      { label: "Selling Your Home", href: "/guides/sellers" },
      { label: "What's My Home Worth?", href: "/home-valuation" },
      { label: "Mortgage Calculator", href: "/resources/mortgage-calculator" },
      { label: "VA Loan Calculator", href: "/resources/va-loan-calculator" },
      { label: "Mikko's Blog", href: "/blog" },
    ],
  },
  { label: "Contact", href: "/#contact" },
];

export type Listing = {
  price: string;
  priceNum: number;
  beds: number;
  baths: number;
  sqft: string;
  address: string;
  area: string;
  tag: string;
  seed: string;
  lat: number;
  lng: number;
  type: "Single Family" | "Townhome" | "Condo";
  garage: number;
  singleStory: boolean;
  pool: boolean;
  newBuild: boolean;
};

export const listings: Listing[] = [
  {
    price: "$519,990",
    beds: 3,
    baths: 2.5,
    sqft: "2,102",
    address: "8946 Sanibel Shore Ave",
    area: "Summerlin, Las Vegas",
    tag: "New Construction",
    seed: "vegas-home-01",
    lat: 36.1912,
    lng: -115.331,
    priceNum: 519990,
    type: "Single Family",
    garage: 2,
    singleStory: false,
    pool: false,
    newBuild: true,
  },
  {
    price: "$649,000",
    beds: 4,
    baths: 3,
    sqft: "2,850",
    address: "2731 Crimson Ridge St",
    area: "Henderson, NV",
    tag: "Mountain View",
    seed: "vegas-home-02",
    lat: 36.0102,
    lng: -115.0455,
    priceNum: 649000,
    type: "Single Family",
    garage: 3,
    singleStory: false,
    pool: true,
    newBuild: false,
  },
  {
    price: "$475,000",
    beds: 3,
    baths: 2,
    sqft: "1,980",
    address: "6410 Desert Bloom Ct",
    area: "North Las Vegas, NV",
    tag: "Move-In Ready",
    seed: "vegas-home-03",
    lat: 36.2835,
    lng: -115.1352,
    priceNum: 475000,
    type: "Townhome",
    garage: 2,
    singleStory: true,
    pool: false,
    newBuild: false,
  },
  {
    price: "$899,000",
    beds: 5,
    baths: 4,
    sqft: "3,450",
    address: "1188 Amber Canyon Way",
    area: "Southwest Las Vegas",
    tag: "Luxury",
    seed: "vegas-home-04",
    lat: 36.0181,
    lng: -115.2853,
    priceNum: 899000,
    type: "Single Family",
    garage: 3,
    singleStory: false,
    pool: true,
    newBuild: false,
  },
  {
    price: "$564,500",
    beds: 4,
    baths: 3,
    sqft: "2,410",
    address: "7532 Heartland Bay Dr",
    area: "Tule Springs, N. Las Vegas",
    tag: "Gated Community",
    seed: "vegas-home-05",
    lat: 36.3205,
    lng: -115.2902,
    priceNum: 564500,
    type: "Single Family",
    garage: 2,
    singleStory: false,
    pool: false,
    newBuild: true,
  },
];

export type Community = {
  name: string;
  slug: string;
  blurb: string;
  seed: string;
  image?: string;
  span: "wide" | "tall" | "std";
  priceNote: string;
  intro: string;
  highlights: string[];
};

export const communities: Community[] = [
  {
    name: "Summerlin",
    slug: "summerlin",
    blurb: "Master-planned luxury living",
    seed: "summerlin-lv",
    image: "/communities/summerlin.jpg",
    span: "wide",
    priceNote: "Homes from the $500s to $2M+",
    intro:
      "Summerlin is Las Vegas' flagship master-planned community, tucked against the Red Rock foothills on the west side. Trails, parks, top-rated schools, and Downtown Summerlin's shopping and dining make it one of the most sought-after places to live in the valley.",
    highlights: [
      "150+ miles of trails and dozens of parks",
      "Top-rated schools and golf",
      "New construction and luxury resale",
    ],
  },
  {
    name: "Henderson",
    slug: "henderson",
    blurb: "Family-friendly & top schools",
    seed: "henderson-nv",
    image: "/communities/henderson.jpg",
    span: "std",
    priceNote: "Homes from the $400s to $1M+",
    intro:
      "Consistently ranked one of the safest cities in the country, Henderson pairs strong schools and family neighborhoods with easy access to the Strip and the airport. From Green Valley to Inspirada and Cadence, there's a fit for every budget.",
    highlights: [
      "Among the safest cities in the U.S.",
      "Great schools and parks",
      "Masterplans like Cadence and Inspirada",
    ],
  },
  {
    name: "Southwest Las Vegas",
    slug: "southwest",
    blurb: "Modern homes near the 215",
    seed: "southwest-lv",
    image: "/communities/southwest.jpg",
    span: "std",
    priceNote: "Homes from the $450s to $1.5M",
    intro:
      "The Southwest is one of the fastest-growing parts of the valley, with newer neighborhoods, quick 215 beltway access, and an easy commute to the airport and the Strip. A favorite for buyers who want modern homes close to everything.",
    highlights: [
      "Newer construction and modern layouts",
      "Quick 215 and airport access",
      "Close to Mountain's Edge and Rhodes Ranch",
    ],
  },
  {
    name: "North Las Vegas",
    slug: "north-las-vegas",
    blurb: "Fast-growing new communities",
    seed: "north-lv",
    span: "tall",
    priceNote: "Homes from the $380s to $700s",
    intro:
      "North Las Vegas is where much of the valley's new construction is happening, and it's one of the best values for buyers. Brand-new masterplans, VA-friendly builders, and strong incentives make it a top pick for first-time and military buyers.",
    highlights: [
      "Most active new construction in the valley",
      "Best value for first-time and VA buyers",
      "Gated masterplans like Aliante and Villages at Tule Springs",
    ],
  },
  {
    name: "Tule Springs",
    slug: "tule-springs",
    blurb: "Brand-new masterplan north",
    seed: "tule-springs",
    span: "std",
    priceNote: "Homes from the $400s to $600s",
    intro:
      "Tule Springs, in the far north valley, is one of the newest masterplans in Las Vegas, next to the Tule Springs Fossil Beds National Monument. Gated communities, fresh amenities, and 0%-down-friendly new builds make it a standout for value buyers.",
    highlights: [
      "Brand-new gated masterplans",
      "Next to a national monument and open space",
      "VA and FHA-friendly new construction",
    ],
  },
  {
    name: "Northwest",
    slug: "northwest",
    blurb: "Established & centrally close",
    seed: "northwest-lv",
    span: "std",
    priceNote: "Homes from the $400s to $900s",
    intro:
      "The Northwest blends established neighborhoods with newer pockets, offering central access to Summerlin, the 95, and Downtown. A solid choice for buyers who want a settled feel without giving up convenience.",
    highlights: [
      "Established, centrally located neighborhoods",
      "Easy access to the 95 and Summerlin",
      "Mix of resale and newer homes",
    ],
  },
];

export function getCommunity(slug: string) {
  return communities.find((c) => c.slug === slug);
}

export type Service = {
  title: string;
  tagline: string;
  copy: string;
  icon: "buyers" | "sellers" | "relocation" | "newbuild" | "military";
  href: string;
  imageSeed: string;
  highlights: string[];
};

export const services: Service[] = [
  {
    title: "Home Buyers",
    tagline: "Find it first, buy it right",
    copy: "Search Las Vegas homes, tour on your schedule, and buy with a local who negotiates hard for you.",
    icon: "buyers",
    href: "/buy",
    imageSeed: "svc-buyers-lv",
    highlights: [
      "Every new listing, the moment it hits",
      "Private tours on your timeline",
      "A local who negotiates for you",
    ],
  },
  {
    title: "Sellers",
    tagline: "Priced right, marketed everywhere",
    copy: "A pricing and marketing plan that puts your home in front of the right buyers, and closes it.",
    icon: "sellers",
    href: "/guides/sellers",
    imageSeed: "svc-sellers-lv",
    highlights: [
      "Priced on real, current comps",
      "Pro photos, video, and drone",
      "Seen across the top listing sites, Google, and social",
    ],
  },
  {
    title: "VA & Military Buyers",
    tagline: "0% down, from a veteran who gets it",
    copy: "0% down VA loans, base-to-base relocation, and homes chosen around your PCS timeline. I help fellow veterans land the right deal.",
    icon: "military",
    href: "/guides/va-loan",
    imageSeed: "svc-va-lv",
    highlights: [
      "0% down and no monthly PMI",
      "Built around your PCS timeline",
      "New construction, VA-friendly",
    ],
  },
  {
    title: "Relocation to Las Vegas",
    tagline: "Move from anywhere, stress-free",
    copy: "Moving from California or out of state? I make the whole move simple, from first video tour to keys.",
    icon: "relocation",
    href: "/guides/relocation",
    imageSeed: "svc-relo-lv",
    highlights: [
      "Live video tours from anywhere",
      "Neighborhood matching",
      "Close before you even fly in",
    ],
  },
  {
    title: "New Construction",
    tagline: "Builder deals, on your side",
    copy: "Builder incentives, lot selection, and someone on your side of the table, at no cost to you.",
    icon: "newbuild",
    href: "/guides/new-construction",
    imageSeed: "svc-newbuild-lv",
    highlights: [
      "Incentives negotiated for you",
      "Lot and upgrade guidance",
      "Representation at no cost to you",
    ],
  },
];

export type SoldCard = {
  img: string;
  price: string;
  community: string;
  detail: string;
};

export const soldCards: SoldCard[] = [
  {
    img: "/sold/sold-1.png",
    price: "$473,000",
    community: "Sky Falls by D.R. Horton",
    detail: "North Las Vegas · 4 bd · 2.5 ba · 2,436 sqft · 3.99% VA loan, 0% down",
  },
  {
    img: "/sold/sold-2.png",
    price: "$447,000",
    community: "Heartland Bay by D.R. Horton",
    detail: "Aliante, Tule Springs · 4 bd · 2-car garage · 3.99% FHA · gated masterplan",
  },
];

// Mikko's real recent closings (from his own deal notes).
export type SoldDeal = {
  community: string;
  builder: string;
  area: string;
  price: string;
  meta: string;
  tag: string;
  story: string;
  seed: string;
};

export const recentlySold: SoldDeal[] = [
  {
    community: "Hinson Hills",
    builder: "Lennar",
    area: "Southwest Las Vegas",
    price: "$546K+",
    meta: "4 bd · 3 ba · 2,255 sqft · corner lot",
    tag: "New Construction",
    story:
      "California buyers who never had to fly in. Built from the ground up in about 5 months, with $32,000+ in builder incentives, handled remotely start to finish.",
    seed: "sold-hinson-hills",
  },
  {
    community: "Symmetry Bay at Cadence",
    builder: "Cadence Masterplan",
    area: "Henderson, NV",
    price: "$554K",
    meta: "4 bd + loft · 2.5 ba · 2-car garage",
    tag: "VA · $0 Down",
    story:
      "A $0-down VA loan with $0 out of pocket for my buyer. 3.75% rate, closing costs covered, all appliances included, and a $75/mo HOA with pool, park, and courts.",
    seed: "sold-symmetry-bay",
  },
  {
    community: "Paldona",
    builder: "Pulte Homes",
    area: "Spring Valley, Las Vegas",
    price: "$500K",
    meta: "3 bd · 2.5 ba · 2,034 sqft · was $614K",
    tag: "$114K Off",
    story:
      "$114,000 below the original price. $0-down VA loan with the builder covering $31,500 toward the rate buydown and closing costs. My buyer locked 4.5% for 30 years, minutes from Costco, IKEA, and the 215.",
    seed: "sold-paldona",
  },
];

// Mikko's real Google rating (google.com/maps profile).
export const googleRating = {
  score: "4.9",
  count: 29,
  // Link to view all reviews
  url: "https://www.google.com/maps/place//@38.5150409,-94.7130341,5z/data=!3m1!4b1!4m3!3m2!1s0x80c8e9335973d72d:0x9f02bbc8efd45bc4!12e1",
  // Client's direct "leave a review" link
  writeUrl: "https://g.page/r/CcRb1O_luwKfEAE/review",
};

export type Review = {
  name: string;
  role: string;
  text: string;
  /** Star rating; the saved reviews below are all 5 stars. */
  rating?: number;
  /** Reviewer's Google profile, for attribution on live reviews. */
  url?: string;
  /** Reviewer's Google profile photo, on live reviews. */
  photo?: string;
  /** Google's letter-avatar color, for reviewers without a profile photo. */
  avatarColor?: string;
};

// Real reviews pulled from Mikko's Google Business Profile (transcribed verbatim,
// trimmed to complete sentences).
export const reviews: Review[] = [
  {
    name: "Sulav Shah",
    role: "Home buyers",
    avatarColor: "#0288d1",
    text: "Working with Mikko to buy our new home was an incredible experience from start to finish. From day one, he was exceptionally professional, communicative, and reliable. His attention to detail is commendable, he noticed things in properties that we completely overlooked and always made sure we had all the facts before making any decisions.",
  },
  {
    name: "Mamta Basnet",
    role: "First-time home buyers",
    avatarColor: "#78909c",
    text: "Thank you so much, Mikko, for being a part of this beautiful journey with us! You started as our realtor, but along the way, you became more like a friend and family. Your advice, patience, guidance, and professionalism throughout the whole process meant so much to us.",
  },
  {
    name: "Katrina Andrea Eay",
    role: "Home buyer",
    photo: "/reviews/katrina-andrea-eay.jpg",
    text: "Working with Mikko was a wonderful experience from start to finish. Sobrang knowledgeable, attentive, and always available to answer my questions and address any concerns. His guidance and dedication made the home-buying process much less overwhelming.",
  },
  {
    name: "Lizbeth Herrera",
    role: "Home buyer",
    avatarColor: "#7b1fa2",
    text: "Yes! That's my realtor Mikko! You are simply the best! From day one, you made the whole process smooth, stress-free, and even exciting. Super patient, knowledgeable, and always ready to help.",
  },
  {
    name: "Monching Sarabia",
    role: "Relocated from Texas",
    photo: "/reviews/monching-sarabia.jpg",
    text: "Told Mikko I will be moving to LV back when I was still in TX. He took time in going from one builder to another and communicating only thru videocalls. We were able to find a house in a location that he highly recommend. Fast forward to 2026, we finally closed and my family couldn't be any happier.",
  },
  {
    name: "Jun Rayos",
    role: "First-time home buyers",
    photo: "/reviews/jun-rayos.jpg",
    text: "Me and my girlfriend had the pleasure of working with Mikko Lucernas as our realtor, and I couldn't be more impressed with his professionalism, dedication, and exceptional service. Mikko went above and beyond to ensure that every aspect of our home buying experience was smooth and stress free.",
  },
  {
    name: "Dawn Aubrey Eclevia",
    role: "Home buyers",
    photo: "/reviews/dawn-aubrey-eclevia.jpg",
    text: "Buying a home can be overwhelming, but my realtor made it such a positive experience. We had such a wonderful experience working with Mikko! He was always available whenever we had questions and made the whole process stress-free. He not only guided us through each step but also recommended reliable people along the way.",
  },
  {
    name: "Ven0ms",
    role: "Home buyers · Las Vegas",
    photo: "/reviews/ven0ms.jpg",
    text: "Mikko made an excellent job in assisting my family in buying a Las Vegas house from day 1 to final walkthrough.",
  },
  {
    name: "Zharry Abalos",
    role: "Family relocated to Las Vegas",
    avatarColor: "#ef6c00",
    text: "My cousin recently had the pleasure of working with Mikko Lucernas to buy a house in Las Vegas, and the experience was outstanding from start to finish. Mikko's professionalism, expertise, and dedication were evident throughout the entire process.",
  },
  {
    name: "Lexei Belden",
    role: "First-time home buyers",
    avatarColor: "#2e7d32",
    text: "Mikko is a wonderful agent, very patient and kind. He took us step by step and followed up with us every day and night, answering all our questions. He was by our side throughout all of it. He made our first time buying a home experience very special.",
  },
  {
    name: "Raffy Lumabas",
    role: "Home buyer",
    photo: "/reviews/raffy-lumabas.jpg",
    text: "Working with Mikko was an absolute pleasure! He is very knowledgeable, patient, and always available to answer my questions throughout the home-buying process. I highly recommend Mikko to anyone looking to buy or sell a home!",
  },
  {
    name: "Dsyshery Manalang",
    role: "Home buyer",
    avatarColor: "#e64a19",
    text: "Mikko Lucernas is a truly exceptional realtor who I would not hesitate to recommend to anyone looking to buy or sell a property. His dedication, expertise, and customer-centric approach make him a standout professional in the real estate industry.",
  },
  {
    name: "Klyn Fetalvero",
    role: "Las Vegas client",
    photo: "/reviews/klyn-fetalvero.jpg",
    text: "Highly recommended Mikko Lucernas! Super approachable, professional, and very knowledgeable when it comes to real estate here in Las Vegas. Very smooth to talk to and will really help you every step of the way.",
  },
  {
    name: "Joey Sagad",
    role: "Home buyer",
    avatarColor: "#7b1fa2",
    text: "VERY HONEST REALTOR. Gave me a lot of options.",
  },
  {
    name: "Carlos Dumali",
    role: "Las Vegas client",
    photo: "/reviews/carlos-dumali.jpg",
    text: "A very professional person. Easy to talk with. A very accommodating person. Always there to help.",
  },
  {
    name: "Lucy Oshea",
    role: "Home buyer",
    avatarColor: "#689f38",
    text: "Mikko is an agent who values your business and an advocate to protect clients’ interests. He is transparent, displays patience and has good communication skills. Most importantly, he knows how to get client’s offer/counter offer accepted.",
  },
  {
    name: "Hannie Joy Panes",
    role: "New-construction buyer",
    avatarColor: "#7b1fa2",
    text: "Mikko is the best realtor in Vegas! He was incredibly easy to work with and made the entire buying process seamless. His excellent communication, honesty, integrity, and willingness to listen allowed us to purchase our brand-new property.",
  },
  {
    name: "M A",
    role: "Out-of-state, first-time buyer",
    avatarColor: "#00897b",
    text: "We had an excellent experience working with Mikko. From start to finish, he is professional, knowledgeable, very responsive, and genuinely committed to helping us find the right home. He made the entire process smooth and stress-free.",
  },
  {
    name: "E Reyes",
    role: "Army veteran · Las Vegas",
    photo: "/reviews/e-reyes.jpg",
    text: "Mikko was great to work with. He was always responsive, knowledgeable, and easy to communicate with, even with my busy schedule. He helped me understand my options, stay within my budget, and find a home with great incentives.",
  },
  {
    name: "Mark Lucernas",
    role: "Relocated from Seattle",
    photo: "/reviews/mark-lucernas.jpg",
    text: "Highly recommend Mikko if you're buying from out of state! I was coming from Seattle with no connections in Vegas and he made the whole thing so easy. He did video walkthroughs and was always reachable.",
  },
  {
    name: "Irrah Pedernal",
    role: "Under contract in days",
    photo: "/reviews/irrah-pedernal.jpg",
    text: "Mikko went above and beyond his duties to find us our perfect home. We only spent about 2-3 days before going under contract. He was there every step of the way. He's very friendly and accommodating.",
  },
  {
    name: "Aprile Zermeno",
    role: "Home seller",
    photo: "/reviews/aprile-zermeno.jpg",
    text: "Mikko is an expert in his craft. He sold my house without hesitation and the process became stress-free for me.",
  },
  {
    name: "Mary Grace Arbis",
    role: "First-time buyers",
    photo: "/reviews/mary-grace-arbis.jpg",
    text: "I have nothing but good reviews and would even give Mikko a rating of 10/10! As first-time home buyers, me and my husband were nervous and didn't know how to start our home buying process. Mikko has been a huge help.",
  },
  {
    name: "Aljon Inton",
    role: "First-time buyer · veteran",
    photo: "/reviews/aljon-inton.jpg",
    text: "This realtor is an excellent choice, especially for first-time homebuyers, given his extensive knowledge, helpful nature, and dedication to finding the perfect home. Plus, he speaks Tagalog!",
  },
  {
    name: "Chester Esteller",
    role: "Veteran buyer",
    photo: "/reviews/chester-esteller.jpg",
    text: "Mikko Lucernas is an outstanding realtor! From start to finish, he was professional, responsive, and genuinely had our best interests at heart. He made the entire home buying process smooth and stress-free.",
  },
  {
    name: "Zhairralyn Manansala",
    role: "Home buyer · Las Vegas",
    avatarColor: "#5c6bc0",
    text: "Mikko is a reliable realtor. From the beginning to end, he was there. When we have questions, he never hesitate to answer right away. Very supportive all throughout our home buying process. Mikko is one of the best!",
  },
  {
    name: "Drew Perez",
    role: "Relocation & retirement",
    photo: "/reviews/drew-perez.jpg",
    text: "Thank you so much Mikko for your patience, guidance and for driving with us all over Las Vegas to find a perfect retirement place for my out-of-state friend. You're simply the best!",
  },
  {
    name: "Chris Finster",
    role: "Relocated to Las Vegas",
    avatarColor: "#ab47bc",
    text: "Best in Vegas! Super helpful and always available to answer our questions. Made everything easy. Highly recommend!",
  },
];

// Real brand logos supplied by the client (public/icons/*).
// Paste each profile URL into `href`; icons with an empty href are hidden so
// the footer never links back to the top of the page.
export const socials = [
  { label: "Facebook", icon: "/icons/facebook.svg", href: "" },
  { label: "Instagram", icon: "/icons/instagram.svg", href: "" },
  { label: "TikTok", icon: "/icons/tiktok.svg", href: "" },
  { label: "YouTube", icon: "/icons/youtube.png", href: "" },
];

export const marketingSteps = [
  {
    k: "01",
    icon: "camera",
    title: "Pro photos & video",
    copy: "Magazine-quality photos, drone shots, and a walkthrough video that make your home stand out.",
  },
  {
    k: "02",
    icon: "social",
    title: "Seen across social",
    copy: "Your listing goes out to thousands on Facebook, Instagram, TikTok, and YouTube, where buyers actually spend their time.",
  },
  {
    k: "03",
    icon: "search",
    title: "Found on Google",
    copy: "Search-friendly listing pages put your home in front of buyers Googling homes in your neighborhood.",
  },
  {
    k: "04",
    icon: "buyers",
    title: "Serious buyers",
    copy: "Qualified showings and strong offers come straight to you, not lost on a big-box portal.",
  },
];
