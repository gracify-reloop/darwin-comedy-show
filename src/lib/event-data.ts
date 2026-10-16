export interface Speaker {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface TicketType {
  id: string;
  priceId: string;
  name: string;
  session: "early" | "late";
  sessionTime: string;
  badge?: string;
  price: number;
  formattedPrice: string;
  description: string;
  features: string[];
}

export const EVENT_DETAILS = {
  title: "Speak Life Comedy Fundraiser",
  headline:
    "A night of non-stop laughter, joy, and purpose in Darwin! 100% clean comedy shows raising funds for Darwin's 97 Seven Speak Life Appeal",
  tag: "In-person",
  dateFormatted: "Sat, Nov 21 • 6:30 PM - 10:00 PM ACST",
  dateShort: "Sat, Nov 21 • 6:30 PM ACST",
  venue: "Darwin Baptist Church",
  address: "Ross Smith Avenue, Ludmilla, NT, 0820",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Darwin+Baptist+Church%2C+Ross+Smith+Avenue%2C+Ludmilla%2C+NT%2C+0820&query_place_id=ChIJi4xbs9mTwCwRDEec2c_ss5Q",
  organizer: {
    name: "Darwin's 97 Seven",
    email: "ceo@darwins97seven.com",
    website: "https://darwins97seven.com",
    logo: "https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/cover-images/2023dc54-20d8-4bb4-8978-74291a7738c6.png?fmt=webp&qlt=80&rsz=fit&wdt=160",
  },
  coverImage:
    "https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/cover-images/935e8422-58f1-4add-a0c4-4a215424cb59.png?fmt=webp&qlt=80&rsz=fit&wdt=1920",
  aboutText: [
    "A night of non-stop laughter, joy, and purpose in Darwin! Join top-tier national comedians for a 100% clean comedy show raising funds for Darwin's 97 Seven Speak Life Appeal. Two shows, pick your time.",
    "There is an early show at 6:30pm for those who need an early bed time and an 8:30pm late show for the night owls.",
  ],
  priceRange: "A$35 – A$48.85",
};

export const SCHEDULE_SESSIONS = [
  {
    id: "early",
    title: "Early Show",
    time: "6:30 PM – 8:00 PM ACST",
    doors: "Doors open 6:00 PM",
    description: "For those who do not want to stay up too late.",
  },
  {
    id: "late",
    title: "Late Show",
    time: "8:30 PM – 10:00 PM ACST",
    doors: "Doors open 8:00 PM",
    description: "For those finishing work later or the night owls who run deeper into the night.",
  },
];

export const TICKETS: TicketType[] = [
  {
    id: "std-early",
    priceId: "6aa737f8b365711d709fe4ba",
    name: "Standard (6:30pm)",
    session: "early",
    sessionTime: "6:30 PM – 8:00 PM",
    price: 35.0,
    formattedPrice: "A$35.00",
    description: "General admission seating for the 6:30 PM Early Show.",
    features: [
      "Full 90-minute clean comedy showcase",
      "General admission entry",
      "Supports 97 Seven Appeal",
    ],
  },
  {
    id: "std-late",
    priceId: "6ac881ee757ce9908113651e",
    name: "Standard (8:00pm)",
    session: "late",
    sessionTime: "8:30 PM – 10:00 PM",
    badge: "Late Show",
    price: 35.0,
    formattedPrice: "A$35.00",
    description: "General admission seating for the 8:30 PM Late Show.",
    features: [
      "Full 90-minute clean comedy showcase",
      "General admission entry",
      "Supports 97 Seven Appeal",
    ],
  },
  {
    id: "vip-early",
    priceId: "6aa73828928c5715aa478152",
    name: "VIP (6:30pm)",
    session: "early",
    sessionTime: "6:30 PM – 8:00 PM",
    badge: "VIP Perks",
    price: 48.85,
    formattedPrice: "A$48.85",
    description:
      "Priority reserved seating near front + exclusive post-show Meet & Greet with all comedians.",
    features: [
      "Priority seating near the stage",
      "Exclusive Meet & Greet with all 4 performers",
      "Complimentary beverage",
      "Supports 97 Seven Appeal",
    ],
  },
  {
    id: "vip-late",
    priceId: "6ac8820b3418badd94157dbb",
    name: "VIP (8:00pm)",
    session: "late",
    sessionTime: "8:30 PM – 10:00 PM",
    badge: "VIP Perks",
    price: 48.85,
    formattedPrice: "A$48.85",
    description:
      "Priority reserved seating near front + exclusive post-show Meet & Greet with all comedians.",
    features: [
      "Priority seating near the stage",
      "Exclusive Meet & Greet with all 4 performers",
      "Complimentary beverage",
      "Supports 97 Seven Appeal",
    ],
  },
];

export const SPEAKERS: Speaker[] = [
  {
    id: "luke-holt",
    name: "Luke Holt",
    role: "MC, Radio-Host, Stand-Up Comedian & Storyteller",
    image:
      "https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/speaker-images/b54f16fd-8fc3-4f81-853f-2f9cf3c132ea.jpg?fmt=webp&qlt=80&rsz=fit&wdt=160",
    bio: "Beloved radio personality, high-energy MC, and stand-up storyteller known across Australia for keeping crowds in stitches with wholesome family-safe humor and infectious energy.",
  },
  {
    id: "kalah-lovegrove",
    name: "Kalah Lovegrove",
    role: "Stand-Up Comedian & Storyteller",
    image:
      "https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/speaker-images/63e0063c-563e-4347-8f85-93b4a8f5208a.jpg?fmt=webp&qlt=80&rsz=fit&wdt=160",
    bio: "Stand-up sensation and gifted comedic storyteller who brings relatable observational comedy, laugh-out-loud anecdotes, and warm charisma to every stage she graces.",
  },
  {
    id: "nathan-ranclaud",
    name: "Nathan Ranclaud",
    role: "Stand-Up Comedian & Storyteller",
    image:
      "https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/speaker-images/a1906700-ab19-404b-b460-aeb3ac2070c8.png?fmt=webp&qlt=80&rsz=fit&wdt=160",
    bio: "Award-winning stand-up comedian with razor-sharp comedic timing and hilarious reflections on life, family, and Australian culture.",
  },
  {
    id: "ben-price",
    name: "Ben Price",
    role: "Impersonator & Comedian",
    image:
      "https://assetsdrm.clientclub.net/images/events-management/gcs_crm-events-production/location/R3WWfPdPV5R9V55l4OmR/events-management/speaker-images/990cd81d-bd17-4d12-9f0e-9ac665df7f51.png?fmt=webp&qlt=80&rsz=fit&wdt=160",
    bio: "Australia's premier impressionist, renowned for mimicking over 200 world celebrities, politicians, and pop-culture icons with uncanny comedic accuracy on national TV and stages worldwide.",
  },
];

export const FAQS = [
  {
    question: "When is the show?",
    answer:
      "Saturday, November 21st, 2026. Two shows available: an Early Show (doors 6:00 PM, show 6:30 PM) and a Late Show (doors 8:00 PM, show 8:30 PM). Each show runs approximately 90 minutes.",
  },
  {
    question: "What's included in VIP?",
    answer:
      "VIP tickets ($48.85) include priority seating near the front and an exclusive meet & greet with all four performers after the show. Limited VIP spots per session.",
  },
  {
    question: "Is it family-friendly?",
    answer:
      "Yes! All acts perform clean, uplifting material without foul language or adult themes. Suitable for teenagers, parents, and seniors alike.",
  },
  {
    question: "Where do funds go?",
    answer:
      "100% of event proceeds go towards the Speak Life Appeal - funding 97 Seven's Careline prayer support, Cards of Hope, and radio airwaves.",
  },
  {
    question: "Can I book for a group?",
    answer:
      "Absolutely! Church groups, work teams, and families can purchase in bulk when reserving for either show.",
  },
  {
    question: "Is there a discount on a double pass?",
    answer:
      "No. Every ticket is $35 (or $48.85 for VIP). There's no discount for buying two; the $70 double pass is a separate gifting option that funds seats for someone in need.",
  },
];
