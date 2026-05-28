import { Service, Review, ServicePackage, TimelineStep, WhyChooseUsPoint, GalleryItem } from './types';

export const STUDIO_INFO = {
  name: "Glamorous Makeup Studio & Salon",
  tagline: "Bridal looks that make you feel like the main character",
  subtagline: "Soft, flawless, and gorgeous long-lasting makeup designed with extreme patience and care.",
  phone: "+91 9833445566", // placeholder editable Indian mobile number
  whatsapp: "919833445566",
  email: "glamorousstudiothane@gmail.com",
  instagramUrl: "https://instagram.com/glamorous_makeup_studio_thane",
  address: "near Hindustan Hotel, Ambica Nagar, Wagle Industrial Estate, Thane West, Thane, Maharashtra 400604, India",
  gmapsLink: "https://maps.google.com/?q=Glamorous+Makeup+Studio,+near+Hindustan+Hotel,+Ambica+Nagar,+Wagle+Industrial+Estate,+Thane+West,+Thane,+Maharashtra+400604",
  timings: {
    weekdays: "Tuesday–Sunday: 10:00 AM – 10:00 PM",
    weekend: "Monday: Closed"
  },
  highlights: [
    "★ 5.0 Rating · 190+ Google Reviews",
    "Women-owned & LGBTQ+ Friendly Space",
    "Experienced & Patient team led by Madhavi Ma'am"
  ]
};

export const SERVICES: Service[] = [
  {
    id: "bridal-makeup",
    name: "Bridal Makeover (Wedding, Reception & Sangeet)",
    description: "The complete royal makeover. Subtle contouring, flawless hydration, and custom-styled HD/Airbrush base that feels like a second skin. Your fairytale look, secured! Shaadi, sangeet, reception – we've got you covered.",
    iconName: "Sparkles",
    popular: true
  },
  {
    id: "party-makeup",
    name: "Party & Festive Makeup",
    description: "Be the star of any event! Lightweight, comfortable, and camera-ready glam custom-tailored to complement your outfit. High-definition base that looks stunning in photos and dances.",
    iconName: "Sparkle"
  },
  {
    id: "groom-family",
    name: "Groom & Family Glamour",
    description: "Minimalist, photogenic touch-up base, color correction, clean hairstyling, and basic neat grooming for the groom & family-members, ensuring everyone looks unified and elegant under wedding searchlights.",
    iconName: "User"
  },
  {
    id: "pre-bridal",
    name: "Pre-Bridal Skincare Packages",
    description: "A series of nourishing glow facials, clarifying skin therapies, exfoliation, hydration, and soothing face spa boosters to build the absolute perfect prep-foundation for your wedding makeup.",
    iconName: "Smile"
  },
  {
    id: "eyebrow-lash",
    name: "Eye, Lash & Eyebrow Lamination",
    description: "Expert shaping, customized lash lift extensions, and our signature Brow Lamination for structured, fuller, beautifully managed brows that frame your gorgeous face with sophistication.",
    iconName: "Eye"
  },
  {
    id: "hairstyling-draping",
    name: "Luxury hair styling & Saree/Dupatta Draping",
    description: "From romantic cascading waves and neat traditional jasmine-braids to elegant bridal buns. Perfectly draped sarees and pinned heavy dupattas that stay bulletproof through the night.",
    iconName: "Scissors"
  },
  {
    id: "basic-beauty",
    name: "Regular Salon & Basic Grooming",
    description: "Relaxing quick facials, fruit-infused cleanups, premium threading, wax prep, and basic hair rituals. Everything you need to keep feeling fresh, hygienic, and pampered daily.",
    iconName: "Heart"
  }
];

export const TIMELINE: TimelineStep[] = [
  {
    stepNumber: 1,
    title: "Consultation & Moodboard Design",
    description: "Sit back and enjoy a refreshing tea! We study your look, understand your jewelry, skin-type, wedding outfit, and co-create an customized elegance blueprint.",
    iconName: "MessageCircle"
  },
  {
    stepNumber: 2,
    title: "Skin & Hair Hydration Prep Plan",
    description: "No dry patches over here! We use rich serums, cooling mist-boosters, and professional primers so the makeup adheres naturally and remains seamless for hours.",
    iconName: "Droplet"
  },
  {
    stepNumber: 3,
    title: "Glam Execution by Madhavi Ma’am",
    description: "Precision, love, and fine brushes. Madhavi Ma'am and our expert stylists meticulously color-correct and contour with premium authentic personal care brands.",
    iconName: "Brush"
  },
  {
    stepNumber: 4,
    title: "Draping & Intricate Pinning",
    description: "Safe, comfortable drape styling of your heavy lehenga or saree, matching the weight. Professional security loops so your heavy dupatta stays robust yet gentle.",
    iconName: "CheckCircle2"
  },
  {
    stepNumber: 5,
    title: "The Farewell Glow-Kit",
    description: "A quick touch-up kit with custom lipstick swab, mini puff, blotting tissues, and Madhavi Ma'am's heartfelt blessing before you walk down the aisle like royalty!",
    iconName: "Gift"
  }
];

export const PACKAGES: ServicePackage[] = [
  {
    id: "pkg-royal-bridal",
    name: "The Royal Bridal Bundle",
    description: "The complete luxury experience of a lifetime for the modern Indian bride.",
    features: [
      "Signature Bridal Makeup (HD or Airbrush Selection)",
      "Vogue Hairstyle with original hair extensions / floral setting",
      "Saree / Lehenga draping & tight security pinning",
      "Premium jewelry placement & assistance",
      "Complimentary Mini Touchup Kit",
      "One pre-sessions look consultation"
    ],
    duration: "Approx. 3 Hours",
    badge: "Most Popular"
  },
  {
    id: "pkg-sangeet-engagement",
    name: "Engagement, Roka or Sangeet Package",
    description: "Dewy, sparkling looks created to look brilliant under festive colored lights.",
    features: [
      "Flawless HD Makeup with soft, high-shine cheekbone glaze",
      "Soft beachy curls, cascading waves or stylized low braids",
      "Dupatta / Saree draping with fine pinning",
      "Premium faux lash extensions preloaded",
      "Skin prep with radiant rose-water serums"
    ],
    duration: "Approx. 2 Hours",
    badge: "Festive Favorite"
  },
  {
    id: "pkg-party-glow",
    name: "Party Glam & Wedding Guest Glow",
    description: "Designed for bridesmaids, mothers, and friends looking for pristine high-end makeovers.",
    features: [
      "Clean HD Makeup matching outfit tones",
      "Classic blow-dry, soft wave or straight stylish hair look",
      "Standard saree draping / dupatta fixing",
      "Long-lasting locking serum mist spray"
    ],
    duration: "Approx. 1.2 Hours"
  },
  {
    id: "pkg-custom-pre",
    name: "Custom Princess Curated Pack",
    description: "Combine premium pre-bridal skin therapy cleanups with your wedding beauty events.",
    features: [
      "Customized glow facials 3 days prior",
      "Eyebrow lamination & structured arch shaping",
      "Exclusive customizable combo rate",
      "WhatsApp or Call Madhavi Ma'am to craft your package!"
    ],
    badge: "Best Value"
  }
];

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Priya Patil",
    rating: 5,
    text: "Booked wedding guest makeup and draping. The team worked super fast even on a busy weekend and completely nailed everyone's look. Friendly and caring behavior, their patience was incredible!",
    serviceUsed: "Wedding Guest Makeup",
    date: "May 2026"
  },
  {
    id: "rev-2",
    name: "Riya Sharma",
    rating: 5,
    text: "Loved my eyebrow lamination, my brows looked so defined, thick and beautiful! I felt comfortable throughout and the hygiene standards are top-notch. Madhavi Ma'am takes so much care.",
    serviceUsed: "Eyebrow Lamination & Lash Lift",
    date: "April 2026"
  },
  {
    id: "rev-3",
    name: "Sneha Nair",
    rating: 5,
    text: "For my bridal services they were so unbelievably patient. The makeup was so clean, flawless, and long-lasting! I walked down the aisle with absolute confidence. Best choice in Thane West!",
    serviceUsed: "Royal Bridal HD Makeup",
    date: "May 2026"
  },
  {
    id: "rev-4",
    name: "Anjali Gupta",
    rating: 5,
    text: "Madhavi Ma'am understands customer needs beautifully and does not impose. The environment is extremely secure, friendly, and LGBTQ+ friendly. High quality professional brands only!",
    serviceUsed: "Contemporary Sree/Dupatta Draping & Party Glam",
    date: "March 2026"
  },
  {
    id: "rev-5",
    name: "Meera Deshmukh",
    rating: 5,
    text: "We booked makeup for my brother's reception. The team came on time near Hindustan Hotel and had us all ready within 2 hours. Makeup was elegant, natural, not white-cast at all. So polite!",
    serviceUsed: "Family Makeover Group",
    date: "May 2026"
  },
  {
    id: "rev-6",
    name: "Tanvi Sawant",
    rating: 5,
    text: "The salon is extremely comforting, safe, and beautiful. My pre-bridal facial left my skin incredibly soft, and the wedding look was immaculate. Madhavi Ma'am is literally an artist!",
    serviceUsed: "Pre-Bridal Package + Bridal Makeup",
    date: "February 2026"
  }
];

export const WHY_CHOOSE_US: WhyChooseUsPoint[] = [
  {
    id: "why-1",
    title: "Personalized looks for every face",
    description: "No white-cast or copy-paste templates. We celebrate your bone structure and match your shade perfectly.",
    iconName: "Heart"
  },
  {
    id: "why-2",
    title: "Polite, friendly & understanding team",
    description: "Madhavi Ma'am and the staff make you feel like family, listening and adapting to your direct comfort.",
    iconName: "Smile"
  },
  {
    id: "why-3",
    title: "Women-owned, safe & LGBTQ+ friendly",
    description: "A comfortable sanctuary in Thane West for all queens, families, and individuals to relax and grow.",
    iconName: "Shield"
  },
  {
    id: "why-4",
    title: "Ultra-Premium Authentic Cosmetics",
    description: "Only clinical level skincare and top luxury makeup lines (MAC, Huda Beauty, Smashbox, Charlotte Tilbury).",
    iconName: "Sparkles"
  },
  {
    id: "why-5",
    title: "Punctual, organized & professional",
    description: "We work efficiently with timelines. No waiting, no rushing, so you can focus entirely on enjoying your big day.",
    iconName: "Clock"
  },
  {
    id: "why-6",
    title: "Centrally located in Thane West",
    description: "Near Hindustan Hotel, Ambica Nagar, Wagle Industrial Estate. Super convenient parking & comfortable space.",
    iconName: "MapPin"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Elegant HD Bridal Look",
    category: "bridal",
    placeholderText: "UPLOAD BRIDAL MAKEUP RECEPTION PHOTO HERE"
  },
  {
    id: "gal-2",
    title: "Sparkling Sangeet makeover",
    category: "party",
    placeholderText: "UPLOAD PARTY MAKEUP PHOTO HERE"
  },
  {
    id: "gal-3",
    title: "Perfect Eyebrow Lamination & Lash Lift",
    category: "lashes-brows",
    placeholderText: "UPLOAD BROW LAMINATION RESULT PHOTO"
  },
  {
    id: "gal-4",
    title: "Intricate Bridal Braiding & Bun with Flowers",
    category: "hair",
    placeholderText: "UPLOAD HAIR STYLING & DRAPING PHOTO"
  },
  {
    id: "gal-5",
    title: "Royal North-Indian Bridal Setup",
    category: "bridal",
    placeholderText: "UPLOAD BRIDAL MAKEOVER WEDDING PHOTO HERE"
  },
  {
    id: "gal-6",
    title: "Groom's Mother Elegant Saree Draping & Glow",
    category: "party",
    placeholderText: "UPLOAD FAMILY MAKEUP PARTY LOOK PHOTO"
  }
];
