export type Project = {
  slug: string;
  name: string;
  /** who we built it for */
  client: string;
  industry: string;
  location: string;
  year: string;
  /** "website" projects have screenshots in /assets/portfolio/<slug>/ and a public link */
  kind: "website" | "app";
  url?: string;
  /** one or two lines, used on the portfolio grid */
  summary: string;
  tags: string[];
  services: string[];
  stack: string[];
  overview: string;
  challenge: string;
  solution: string;
  features: { title: string; body: string }[];
  /** captions for 1.jpg to 5.jpg; 1 is the hero shot */
  gallery?: string[];
  /**
   * For a login-only app: the host of its public sign-in page. full.jpg, mobile.jpg and 1.jpg
   * are real screenshots of that page, and the card shows them instead of the sample screen.
   */
  shots?: string;

  /* case study page; each falls back to the fields above when missing */
  /** outcome headline for the page's h1 (falls back to the name) */
  headline?: string;
  /** e.g. "Phase 1 handed over" (falls back to "Live" or the year) */
  status?: string;
  /** one line about the client's company (falls back to industry and location) */
  about?: string;
  /** the client's own site, when it isn't `url` */
  website?: string;
  /** three ticks under "The solution" (falls back to the first three feature titles) */
  points?: string[];
  /** what the build connects to (falls back to "Built with": the stack) */
  integrations?: string[];
  /** short status notes (falls back to "What we did": the services) */
  notes?: string[];
  /** a quote the client has approved; the "Client review" block only shows when set */
  review?: { quote: string; name: string; role: string; photo?: string };
};

export const projectImage = (slug: string, file: string) => `/assets/portfolio/${slug}/${file}.jpg`;

export const projects: Project[] = [
  {
    slug: "parkan-group",
    name: "Parkan Group",
    headline: "Three businesses, one site for 1,700+ dealers",
    about:
      "An electrical distributor supplying 1,700+ dealers from 13 branches across Karnataka, Goa and Gujarat.",
    integrations: ["Google Maps for every branch", "Click-to-call", "LinkedIn and Instagram"],
    notes: [
      "Dealers, contractors and project buyers each get their own path",
      "Electrical works on 50+ government projects, shown as proof for tender buyers",
      "Every page ends in an enquiry",
    ],
    client: "Parkan Group",
    industry: "Electrical distribution & manufacturing",
    location: "Karnataka, Goa & Gujarat, India",
    year: "2026",
    kind: "website",
    url: "https://parken.dhrumil-aba.workers.dev",
    summary:
      "Corporate site for an electrical distributor that supplies 1,700+ dealers from 13 branches. Their three businesses, the product catalogue and 50+ government projects are all on one site.",
    tags: ["Corporate", "Catalogue"],
    services: ["Website design", "Development", "Content structure"],
    stack: ["React", "Vite", "Lenis", "Cloudflare Workers"],
    overview:
      "Parkan Group supplies wires, cables and electrical components to more than 1,700 dealers from 13 branches across Karnataka, Goa and Gujarat. It also does electrical works on government projects and makes its own PARKAN range.",
    challenge:
      "Three different businesses sit under one name: distribution, infrastructure projects and their own brand. Dealers, contractors and project buyers each come looking for something different, and the old web presence served none of them well.",
    solution:
      "We organised the site around the three verticals. Each vertical has its own path, and they share a product catalogue, a projects portfolio and company pages for history, leadership and the branch network. Every page ends in an enquiry.",
    features: [
      {
        title: "Three verticals, one site",
        body: "Distribution, projects and the PARKAN brand each get a clear route from the home page.",
      },
      {
        title: "Product catalogue",
        body: "Wires, cables and components grouped the way dealers actually order them.",
      },
      {
        title: "Branch network",
        body: "All 13 branches with locations and contacts, so dealers find their nearest one.",
      },
      {
        title: "Projects portfolio",
        body: "Electrical works on 50+ government projects, presented as proof for tender buyers.",
      },
      {
        title: "Company & leadership",
        body: "23 years of history, the leadership team and the group structure in plain language.",
      },
      {
        title: "Enquiry everywhere",
        body: "Get-in-touch and enquire-now actions on every page, with phone always in the header.",
      },
    ],
    gallery: ["Home", "Company", "About", "Leadership", "Branches"],
  },
  {
    slug: "fcd-drywall",
    name: "FCD Drywall",
    headline: "Drywall quotes in minutes, not days",
    status: "Site live, estimator in final testing",
    about: "A residential and commercial drywall contractor in Orange County, California.",
    integrations: [
      "Supabase",
      "Resend email",
      "OpenAI chatbot",
      "Retail price listings",
      "Google reviews",
      "Click-to-call",
      "Cloudflare Web Analytics",
    ],
    notes: [
      "The price estimator is in final testing before public launch",
      "Staff change rates, prices and questions from /admin, with no code change",
      "Every request arrives with measurements, photos and a calculated total",
    ],
    client: "FCD Drywall Inc",
    industry: "Drywall repair & interior finishing",
    location: "Mission Viejo, California",
    year: "2026",
    kind: "website",
    url: "https://drywallfcdinc.com",
    summary:
      "Site for a drywall and interior finishing contractor that brings in leads. Service-area pages, a gallery of finished jobs and an instant estimate calculator turn visits into booked jobs.",
    tags: ["Lead gen", "Local SEO"],
    services: ["Website", "Price estimator", "Admin dashboard", "AI chatbot", "SEO"],
    stack: ["React 19", "TypeScript", "Vite", "Supabase", "Resend", "OpenAI", "Cloudflare Workers"],
    overview:
      "FCD Drywall is a residential and commercial drywall contractor serving Orange County. We built one React app with two products inside it: the marketing website and a guided price estimator, run from a staff admin dashboard.",
    challenge:
      "Quoting drywall and paint work meant a phone call, a site visit and a wait of several days for a number. Leads from the old contact form arrived vague, with no measurements, photos or scope.",
    solution:
      "The site is fast and prerendered, with service-area pages that rank in local search. The estimator asks customers a few questions about the job and turns the answers into an itemised quote, which is emailed straight to the team. Staff change rates, material prices and questions from /admin, and changes go live with no code change. The estimator is in final testing before public launch.",
    features: [
      {
        title: "Guided price estimator",
        body: "Drywall and painting questionnaires that produce a priced, itemised estimate in minutes.",
      },
      {
        title: "Admin pricing dashboard",
        body: "Rates, materials, question wording and custom questions edited live by the Farley team.",
      },
      {
        title: "Live material prices",
        body: "Baseboard and casing prices pulled automatically from retail listings.",
      },
      {
        title: "AI chatbot",
        body: "Answers common questions on the site and points visitors to the estimator or a call.",
      },
      {
        title: "Local SEO",
        body: "Prerendered pages, service-area landing pages, sitemap and JSON-LD for Southern California search.",
      },
      {
        title: "Structured leads by email",
        body: "Every request arrives with measurements, photos, colours and a calculated total.",
      },
    ],
    gallery: ["Home", "About", "Services", "Service areas", "Contact"],
  },
  {
    slug: "gbv-legacy-group",
    name: "GBV Legacy Group",
    headline: "A clear path for investors and cash buyers",
    about:
      "A real estate firm buying, selling and partnering on residential deals in Jacksonville.",
    integrations: ["Buyers list into the deal pipeline", "Partner application form"],
    notes: [
      "Rebuilt from a Framer export as a React site",
      "All deal content lives in one data file the team can update",
      "Every route has its own prerendered page for search",
    ],
    client: "GBV Legacy Group",
    industry: "Real estate investment",
    location: "Jacksonville, Florida",
    year: "2026",
    kind: "website",
    url: "https://durrell-gbv-website.dhrumil-aba.workers.dev",
    summary:
      "Site for investors in a real estate firm. It covers their track record, case studies and how to partner with them. Buyers who sign up go straight into the firm's deal pipeline.",
    tags: ["Real estate", "Investors"],
    services: ["Website redesign", "Development", "Lead forms", "SEO"],
    stack: ["React", "Vite", "Tailwind CSS", "Cloudflare Workers"],
    overview:
      "GBV Legacy Group buys, sells and partners on residential real estate deals in Jacksonville. Their site had been exported from Framer and was hard to grow, so we rebuilt it as a proper React site.",
    challenge:
      "The firm needed to look credible to two audiences at once: private investors weighing a partnership, and cash buyers looking for their next deal. The old site had no clear path for either, and no way to collect buyers.",
    solution:
      "We gave each audience its own path. Investors get the track record, case studies, approach and a partner application. Buyers join the buyers list. Every route builds to its own HTML page with a title and description, and all deal content lives in one data file the team can update.",
    features: [
      {
        title: "Track record & case studies",
        body: "Closed deals broken down by purchase, scope and result, driven from one data file.",
      },
      {
        title: "Buyers list signup",
        body: "Cash buyers join in one form and land in the firm's deal pipeline.",
      },
      {
        title: "Partner application",
        body: "Investors apply to partner with validated fields and a clear next step.",
      },
      {
        title: "SEO per page",
        body: "One prerendered HTML file per route, each with its own title and meta description.",
      },
      {
        title: "Editorial design",
        body: "Large photography, a calm dark palette and type that reads like an investment brochure.",
      },
      {
        title: "Mobile first",
        body: "Full mobile menu and layouts that work for investors browsing on a phone.",
      },
    ],
    gallery: ["Home", "About", "Track record", "Case studies", "What we do"],
  },
  {
    slug: "quick-close-property-solutions",
    name: "Quick Close Property Solutions",
    headline: "Everything points to one cash offer",
    about: "Buys houses for cash in Jacksonville, as-is, with no agent fees.",
    notes: [
      "Get My Cash Offer sits in the header, the hero and the end of every section",
      "An FAQ answers objections before the first call",
      "Jacksonville neighbourhoods and nearby towns listed for local search",
    ],
    client: "Quick Close Property Solutions",
    industry: "Residential cash home buying",
    location: "Jacksonville, Florida",
    year: "2026",
    kind: "website",
    url: "https://durrell-qcps-new-website.dhrumil-aba.workers.dev",
    summary:
      "A seller site built around one action: get a cash offer. It explains the process plainly and compares a cash offer with using an agent. The FAQ answers objections before the first call.",
    tags: ["Real estate", "Conversion"],
    services: ["Website design", "Development", "Conversion copy"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    overview:
      "Quick Close Property Solutions buys houses for cash in Jacksonville and the surrounding areas, as-is, with no agent fees and a closing date the seller picks.",
    challenge:
      "Their sellers are often under pressure: facing foreclosure, holding an inherited home, or stuck with repairs they can't afford. Many have heard bad things about cash buyers. The site had to earn trust quickly and make the next step obvious.",
    solution:
      "Everything points to one action: Get My Cash Offer. Sellers find their own situation, see the three-step process and read a straight comparison of a cash offer against listing with an agent. An FAQ handles objections before the first call.",
    features: [
      {
        title: "One clear action",
        body: "Get My Cash Offer in the header, the hero and at the end of every section.",
      },
      {
        title: "Situations we help",
        body: "Foreclosure, inherited homes, repairs, relocation and tired landlords, each with its own answer.",
      },
      {
        title: "Three simple steps",
        body: "The process from first call to closing, explained without jargon.",
      },
      {
        title: "Cash offer vs. agent",
        body: "An honest side-by-side on fees, repairs, showings and timeline.",
      },
      {
        title: "Areas served",
        body: "Jacksonville neighbourhoods and nearby towns listed for local search.",
      },
      {
        title: "Trust signals",
        body: "$0 commissions, 0 repairs and 0 showings up front, with real photography throughout.",
      },
    ],
    gallery: ["Home", "How it works", "About", "Who we help", "Areas we serve"],
  },
  {
    slug: "dispo-with-don",
    name: "Dispo With Don",
    headline: "Wholesale deals with the numbers up front",
    about: "Helps real estate wholesalers move the deals they've put under contract.",
    integrations: ["GoHighLevel-ready forms"],
    notes: [
      "Eight pages, with live deals by city",
      "The 55% fee split is front and centre",
      "Every form runs through one handler, ready for GoHighLevel",
    ],
    client: "Dispo With Don",
    industry: "Real estate wholesale dispositions",
    location: "United States",
    year: "2026",
    kind: "website",
    url: "https://durrell-dispowithdon-website.dhrumil-aba.workers.dev",
    summary:
      "A deal marketplace for real estate wholesalers. Wholesalers submit contracts and cash buyers browse live deals by city. Every listing shows its numbers up front.",
    tags: ["Marketplace", "Real estate"],
    services: ["Website design", "Development", "Deal listings", "Forms"],
    stack: ["React", "Vite", "Cloudflare Workers"],
    overview:
      "Dispo With Don helps real estate wholesalers move the deals they've put under contract. Don checks the numbers, sends the deal to cash buyers who close, and keeps title on schedule until funding.",
    challenge:
      "Wholesalers are good at locking up contracts but often don't have a buyer list that closes. Cash buyers, on the other hand, ignore any deal that hides its numbers. The site had to serve both sides of that trade.",
    solution:
      "We built an 8-page marketplace. Wholesalers submit a deal in one form. Buyers browse live deals by city, open a deal page with ARV, repairs and spread, and join the buyers network. The 55% fee split is front and centre. Forms are ready to plug into GoHighLevel.",
    features: [
      {
        title: "Live deals by city",
        body: "Off-market properties ready to assign, filterable by market such as Columbus and Indianapolis.",
      },
      {
        title: "Deal detail pages",
        body: "Asking price, ARV, repairs and spread on every listing, with photos.",
      },
      {
        title: "Submit a deal",
        body: "Wholesalers send a contract for review in one structured form.",
      },
      {
        title: "Buyers network",
        body: "Cash buyers sign up to hear about new deals first.",
      },
      {
        title: "Ticker header",
        body: "A live-feeling deal ticker above the nav keeps fresh inventory in view.",
      },
      {
        title: "CRM-ready forms",
        body: "Every form is wired through one handler, ready for GoHighLevel.",
      },
    ],
    gallery: ["Home", "Deals", "Services", "About", "Buyers network"],
  },
  {
    slug: "qcps-commercial",
    name: "QCPS Commercial",
    headline: "Commercial space, searchable from the first screen",
    about: "Buys commercial property for cash and helps companies buy or lease space.",
    notes: [
      "The commercial side of Quick Close Property Solutions",
      "Search by location, type and price right from the hero",
      "Separate paths for owners selling and businesses looking for space",
    ],
    client: "Quick Commercial Property Solution",
    industry: "Commercial real estate",
    location: "United States",
    year: "2026",
    kind: "website",
    url: "https://durrell-qcps-website.dhrumil-aba.workers.dev",
    summary:
      "The commercial side of QCPS. Visitors search listings by location, type and price. Business owners can also get a direct cash offer or leasing advice.",
    tags: ["Listings", "Search"],
    services: ["Website design", "Development", "Property search"],
    stack: ["React", "Vite", "Lucide"],
    overview:
      "QCPS buys commercial property directly for cash, and helps growing companies buy or lease the space they need.",
    challenge:
      "Commercial owners and business buyers want very different things from the same company. Owners want a quick, certain sale. Buyers want to see available space and understand the process before they talk to anyone.",
    solution:
      "A listings-first site with search by location, property type and price, a clear page on how a commercial transaction works, and separate paths for owners who want a cash offer and businesses looking for space.",
    features: [
      {
        title: "Property search",
        body: "Filter commercial listings by location, type and price range right from the hero.",
      },
      {
        title: "Verified listings",
        body: "Assets ready for occupancy or investment, with key numbers on each card.",
      },
      {
        title: "Transaction process",
        body: "Each step of a commercial deal explained, with typical timelines.",
      },
      {
        title: "Cash offer vs. agent",
        body: "A plain comparison for owners deciding how to sell.",
      },
      {
        title: "Who we help",
        body: "Owners, investors and operators each get their own answer.",
      },
      {
        title: "Reviews & FAQ",
        body: "Social proof and answers to the questions buyers ask before calling.",
      },
    ],
    gallery: ["Home", "Properties", "How it works", "About", "Who we help"],
  },
  {
    slug: "rentre",
    name: "Rentre",
    headline: "One verified Renter Passport for every landlord",
    about:
      "rentre.ca, a Canadian rental marketplace built around transparent pricing and personal match scores.",
    integrations: ["Interactive maps", "Renter Passport verification"],
    notes: [
      "Built from the Figma design into a working web app",
      "Five roles, each with its own sign-up path",
      "Tenancy rules for every province and territory, one click away",
    ],
    client: "Rentre",
    industry: "Rental marketplace",
    location: "Canada",
    year: "2026",
    kind: "website",
    url: "https://rentree.dhrumil-aba.workers.dev",
    summary:
      "A rental platform with separate sign-up paths for renters, landlords, property managers and realtors. Renters build one verified Renter Passport and can send it to any landlord.",
    tags: ["Web app", "Marketplace"],
    services: ["Product build", "Front-end development", "Figma to code"],
    stack: ["React", "Vite", "Tailwind CSS", "Motion", "Radix UI", "Recharts", "Leaflet", "Zod"],
    overview:
      "Rentre is a Canadian rental marketplace built around transparent pricing and personal match scores. We turned the Figma design into a working web app for renters and the people who rent to them.",
    challenge:
      "Renters fill in the same application again and again for every unit. Landlords get stacks of unverified applicants. The product also had to serve property managers, realtors and moving partners without becoming a maze.",
    solution:
      "A single first question, 'Who are you here as?', sends each user down their own path. Renters build a Renter Passport once: credit, income and references in one verified profile. Landlords list units at net rent and see pre-screened applicants. A landlord portal tracks units, leases and rent.",
    features: [
      {
        title: "Role-based onboarding",
        body: "Renters, landlords, property managers, realtors and moving partners each get their own flow.",
      },
      {
        title: "Renter Passport",
        body: "One verified profile with credit, income and references, sent to any landlord.",
      },
      {
        title: "Map-based preferences",
        body: "Renters set where they want to live on an interactive map.",
      },
      {
        title: "Landlord portal",
        body: "Units, lease tracker, rent roll and occupancy at a glance.",
      },
      {
        title: "Pre-screened applicants",
        body: "Listings at net rent only, with applicants' scores and references attached.",
      },
      {
        title: "Know your rights",
        body: "Tenancy legislation for every province and territory, one click away.",
      },
    ],
    gallery: [
      "Choose your role",
      "Renter profile",
      "For landlords",
      "Landlord tools",
      "Landlord portal",
    ],
  },
  {
    slug: "effinanceforacc",
    name: "Effinanceforacc",
    headline: "US accounting, explained before the first call",
    about: "Outsourced accounting and bookkeeping to US standards, for businesses and CPA firms.",
    integrations: [
      "Chat widget",
      "Consultation booking",
      "Google Maps location",
      "Facebook, LinkedIn and Instagram",
    ],
    notes: [
      "Services organised by need and by industry",
      "Each page ends with a free consultation",
      "We also built their email outreach system",
    ],
    client: "Effinanceforacc",
    industry: "Accounting & bookkeeping",
    location: "India, serving US businesses",
    year: "2026",
    kind: "website",
    url: "https://effinanceforacc-website.pages.dev",
    summary:
      "Site for an accounting firm that does outsourced work for US businesses. It covers services by industry and the ways to work with them, and ends in a free-consultation booking.",
    tags: ["Finance", "Lead gen"],
    services: ["Website design", "Development", "Email automation"],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "GSAP", "Framer Motion", "Cloudflare"],
    overview:
      "Effinanceforacc is an outsourced accounting and bookkeeping firm working to US accounting standards for businesses and CPA firms. We built their website, and separately an email automation system for their outreach.",
    challenge:
      "Selling accounting across borders is a trust problem. US business owners need to see that an offshore team knows US standards and their industry, and understand exactly how an engagement works, before they book a call.",
    solution:
      "Services are organised by what clients need (bookkeeping, clean-up, virtual CFO) and by industry, with engagement models spelled out. Each page ends with a free consultation, and a chat widget catches questions on the way.",
    features: [
      {
        title: "Services by need",
        body: "Accounting & bookkeeping, clean-up of financial records and virtual CFO services.",
      },
      {
        title: "Industry pages",
        body: "Solutions shown for the sectors they serve, from real estate to US accounting firms.",
      },
      {
        title: "Engagement models",
        body: "Month-end close, a dedicated bookkeeping team and more, so buyers know what they are signing up for.",
      },
      {
        title: "Free consultation funnel",
        body: "Every page closes on a consultation booking, with contact details in the top bar.",
      },
      {
        title: "Chat widget",
        body: "Visitors can ask a question without leaving the page.",
      },
      {
        title: "Motion with restraint",
        body: "GSAP and Framer Motion for smooth section reveals that don't slow the page.",
      },
    ],
    gallery: ["Home", "Services", "Solutions", "Service details", "Industries"],
  },
  {
    slug: "vertex-media-house",
    name: "Vertex Media House",
    headline: "Editing work that plays right on the page",
    status: "Live, updated since 2025",
    about: "Our sister company, editing reels, YouTube videos and podcasts.",
    integrations: [
      "Cal.com booking",
      "WhatsApp",
      "Google Analytics",
      "Google Ads tracking",
      "Cloudflare Web Analytics",
      "Instagram and LinkedIn",
    ],
    notes: [
      "Iterated since 2025, most recently with a full rebrand",
      "A page for each of the four services",
      "Server-rendered on Cloudflare Workers",
    ],
    client: "Vertex Media House",
    industry: "Video editing agency",
    location: "India, working worldwide",
    year: "2025 – 2026",
    kind: "website",
    url: "https://vertexmediahouse.com",
    summary:
      "Editing for reels, YouTube and podcasts. The site has a live portfolio, a pricing page and booking that goes straight to a call.",
    tags: ["Agency", "Portfolio"],
    services: ["Brand & website", "Development", "SEO", "Booking flow"],
    stack: ["TanStack Start", "React", "Tailwind CSS", "Framer Motion", "Cloudflare Workers"],
    overview:
      "Vertex Media House edits short-form reels, long-form YouTube videos and podcasts, designs thumbnails and manages channels for creators and brands.",
    challenge:
      "Editing agencies all claim the same thing. The site had to show the work itself, make four services easy to tell apart and turn interest into booked calls, all without slowing down a page heavy with video.",
    solution:
      "A dark, video-first site with a page for each service, a real portfolio of edits, clear pricing and a booking flow that goes straight to a calendar. We've kept iterating on it since 2025, most recently with a full rebrand and new content.",
    features: [
      {
        title: "A page per service",
        body: "Short-form, long-form, thumbnails and YouTube management each explained with real examples.",
      },
      {
        title: "Live portfolio",
        body: "Reels and edits playing on the page, not hidden behind links.",
      },
      {
        title: "Pricing",
        body: "Clear packages so creators can pick a plan before the call.",
      },
      {
        title: "Book a call",
        body: "Calendar booking and WhatsApp from every section.",
      },
      {
        title: "Reviews",
        body: "Creator testimonials and client logos as proof.",
      },
      {
        title: "Fast on the edge",
        body: "Server-rendered with TanStack Start on Cloudflare Workers.",
      },
    ],
    gallery: ["Home", "Short-form", "Long-form", "Thumbnails", "YouTube management"],
  },
  {
    slug: "selverra",
    name: "Selverra",
    // the case study design names the client "Selverra Studio"; the home page marquee still says
    // "Selverra Jewellers"
    client: "Selverra Studio",
    headline: "Every Meta ad lead in one place",
    status: "Phase 1 handed over",
    about: "A silver atelier in Ahmedabad.",
    // TODO(content): confirm the client's domain before launch (taken from the design file)
    website: "https://selverrastudio.com",
    shots: "crm.selverrastudio.com",
    points: [
      "Leads sorted by campaign and ad set",
      "Owner, manager and sales person access",
      "Issues raised as tickets inside the system",
    ],
    integrations: ["Meta Ads", "Lead forms on Meta"],
    notes: [
      "Phase 1 handed over in December 2026 and being tested by their team",
      "Moving to AWS hosting next",
      "Requests are tracked as tickets, so nothing gets lost in chats",
    ],
    // TODO(content): add `review` once Selverra Studio sends two lines, a name, a role and a photo
    industry: "Jewellery retail",
    location: "India",
    year: "2026",
    kind: "app",
    summary:
      "Leads CRM with staff sign-in, campaign access set per manager and salesperson, lead scoring and task boards.",
    tags: ["CRM", "Meta Ads", "AI"],
    services: ["CRM build", "Meta Ads integration", "AI lead scoring"],
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS 4",
      "Recharts",
      "Meta Graph API",
      "OpenAI",
      "Cloudflare Workers",
    ],
    overview:
      "Selverra Studio gets most of its enquiries from Meta ads. We built them a leads CRM that pulls those leads in live and walks each one through calls, store visits and sales.",
    challenge:
      "Leads came from several Meta campaigns and had to be collected one campaign at a time. Nobody could see in one place which ad brought which lead, or who was handling it.",
    solution:
      "A CRM that pulls every Meta lead in by itself, with its campaign and ad set attached. Everyone signs in to the access their role needs.",
    features: [
      {
        title: "Live Meta leads",
        body: "Campaigns, ad sets, ads and lead forms pulled in automatically, with this month's insights.",
      },
      {
        title: "AI genuineness score",
        body: "Each lead is scored 0–100 on intent, contact, identity and clarity, with reasons. It's a warning, not an auto-action.",
      },
      {
        title: "Call-stage pipeline",
        body: "From first call to store visit, with every stage change tracked.",
      },
      {
        title: "Staff sign-in",
        body: "Owner, managers and salespeople with hashed passwords, forced password change and lockout.",
      },
      {
        title: "Per-campaign access",
        body: "The owner decides which campaigns each manager and salesperson can see.",
      },
      {
        title: "Role dashboards & tasks",
        body: "Campaign cards and task boards tailored to each role.",
      },
    ],
  },
  {
    slug: "luxerefy",
    name: "Luxerefy",
    shots: "crm.luxerefy.com",
    headline: "Every luxury lead, listing and follow-up in one CRM",
    status: "Live on their own domain",
    about: "Sells luxury property in Ahmedabad.",
    integrations: [
      "99acres",
      "Social media",
      "Website",
      "Referrals",
      "Excel import and export",
      "Supabase",
    ],
    notes: [
      "Leads from 99acres, social media, the website and referrals land in one place",
      "The CRM runs on a domain in the client's name",
      "Existing spreadsheets came in through Excel import",
      "Role-based sign-in for the sales team",
    ],
    client: "Luxerefy",
    industry: "Luxury real estate",
    location: "Ahmedabad, India",
    year: "2026",
    kind: "app",
    summary:
      "Luxury real estate in Ahmedabad: leads from 99acres, social media, the website and referrals land in one CRM with the listings, tasks and sales pipeline.",
    tags: ["CRM", "Real estate"],
    services: ["CRM build", "Data migration"],
    stack: ["React", "TypeScript", "Vite", "Supabase", "TanStack Query", "SheetJS"],
    overview:
      "Luxerefy sells luxury property in Ahmedabad. We built a CRM that keeps every lead, listing and follow-up for their sales team in one system.",
    challenge:
      "High-value buyers expect fast, personal follow-up. With leads coming from 99acres, social media, the website and referrals, and kept in phones and spreadsheets, enquiries went cold and nobody had a clear view of the pipeline.",
    solution:
      "Every lead from 99acres, social media, the website and referrals lands in one CRM, where it is tracked and followed up. It is shaped around how a luxury sales team works: contacts and leads, a property inventory, a deal pipeline, tasks and a calendar. Sign-in is role-based, and Excel import and export let the team bring their existing data with them.",
    features: [
      {
        title: "Leads & contacts",
        body: "Every enquiry from 99acres, social media, the website and referrals, with history and next step.",
      },
      {
        title: "Property inventory",
        body: "Listings with details, matched to the leads interested in them.",
      },
      {
        title: "Deal pipeline",
        body: "Deals moving through stages, with the whole funnel in view.",
      },
      {
        title: "Tasks & calendar",
        body: "Follow-ups and site visits scheduled so nothing slips.",
      },
      {
        title: "Sales team & goals",
        body: "Targets and activity by salesperson for the manager.",
      },
      {
        title: "Excel import/export",
        body: "Bring existing spreadsheets in and export reports out.",
      },
    ],
  },
];

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
