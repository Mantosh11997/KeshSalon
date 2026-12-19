/* All the salon's content lives here. Replace the sample data with your own. */

const SALON = {
  name: "Kesh Studio",
  phone: "080 5550 0142",
  email: "hello@keshstudio.example",
  address: "14 Sample Road, Indiranagar, Bengaluru 560038",
  whatsapp: "",            // e.g. "919812345678". When set, bookings get a WhatsApp button.
  closedDay: 2,            // 0 = Sunday ... 2 = Tuesday
  open: 10,                // opening hour, 24h clock
  close: 20                // closing hour, 24h clock
};

/* price: one number, or [short, medium, long] when it depends on hair length. mins works the same way. */
const SERVICES = [
  { id: "cut",       cat: "Hair",   name: "Cut and finish",       note: "Consultation, wash, cut and blow-dry", price: [600, 900, 1200],    mins: [45, 60, 75] },
  { id: "blowdry",   cat: "Hair",   name: "Wash and blow-dry",    note: "Smooth, wavy or full of volume",       price: [400, 600, 800],     mins: [30, 40, 50] },
  { id: "updo",      cat: "Hair",   name: "Occasion styling",     note: "Updos, braids and pinned waves",       price: [900, 1500, 2000],   mins: [45, 60, 75] },
  { id: "keratin",   cat: "Hair",   name: "Keratin smoothing",    note: "Lasts about three months",             price: [3500, 5000, 6500],  mins: [120, 150, 180] },
  { id: "global",    cat: "Colour", name: "Full colour",          note: "Root to tip, ammonia-free option",     price: [1800, 2800, 3800],  mins: [90, 120, 150] },
  { id: "balayage",  cat: "Colour", name: "Balayage",             note: "Hand-painted, with toner and gloss",   price: [3200, 4800, 6500],  mins: [120, 165, 210] },
  { id: "roots",     cat: "Colour", name: "Root touch-up",        note: "Up to 3 cm of regrowth",               price: 1200,                mins: 75 },
  { id: "greys",     cat: "Colour", name: "Grey blending",        note: "Soft coverage for hair or beard",      price: 900,                 mins: 45 },
  { id: "fade",      cat: "Beard",  name: "Skin fade",            note: "Clipper fade with scissor top",        price: 700,                 mins: 45 },
  { id: "beard",     cat: "Beard",  name: "Beard shape and trim", note: "Line-up, trim and beard oil",          price: 350,                 mins: 25 },
  { id: "shave",     cat: "Beard",  name: "Hot towel shave",      note: "Two-pass straight razor shave",        price: 500,                 mins: 35 },
  { id: "facial",    cat: "Skin",   name: "Deep cleanse facial",  note: "Steam, extraction and clay mask",      price: 1500,                mins: 60 },
  { id: "detan",     cat: "Skin",   name: "De-tan treatment",     note: "Face and neck",                        price: 800,                 mins: 35 },
  { id: "massage",   cat: "Skin",   name: "Head and back massage",note: "Warm coconut or almond oil",           price: 1200,                mins: 45 },
  { id: "manicure",  cat: "Nails",  name: "Classic manicure",     note: "Shape, cuticles and polish",           price: 600,                 mins: 40 },
  { id: "gel",       cat: "Nails",  name: "Gel nails with art",   note: "Two accent nails included",            price: 1600,                mins: 75 },
  { id: "pedicure",  cat: "Nails",  name: "Spa pedicure",         note: "Soak, scrub and foot massage",         price: 900,                 mins: 50 },
  { id: "party",     cat: "Make-up",name: "Party make-up",        note: "Includes lashes",                      price: 2500,                mins: 60 },
  { id: "wedding",   cat: "Make-up",name: "Wedding make-up",      note: "For brides and grooms, trial included",price: 12000,               mins: 180 }
];

const CATEGORY_PHOTOS = {
  "Hair":    ["cut.jpg",          "A stylist finishing a short cut with brush and dryer"],
  "Colour":  ["wash.jpg",         "Blonde hair being rinsed at the basin"],
  "Beard":   ["look-shave.jpg",   "A straight razor shave in a barber chair"],
  "Skin":    ["spa.jpg",          "Massage oil poured into a therapist's palm"],
  "Nails":   ["look-nails.jpg",   "Black and tortoiseshell gel nails"],
  "Make-up": ["brushes.jpg",      "A pot of make-up brushes"]
};

/* The first look is shown large. */
const LOOKS = [
  { img: "look-lilac.jpg",      cat: "Colour",  title: "Lilac balayage",       by: "Sana",  time: "3 h 30 min" },
  { img: "look-crop.jpg",       cat: "Cuts",    title: "Textured crop",        by: "Arjun", time: "45 min" },
  { img: "look-curls.jpg",      cat: "Cuts",    title: "Shaped natural curls", by: "Mira",  time: "1 h 15 min" },
  { img: "look-fade.jpg",       cat: "Beard",   title: "Razor-lined fade",     by: "Arjun", time: "45 min" },
  { img: "look-copper-bob.jpg", cat: "Colour",  title: "Copper bob",           by: "Sana",  time: "2 h" },
  { img: "look-makeup.jpg",     cat: "Make-up", title: "Winged liner, pink lip", by: "Mira", time: "1 h" },
  { img: "look-beard.jpg",      cat: "Beard",   title: "Short boxed beard",    by: "Dev",   time: "25 min" },
  { img: "look-updo.jpg",       cat: "Cuts",    title: "Pinned curl updo",     by: "Mira",  time: "1 h" },
  { img: "look-nails.jpg",      cat: "Nails",   title: "Tortoiseshell gel",    by: "Sana",  time: "1 h 15 min" },
  { img: "look-shave.jpg",      cat: "Beard",   title: "Hot towel shave",      by: "Dev",   time: "35 min" },
  { img: "look-blowout.jpg",    cat: "Cuts",    title: "Round-brush blow-dry", by: "Arjun", time: "40 min" },
  { img: "look-facial.jpg",     cat: "Skin",    title: "Clay mask facial",       by: "Dev",   time: "1 h" },
  { img: "hero-waves.jpg",      cat: "Colour",  title: "Honey lowlights",      by: "Sana",  time: "2 h 45 min" }
];

const TEAM = [
  { img: "team-1.jpg", name: "Mira Kapoor",  role: "Founder, cutting and occasion hair", days: "Wed to Sun" },
  { img: "team-2.jpg", name: "Arjun Rao",    role: "Senior barber, fades and crops",     days: "Thu to Mon" },
  { img: "team-3.jpg", name: "Dev Malhotra", role: "Beard, shave and skin",              days: "Wed to Sun" },
  { img: "team-4.jpg", name: "Sana Iqbal",   role: "Colourist and nail artist",          days: "Fri to Mon" }
];

/* items: service ids, priced at medium length. price: what the package costs. */
const PACKAGES = [
  { name: "The Sunday reset", text: "An easy refresh before the week starts.",           items: ["cut", "massage"],              price: 1750 },
  { name: "Sharp and shaved", text: "Fade, beard and a proper razor finish.",            items: ["fade", "beard", "shave"],      price: 1300 },
  { name: "Big day",          text: "Hair, skin and nails for wedding guests.",          items: ["updo", "facial", "gel"],       price: 3900 }
];

const REVIEWS = [
  { text: "My husband and I book back-to-back chairs now. Same stylist, same price list, one trip.", name: "Ritika S.", service: "Cut and finish" },
  { text: "First barber who asked how I style it at home before picking up the clippers.",           name: "Karan M.",  service: "Skin fade" },
  { text: "The colour has grown out softly for four months and I still get asked about it.",         name: "Neha P.",   service: "Balayage" }
];

const FAQS = [
  ["Do you charge differently for men and women?", "No. Hair prices depend on length and the time a service takes, never on who is in the chair."],
  ["Can I walk in?", "Yes, if a chair is free. Weekends fill up, so booking ahead is safer from Friday to Sunday."],
  ["Do I need a patch test for colour?", "Yes, at least 48 hours before your first colour with us. It is free and takes five minutes."],
  ["What if I need to cancel?", "Call or message us at least four hours ahead and there is no charge."],
  ["Can I book for two people together?", "Yes. Mention it in the notes and we will seat you side by side where we can."]
];
