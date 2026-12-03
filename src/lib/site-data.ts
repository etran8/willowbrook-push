// Central content source for the site. In a real handoff to a client,
// this file (or a CMS backing it) is the single place non-developers'
// content changes would land.

export const practice = {
  name: "Willowbrook Family Dental",
  shortName: "Willowbrook Dental",
  tagline: "Gentle, modern dentistry for every generation of your family.",
  founded: 2009,
  phone: "(614) 555-0148",
  phoneHref: "tel:+16145550148",
  emergencyPhone: "(614) 555-0199",
  emergencyPhoneHref: "tel:+16145550199",
  email: "hello@willowbrookdental.com",
  address: {
    line1: "482 Maple Grove Lane",
    line2: "Suite 200",
    city: "Fairview Heights",
    state: "OH",
    zip: "44890",
  },
  get addressFull() {
    return `${this.address.line1}, ${this.address.line2}, ${this.address.city}, ${this.address.state} ${this.address.zip}`;
  },
  mapsEmbedSrc:
    "https://maps.google.com/maps?q=482+Maple+Grove+Lane+Fairview+Heights+OH+44890&t=&z=14&ie=UTF8&iwloc=&output=embed",
  mapsLinkHref:
    "https://www.google.com/maps/search/?api=1&query=482+Maple+Grove+Lane+Fairview+Heights+OH+44890",
  // Stock photo placeholder. To use your own: put a file at
  // public/images/practice/front-desk.jpg, then change this to "/images/practice/front-desk.jpg".
  heroImage:
    "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=1600&auto=format&fit=crop",
  social: {
    facebook: "https://facebook.com/willowbrookdental",
    instagram: "https://instagram.com/willowbrookdental",
  },
  domain: "https://www.willowbrookdental.com",
};

export const officeHours = [
  { day: "Monday", hours: "8:00 AM – 5:00 PM" },
  { day: "Tuesday", hours: "8:00 AM – 5:00 PM" },
  { day: "Wednesday", hours: "8:00 AM – 5:00 PM" },
  { day: "Thursday", hours: "8:00 AM – 6:00 PM" },
  { day: "Friday", hours: "8:00 AM – 2:00 PM" },
  { day: "Saturday", hours: "By appointment (emergencies only)" },
  { day: "Sunday", hours: "Closed" },
];

export type ServiceSlug =
  | "general-dentistry"
  | "cosmetic-dentistry"
  | "dental-implants"
  | "emergency-dentistry";

export interface Service {
  slug: ServiceSlug;
  name: string;
  shortName: string;
  summary: string;
  heroImage: string;
  icon: "tooth" | "sparkles" | "implant" | "emergency";
  startingPrice?: string;
  treatments: { name: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export const services: Service[] = [
  {
    slug: "general-dentistry",
    name: "General Dentistry",
    shortName: "General",
    summary:
      "Routine cleanings, exams, and preventive care to keep small problems from becoming big ones.",
    // Stock photo placeholder. To use your own: put a file at
    // public/images/services/general-dentistry.jpg, then change this to
    // "/images/services/general-dentistry.jpg".
    heroImage:
      "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=1600&auto=format&fit=crop",
    icon: "tooth",
    startingPrice: "$0 with most insurance",
    treatments: [
      {
        name: "Cleanings & Exams",
        description:
          "Twice-yearly cleanings and comprehensive exams that catch cavities, gum disease, and wear before they become painful or expensive.",
      },
      {
        name: "Digital X-Rays",
        description:
          "Low-radiation digital imaging gives Dr. Whitfield and team a clear view below the gumline, with up to 80% less radiation than older film X-rays.",
      },
      {
        name: "Fillings",
        description:
          "Tooth-colored composite fillings that blend seamlessly with your smile and bond directly to your tooth for a stronger repair than old-style metal fillings.",
      },
      {
        name: "Gum Disease Treatment",
        description:
          "From routine scaling and root planing to ongoing periodontal maintenance, we treat gum disease at every stage.",
      },
      {
        name: "Sealants & Fluoride",
        description:
          "Protective sealants and fluoride treatments for kids and cavity-prone adults, reducing decay risk in hard-to-clean molars.",
      },
      {
        name: "Night Guards & TMJ Care",
        description:
          "Custom-fit night guards to protect against grinding (bruxism) and conservative treatment for jaw pain and TMJ discomfort.",
      },
    ],
    faqs: [
      {
        question: "How often should I get a cleaning?",
        answer:
          "Most patients do best with a cleaning and exam every six months. If you have gum disease or a higher cavity risk, we may recommend visits every three to four months.",
      },
      {
        question: "Do you see children?",
        answer:
          "Yes — we welcome patients starting around their first tooth or first birthday, and see families together whenever it's convenient for your schedule.",
      },
      {
        question: "Are digital X-rays safe?",
        answer:
          "Digital X-rays use a very small amount of radiation — less than you'd get from a few hours of everyday background exposure — and we always shield and time them appropriately for children and pregnant patients.",
      },
    ],
  },
  {
    slug: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortName: "Cosmetic",
    summary:
      "Whitening, veneers, and smile makeovers designed around how you actually want to look and feel.",
    // Stock photo placeholder. To use your own: put a file at
    // public/images/services/cosmetic-dentistry.jpg, then change this to
    // "/images/services/cosmetic-dentistry.jpg".
    heroImage:
      "https://images.unsplash.com/photo-1677026010083-78ec7f1b84ed?q=80&w=1600&auto=format&fit=crop",
    icon: "sparkles",
    startingPrice: "Financing available",
    treatments: [
      {
        name: "Professional Whitening",
        description:
          "In-office whitening lifts stains up to eight shades in about an hour, and we offer take-home trays for gradual, low-sensitivity brightening.",
      },
      {
        name: "Porcelain Veneers",
        description:
          "Thin, custom-shaped porcelain shells that correct chips, gaps, and discoloration for a natural, durable result that can last 10-15 years.",
      },
      {
        name: "Cosmetic Bonding",
        description:
          "A same-visit, budget-friendly way to repair small chips or gaps using tooth-colored resin sculpted and polished to match your smile.",
      },
      {
        name: "Invisalign® Clear Aligners",
        description:
          "Straighten teeth discreetly with a series of custom clear aligners — most adult cases finish in 9-15 months.",
      },
      {
        name: "Full Smile Makeovers",
        description:
          "A combined treatment plan — whitening, veneers, and orthodontics as needed — mapped out in a single consultation so you know the full picture up front.",
      },
    ],
    faqs: [
      {
        question: "How long does professional whitening last?",
        answer:
          "In-office whitening typically lasts 1-3 years depending on diet and habits like coffee or red wine. Touch-up trays can extend results even longer.",
      },
      {
        question: "Are veneers permanent?",
        answer:
          "Veneers require a small amount of enamel to be removed, so the process isn't reversible, but the veneers themselves typically last 10-15 years and can be replaced.",
      },
      {
        question: "Is Invisalign as effective as metal braces?",
        answer:
          "For most mild-to-moderate cases, yes. Dr. Nandakumar will let you know during a consultation if your case is a good fit or if traditional braces would work better.",
      },
    ],
  },
  {
    slug: "dental-implants",
    name: "Dental Implants",
    shortName: "Implants",
    summary:
      "A permanent, natural-feeling replacement for missing teeth — from a single tooth to a full arch.",
    // Stock photo placeholder. To use your own: put a file at
    // public/images/services/dental-implants.jpg, then change this to
    // "/images/services/dental-implants.jpg".
    heroImage:
      "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?q=80&w=1600&auto=format&fit=crop",
    icon: "implant",
    startingPrice: "Free implant consultation",
    treatments: [
      {
        name: "Single-Tooth Implants",
        description:
          "A titanium post replaces the root of a missing tooth, topped with a custom crown that matches your surrounding teeth.",
      },
      {
        name: "Implant-Supported Bridges",
        description:
          "Replace several missing teeth in a row without touching the healthy teeth next to them, using two or more implants as anchors.",
      },
      {
        name: "All-on-4® Full Arch Restoration",
        description:
          "A full set of replacement teeth secured by as few as four implants — a fixed, permanent alternative to removable dentures.",
      },
      {
        name: "Bone Grafting",
        description:
          "When bone loss makes implants difficult, grafting rebuilds a stable foundation so implants can be placed successfully.",
      },
      {
        name: "Implant-Retained Dentures",
        description:
          "Snap-in dentures anchored to implants for dramatically more stability and chewing power than traditional dentures.",
      },
    ],
    faqs: [
      {
        question: "Am I a candidate for implants?",
        answer:
          "Most healthy adults with adequate jawbone density are candidates. We'll confirm with a 3D scan and review your medical history at a free consultation.",
      },
      {
        question: "How long does the implant process take?",
        answer:
          "From placement to final crown is typically 3-6 months, since the implant needs time to fuse with your jawbone. We'll walk you through your specific timeline before starting.",
      },
      {
        question: "Does insurance cover implants?",
        answer:
          "Coverage varies widely by plan — some cover a portion of the crown or the extraction, but not the implant post itself. Our team will help you understand your specific benefits before treatment.",
      },
    ],
  },
  {
    slug: "emergency-dentistry",
    name: "Emergency Dentistry",
    shortName: "Emergency",
    summary:
      "Same-day emergency appointments for toothaches, breaks, and injuries — call and we'll get you in.",
    // Stock photo placeholder. To use your own: put a file at
    // public/images/services/emergency-dentistry.jpg, then change this to
    // "/images/services/emergency-dentistry.jpg".
    heroImage:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1600&auto=format&fit=crop",
    icon: "emergency",
    startingPrice: "Same-day appointments",
    treatments: [
      {
        name: "Severe Toothaches",
        description:
          "We diagnose and treat the source of dental pain quickly, whether it's decay, infection, or a cracked tooth.",
      },
      {
        name: "Chipped or Broken Teeth",
        description:
          "Same-day bonding, crowns, or splinting to repair a broken tooth and protect the nerve underneath.",
      },
      {
        name: "Knocked-Out Teeth",
        description:
          "Time matters — if you can see us within 30-60 minutes, there's a good chance we can re-implant a knocked-out adult tooth.",
      },
      {
        name: "Lost Fillings or Crowns",
        description:
          "We'll temporarily or permanently re-seat a lost filling or crown to protect the tooth from further damage.",
      },
      {
        name: "Abscess & Infection Care",
        description:
          "Dental infections can become serious quickly. We prioritize same-day evaluation and, when needed, root canal or referral care.",
      },
    ],
    faqs: [
      {
        question: "What counts as a dental emergency?",
        answer:
          "Severe pain, uncontrolled bleeding, a knocked-out or badly broken tooth, or facial swelling all count as emergencies — call us right away rather than waiting for a routine appointment.",
      },
      {
        question: "What do I do with a knocked-out tooth?",
        answer:
          "Pick it up by the crown (not the root), rinse it gently without scrubbing, and try to place it back in the socket or store it in milk. Call us immediately — every minute matters.",
      },
      {
        question: "Do you take emergencies if I'm not an existing patient?",
        answer:
          "Yes. Call our emergency line and our team will get you in as quickly as possible, existing patient or not.",
      },
    ],
  },
];

export interface Doctor {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  photo: string;
  bio: string;
  education: string[];
  memberships: string[];
  funFact: string;
}

export const doctors: Doctor[] = [
  {
    slug: "amara-whitfield",
    name: "Dr. Amara Whitfield",
    credentials: "DDS",
    role: "Founder & Lead Dentist",
    // Stock photo placeholder. To use a real headshot: put a file at
    // public/images/doctors/whitfield.jpg, then change this to
    // "/images/doctors/whitfield.jpg".
    photo:
      "https://images.unsplash.com/photo-1659353888906-adb3e0041693?q=80&w=1200&auto=format&fit=crop",
    bio: "Dr. Whitfield founded Willowbrook Family Dental in 2009 with a simple goal: make the dentist a place families don't dread. She focuses on preventive care and restorative dentistry, and still personally calls patients the evening after a bigger procedure to check in.",
    education: [
      "DDS, Ohio State University College of Dentistry",
      "BS in Biology, Miami University",
    ],
    memberships: [
      "American Dental Association",
      "Ohio Dental Association",
      "Academy of General Dentistry",
    ],
    funFact: "Runs a half marathon every fall and has never missed a patient's follow-up call.",
  },
  {
    slug: "marcus-chen",
    name: "Dr. Marcus Chen",
    credentials: "DDS",
    role: "General & Restorative Dentistry",
    // Stock photo placeholder. To use a real headshot: put a file at
    // public/images/doctors/chen.jpg, then change this to "/images/doctors/chen.jpg".
    photo:
      "https://images.unsplash.com/photo-1678940805950-73f2127f9d4e?q=80&w=1200&auto=format&fit=crop",
    bio: "Dr. Chen joined Willowbrook in 2015 after practicing in Columbus for six years. He has a particular interest in same-day crowns and gentle care for anxious patients, and is fluent in Mandarin.",
    education: [
      "DDS, Case Western Reserve University School of Dental Medicine",
      "BS in Chemistry, The Ohio State University",
    ],
    memberships: ["American Dental Association", "Academy of General Dentistry"],
    funFact: "Builds furniture in his garage workshop on weekends.",
  },
  {
    slug: "priya-nandakumar",
    name: "Dr. Priya Nandakumar",
    credentials: "DMD",
    role: "Cosmetic & Implant Dentistry",
    // Stock photo placeholder. To use a real headshot: put a file at
    // public/images/doctors/nandakumar.jpg, then change this to
    // "/images/doctors/nandakumar.jpg".
    photo:
      "https://images.unsplash.com/photo-1623854767648-e7bb8009f0db?q=80&w=1200&auto=format&fit=crop",
    bio: "Dr. Nandakumar leads our cosmetic and implant practice, with advanced training in full-arch restoration and smile design. She believes a treatment plan should always start with what the patient actually wants their smile to look and feel like.",
    education: [
      "DMD, University of Pennsylvania School of Dental Medicine",
      "Certificate in Implant Dentistry, Case Western Reserve University",
    ],
    memberships: [
      "American Academy of Cosmetic Dentistry",
      "American Academy of Implant Dentistry",
    ],
    funFact: "Sketches smile-design mockups by hand before any digital planning.",
  },
];

export interface Testimonial {
  name: string;
  location: string;
  rating: 1 | 2 | 3 | 4 | 5;
  quote: string;
  service?: ServiceSlug;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Rebecca A.",
    location: "Fairview Heights, OH",
    rating: 5,
    quote:
      "I used to dread the dentist and now I actually don't mind going. Dr. Whitfield explains everything before she does it, and the front desk always fights for the best insurance rate on my behalf.",
    service: "general-dentistry",
    date: "2026-06-02",
  },
  {
    name: "James T.",
    location: "Millbrook, OH",
    rating: 5,
    quote:
      "Chipped a tooth on a Saturday morning and they got me in within two hours. Painless, professional, and they even followed up the next day to see how I was doing.",
    service: "emergency-dentistry",
    date: "2026-04-18",
  },
  {
    name: "Priscilla O.",
    location: "Fairview Heights, OH",
    rating: 5,
    quote:
      "Got veneers with Dr. Nandakumar after years of being self-conscious about a chipped front tooth. The consultation alone was worth it — she showed me a mockup before we started anything.",
    service: "cosmetic-dentistry",
    date: "2026-02-11",
  },
  {
    name: "David & Karen M.",
    location: "Cedarville, OH",
    rating: 5,
    quote:
      "Both of our kids see Dr. Chen and he's fantastic with them — patient, funny, never rushes. Our five-year-old asks when she gets to go back.",
    service: "general-dentistry",
    date: "2025-11-30",
  },
  {
    name: "Frank L.",
    location: "Fairview Heights, OH",
    rating: 5,
    quote:
      "Needed a full-arch implant after years of a bad partial denture. It changed how I eat, and how I smile in photos. Worth every consultation question I asked along the way.",
    service: "dental-implants",
    date: "2025-09-22",
  },
  {
    name: "Monica S.",
    location: "Willow Springs, OH",
    rating: 4,
    quote:
      "Really friendly staff and always on time for my appointments, which is rare for a dentist's office. Only reason it's not five stars is the parking lot is small during peak hours.",
    service: "general-dentistry",
    date: "2025-08-09",
  },
];

export const insuranceProviders = [
  "Delta Dental",
  "Cigna",
  "MetLife",
  "Aetna",
  "Guardian",
  "United Concordia",
  "Humana",
  "Blue Cross Blue Shield",
  "Principal",
  "Ameritas",
];

export const financingOptions = [
  {
    name: "CareCredit",
    description:
      "A healthcare credit card offering promotional no-interest financing on treatment over $200, with monthly payment plans up to 60 months.",
  },
  {
    name: "Willowbrook Membership Plan",
    description:
      "For patients without insurance: one flat annual fee covers two cleanings, exams, and X-rays, plus 15% off all other treatment — no waiting periods or annual maximums.",
  },
  {
    name: "Flexible In-House Payment Plans",
    description:
      "For larger treatment plans like implants or full-arch restoration, our front desk can set up a custom payment schedule with no interest.",
  },
];

export interface FAQ {
  question: string;
  answer: string;
  category: "Appointments" | "Insurance & Payment" | "Treatment" | "First Visit" | "Emergencies";
}

export const faqs: FAQ[] = [
  {
    question: "What should I bring to my first appointment?",
    answer:
      "Please bring a photo ID, your insurance card (if applicable), and a list of any medications you're currently taking. New patient forms can also be filled out online ahead of time to save time in the waiting room.",
    category: "First Visit",
  },
  {
    question: "How far in advance should I book?",
    answer:
      "For routine cleanings we recommend booking 2-4 weeks ahead, especially for after-school or early-morning slots. Emergency appointments are handled same-day — just call our emergency line.",
    category: "Appointments",
  },
  {
    question: "Do you accept my insurance?",
    answer:
      "We're in-network with most major PPO plans including Delta Dental, Cigna, MetLife, Aetna, Guardian, and Blue Cross Blue Shield. Visit our Insurance page for the full list, or call us and we'll verify your specific plan before your visit.",
    category: "Insurance & Payment",
  },
  {
    question: "What if I don't have dental insurance?",
    answer:
      "Our in-house Membership Plan covers two cleanings and exams a year plus a discount on other treatment for one flat annual fee — no waiting periods. We also offer CareCredit financing for larger treatment plans.",
    category: "Insurance & Payment",
  },
  {
    question: "Is teeth whitening safe?",
    answer:
      "Yes, professional whitening performed or supervised by our team is safe for most patients. We'll check for sensitivity, existing restorations, and gum health first to make sure it's a good fit for you.",
    category: "Treatment",
  },
  {
    question: "Do you treat dental anxiety?",
    answer:
      "We see it constantly and take it seriously — from headphones and weighted blankets to simply explaining every step before we do it. Let us know when you book and we'll tailor your visit.",
    category: "First Visit",
  },
  {
    question: "At what age should my child first see a dentist?",
    answer:
      "The American Dental Association recommends a first visit by age one, or within six months of the first tooth coming in. Early visits are quick, low-pressure, and help kids get comfortable with the office.",
    category: "First Visit",
  },
  {
    question: "What should I do if I have a toothache right now?",
    answer:
      "Call our emergency line at (614) 555-0199. While you wait for your appointment, rinse with warm salt water and take an over-the-counter pain reliever as directed — avoid placing aspirin directly on the gum.",
    category: "Emergencies",
  },
  {
    question: "How do I cancel or reschedule an appointment?",
    answer:
      "Call or email us at least 24 hours ahead and we're happy to find a new time with no fee. Cancellations with less than 24 hours' notice may incur a short-notice fee.",
    category: "Appointments",
  },
  {
    question: "Do you offer Invisalign for adults?",
    answer:
      "Yes — Invisalign works well for many adult cases. Dr. Nandakumar offers a free consultation to confirm it's a good fit before you commit to treatment.",
    category: "Treatment",
  },
];

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorSlug: string;
  category: string;
  readTime: string;
  coverImage: string;
  content: string[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "five-tips-healthier-smile-this-year",
    title: "5 Simple Habits for a Healthier Smile This Year",
    excerpt:
      "Small daily changes add up. Here are five habits our hygienists actually recommend to patients — none of them require fancy gadgets.",
    date: "2026-08-12",
    author: "Dr. Amara Whitfield",
    authorSlug: "amara-whitfield",
    category: "Prevention",
    readTime: "4 min read",
    // Stock photo placeholder. To use your own: put a file at
    // public/images/blog/five-tips-healthier-smile.jpg, then change this to
    // "/images/blog/five-tips-healthier-smile.jpg".
    coverImage:
      "https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?q=80&w=1600&auto=format&fit=crop",
    content: [
      "Most of what protects your teeth over a lifetime isn't a special product — it's a handful of boring, repeatable habits. Here are the five we bring up most often in the chair.",
      "**1. Brush at the right time, not just the right amount.** Brushing right after acidic foods or drinks (citrus, coffee, soda) can actually wear down softened enamel. Wait about 30 minutes, or rinse with water first.",
      "**2. Floss before you brush, not after.** Flossing first loosens debris between teeth so your fluoride toothpaste can actually reach those surfaces during brushing, instead of just cleaning what's already exposed.",
      "**3. Replace your toothbrush on a schedule, not by feel.** Every 3 months, or sooner if bristles are visibly splayed. A worn brush cleans significantly less effectively even if it looks 'fine.'",
      "**4. Chew sugar-free gum after meals when you can't brush.** It increases saliva flow, which naturally neutralizes acid and helps wash away food particles — a genuinely useful stopgap, not just marketing.",
      "**5. Don't skip the six-month visit even when nothing hurts.** Most of what we catch early — small cavities, early gum disease, a cracked filling — doesn't hurt yet. That's exactly why the visit matters.",
      "None of these require new equipment or a big lifestyle change. If you can only pick one to start, make it the last one — everything else is easier to stay consistent with when we're catching small issues before they turn into bigger ones.",
    ],
  },
  {
    slug: "what-to-expect-first-visit",
    title: "What to Expect During Your First Visit to Willowbrook",
    excerpt:
      "New patient? Here's exactly what happens from the moment you walk in, so there are no surprises.",
    date: "2026-07-03",
    author: "Dr. Marcus Chen",
    authorSlug: "marcus-chen",
    category: "First Visit",
    readTime: "3 min read",
    // Stock photo placeholder. To use your own: put a file at
    // public/images/blog/what-to-expect-first-visit.jpg, then change this to
    // "/images/blog/what-to-expect-first-visit.jpg".
    coverImage:
      "https://images.unsplash.com/photo-1667133295315-820bb6481730?q=80&w=1600&auto=format&fit=crop",
    content: [
      "A first dental visit is often more anxiety-inducing in anticipation than in reality. Here's the actual sequence of events, start to finish.",
      "**Check-in (5-10 minutes).** If you filled out new patient forms online ahead of time, this is quick — just an ID and insurance card check. If not, we'll get you set up in the waiting room.",
      "**Digital X-rays (5-10 minutes).** A full set of low-radiation digital X-rays gives us a baseline view of your teeth and jaw that we can't get from a visual exam alone.",
      "**Exam and cleaning (30-45 minutes).** One of our hygienists will do a thorough cleaning, checking gum health and noting anything worth a closer look. The dentist then does a full exam and reviews the X-rays with you directly — on the screen, not just verbally.",
      "**Conversation, not a lecture.** If we spot anything — a small cavity, early gum recession, a worn filling — we'll explain what it is, what the options are (including doing nothing yet, when that's reasonable), and what it would cost before you leave.",
      "**Scheduling next steps.** Whether that's a six-month follow-up or a treatment appointment, we book it before you leave so you're not chasing down a callback later.",
      "Most first visits run about an hour start to finish. If you have dental anxiety, mention it when you book — we're happy to adjust pacing, explain more as we go, or start with a shorter, lower-pressure visit.",
    ],
  },
  {
    slug: "dental-implants-vs-bridges",
    title: "Dental Implants vs. Bridges: Which Is Right for You?",
    excerpt:
      "Both replace a missing tooth. They work very differently, and the right choice depends on more than just cost.",
    date: "2026-05-20",
    author: "Dr. Priya Nandakumar",
    authorSlug: "priya-nandakumar",
    category: "Restorative",
    readTime: "5 min read",
    // Stock photo placeholder. To use your own: put a file at
    // public/images/blog/dental-implants-vs-bridges.jpg, then change this to
    // "/images/blog/dental-implants-vs-bridges.jpg".
    coverImage:
      "https://images.unsplash.com/photo-1593022356769-11f762e25ed9?q=80&w=1600&auto=format&fit=crop",
    content: [
      "When a tooth is missing or needs extraction, the two most common replacement options are a dental implant or a fixed bridge. Patients often ask which is 'better' — the honest answer is that it depends on your specific situation.",
      "**How they work.** A bridge uses the two teeth next to the gap as anchors, with a false tooth suspended between them. An implant instead places a titanium post directly into the jawbone, acting as an artificial root, topped with its own independent crown.",
      "**Impact on neighboring teeth.** This is the biggest practical difference. A bridge requires filing down the two adjacent teeth to hold the crowns that anchor it — even if those teeth were perfectly healthy. An implant doesn't touch neighboring teeth at all.",
      "**Bone health.** Because an implant replaces the root, not just the visible tooth, it continues to stimulate the jawbone the way a natural tooth would, helping prevent the bone loss that often follows tooth loss. A bridge doesn't provide this benefit.",
      "**Longevity.** A well-placed implant can last decades, often a lifetime, with normal care. Bridges typically last 10-15 years before needing replacement, in part because the anchor teeth are under extra stress.",
      "**Timeline and cost.** Bridges are usually faster (a few weeks, two visits) and have a lower upfront cost. Implants take longer — often 3-6 months, since the post needs to fuse with the bone — and typically cost more upfront, though they can be more cost-effective over a lifetime since they don't need replacement as often.",
      "**Candidacy.** Implants require adequate jawbone density and generally good gum health; bone grafting can address this in many cases but adds time and cost. Bridges have fewer prerequisites and can be a better option when neighboring teeth already need crowns anyway.",
      "There's no universally right answer — it comes down to your bone health, budget, timeline, and the condition of the teeth next to the gap. We walk through all of this, with your actual X-rays in front of you, during an implant consultation.",
    ],
  },
  {
    slug: "handling-dental-emergency-before-you-reach-us",
    title: "How to Handle a Dental Emergency Before You Reach Us",
    excerpt:
      "What actually helps — and what makes things worse — in the minutes before you can get to the office.",
    date: "2026-03-14",
    author: "Dr. Amara Whitfield",
    authorSlug: "amara-whitfield",
    category: "Emergencies",
    readTime: "4 min read",
    // Stock photo placeholder. To use your own: put a file at
    // public/images/blog/handling-dental-emergency.jpg, then change this to
    // "/images/blog/handling-dental-emergency.jpg".
    coverImage:
      "https://images.unsplash.com/photo-1602932213623-cc17e9541bb4?q=80&w=1600&auto=format&fit=crop",
    content: [
      "Dental emergencies always seem to happen outside office hours. Here's what actually helps in the first few minutes, broken down by situation — and always, call our emergency line at (614) 555-0199 as soon as you can.",
      "**Knocked-out tooth.** Pick it up by the crown, never the root. If it's dirty, rinse it gently in water for no more than 10 seconds — don't scrub it or use soap. Try to place it back in the socket facing the right way; if that's not possible, store it in milk (not water) or between your cheek and gum. You have roughly 30-60 minutes for the best chance of successful re-implantation.",
      "**Chipped or broken tooth.** Save any pieces if you can find them. Rinse your mouth with warm water and apply a cold compress to reduce swelling. Cover any sharp edges with dental wax or sugar-free gum if it's irritating your cheek or tongue.",
      "**Severe toothache.** Rinse with warm salt water and gently floss around the area in case food is trapped and causing pressure. Take an over-the-counter pain reliever as directed on the label — never place aspirin directly against the gum, which can burn the tissue.",
      "**Lost filling or crown.** If you still have the crown, a small dab of temporary dental cement (available at most pharmacies) or even sugar-free gum can hold it in place short-term. Avoid chewing on that side until you're seen.",
      "**Swelling or facial swelling with fever.** This can indicate a spreading infection and should be treated as urgent — call us immediately, and if swelling is severe or affecting your breathing or swallowing, go to an emergency room.",
      "The single most useful thing you can do in any dental emergency is call early. Even if we can't see you that exact minute, we can tell you what to do in the meantime and get you the first available slot.",
    ],
  },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  },
  { label: "Our Doctors", href: "/doctors" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Insurance", href: "/insurance" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
