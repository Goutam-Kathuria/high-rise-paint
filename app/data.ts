export const base = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://high-rise-painting-canberra.rustymaxim8.chatgpt.site"
).replace(/\/$/, "");
export const brand = "High Rise Painting Group",
  phone = "tel:+61478864885",
  tel = "0478 864 885",
  email = "info.highrisepainting@gmail.com",
  address = "127 Bernard Heinze Avenue, Moncrieff ACT 2914";
export const services = [
  [
    "Residential",
    "house",
    "Interiors, exteriors and trim for homes, townhouses and renovations.",
    "A repaint can start with one tired bedroom or cover the entire house. Walk us through what stays, what changes and which rooms you need to keep using.",
    "Living spaces",
    "Plan colours around the finishes that stay, such as timber floors, stone benchtops and tiles. Include adjoining hallways when comparing samples.",
    "Doors and trim",
    "A crisp door frame helps a new wall colour stand out. Decide whether skirtings, architraves and both sides of each door are part of the job.",
    "The rooms you want painted, whether the house is occupied and which exterior surfaces need work.",
  ],
  [
    "Commercial",
    "cafe",
    "Offices, retail and hospitality spaces, planned around working hours.",
    "A shopfront needs to read well from the street. An office needs walls that stand up to daily use. The brief starts with the people moving through each space.",
    "Offices and shared areas",
    "Break the floor plan into work zones. Corridors, meeting rooms and reception areas may need different finishes and access times.",
    "Shops and cafés",
    "Match feature colours against signage, flooring and light fittings. Check how a sample looks from the footpath as well as from the counter.",
    "Your trading hours, access arrangements, floor area and any brand colour references.",
  ],
  [
    "Industrial",
    "industrial",
    "Surface preparation and coatings for warehouses and industrial facilities.",
    "A steel post, a masonry wall and a high-traffic doorway all face different kinds of wear. Start with a surface schedule and the conditions in each work zone.",
    "Warehouses and workshops",
    "Identify storage bays and areas that see frequent contact. Separate the surfaces to be painted from equipment and stock.",
    "Steel and concrete",
    "The existing coating and the condition underneath it guide preparation. Note flaking, corrosion, staining and previous repairs for assessment.",
    "Your surface schedule, site access requirements, operating hours and specified coating system.",
  ],
  [
    "Civil",
    "bridge",
    "Finishing work for civil structures, infrastructure and shared spaces.",
    "We welcome enquiries from project managers and construction teams. A clear scope and a shared understanding of site conditions help keep trades coordinated.",
    "Public-facing surfaces",
    "For barriers, concrete walls and exposed steel, identify the finish, extent and colour references on the drawings.",
    "Site coordination",
    "Access restrictions and adjacent trades influence the order of work. Flag staged handovers, inspection points and public access considerations.",
    "The site location, drawings, relevant specifications, project contact and indicative programme.",
  ],
  [
    "Epoxy Flooring",
    "detail",
    "Durable epoxy floor coatings for garages, workshops, warehouses and commercial spaces.",
    "A high-quality epoxy floor stands up to heavy traffic, spills and wear. We work with residential garages, industrial workshops and commercial floors that need a resilient, long-lasting finish.",
    "Garages and workshops",
    "Whether it's a home garage or a professional workshop, we prepare the concrete surface and apply epoxy coatings designed for durability and easy maintenance.",
    "Commercial and industrial floors",
    "High-traffic areas need robust flooring solutions. We assess the substrate, existing condition and use requirements to recommend the right epoxy system.",
    "Your floor area, current surface condition, usage type (residential/commercial/industrial) and any specific durability requirements.",
  ],
  [
    "Interior",
    "lounge",
    "Walls, ceilings, doors and detailed trim, room by room.",
    "Paint takes on the light around it. A soft white in the morning can turn creamy under a warm lamp, so test the colour where you live.",
    "Walls and ceilings",
    "Note dents, old fixings and visible stains. Consider a clean ceiling contrast or one colour across the whole room.",
    "Joinery and trim",
    "Door faces, frames and skirting catch the light differently. A subtle change in sheen can define a room even with a single colour.",
    "Your room list, ceiling height, wall condition and whether doors and trims are included.",
  ],
  [
    "Exterior",
    "modern",
    "Facades, eaves, weatherboards and front entries exposed to the elements.",
    "Start at the street, then look closely. A facade that reads as one colour can include render, boards, fascia and timber that need different preparation.",
    "Render and cladding",
    "Record cracks, chalking and peeling on each side of the home. Mention previous repairs and moisture concerns before choosing the finish.",
    "Exposure and access",
    "Sunny walls and sheltered porches weather differently. Access, landscaping and suitable weather windows all affect the painting schedule.",
    "Photos of each elevation, the number of storeys and details you want included alongside the main walls.",
  ],
];
export const url = (s: string[]) =>
  "/services/" + s[0].toLowerCase().replace(/\s+/g, "-") + "-painting/";
export const ideas = [
  [
    "Sunlit weatherboards",
    "Exterior",
    "house",
    "Porcelain white",
    "#efe9da",
    "Pair chalky white boards with charcoal roofing. A deep navy front door gives the entry a clear focal point.",
  ],
  [
    "A softer living room",
    "Interior",
    "lounge",
    "Warm linen",
    "#d7c4a9",
    "Bring the warmth of timber into the wall colour. Check a sample in shadow as well as beside the window.",
  ],
  [
    "A green café corner",
    "Commercial",
    "cafe",
    "Botanical",
    "#315345",
    "Deep green draws the eye to the counter and gives brass and oak a rich backdrop. Check the hue under evening lighting.",
  ],
  [
    "A contemporary entry",
    "Exterior",
    "modern",
    "Pale stone",
    "#e2d7c2",
    "Soft neutral render sits comfortably next to timber and makes the shadows under a deep eave part of the design.",
  ],
  [
    "Workshop steelwork",
    "Industrial",
    "industrial",
    "Signal blue",
    "#275387",
    "A repeated accent on the columns defines the rhythm of a large space. Leave safety markings to the site specification.",
  ],
  [
    "A sculptural crossing",
    "Civil",
    "bridge",
    "Burnt orange",
    "#bf4a26",
    "A single strong colour emphasises the steelwork against trees, concrete and sky.",
  ],
  [
    "Durable garage floor",
    "Epoxy Flooring",
    "detail",
    "Steel grey",
    "#6b7280",
    "A seamless epoxy coating transforms a concrete garage floor into a durable, easy-to-clean surface that resists stains and wear.",
  ],
];
export const faq = [
  [
    "Which areas do you cover?",
    "We’re based in Moncrieff and take enquiries across the ACT and surrounding regions. Send your location so we can confirm availability.",
  ],
  [
    "What affects the cost of painting?",
    "Surface area, existing paint condition, access, preparation and chosen finish all matter. A room with detailed timber trim needs a different scope from a simple wall repaint.",
  ],
  [
    "Can I request a quote for one room?",
    "Yes. Tell us which room, what needs painting and whether ceilings, doors and skirting are included. Photos help us discuss the scope.",
  ],
  [
    "Can you work around an occupied building?",
    "Let us know which areas need to stay open and when the building is quiet. We can discuss staging and confirm access before agreeing on dates.",
  ],
  [
    "How do I choose a colour?",
    "Compare paint swatches in the space and ask our team for help choosing a finish. Screens, light and surrounding materials can all change how a colour looks.",
  ],
];
export const pages = [
  [
    "/",
    "Canberra Painters",
    "Residential, commercial, industrial and civil painting across Canberra and surrounds. Explore colour ideas and request a quote from High Rise Painting Group.",
  ],
  [
    "/services/",
    "Painting services in Canberra",
    "Explore services for homes, businesses, industrial sites and civil structures. Choose a surface or property type to start planning your project.",
  ],
  ...services.map((s) => [
    url(s),
    s[0] + " painting in Canberra",
    s[2] +
      " Contact High Rise Painting Group about your " +
      s[0].toLowerCase() +
      " painting project in Canberra.",
  ]),
  [
    "/inspiration/",
    "Painting ideas",
    "Explore exterior palettes, interiors and larger structures. These concept images illustrate finishes and colour pairings.",
  ],
  [
    "/about/",
    "About High Rise Painting Group",
    "Based in Moncrieff, we paint homes, commercial spaces, industrial facilities and civil structures across Canberra and surrounds.",
  ],
  [
    "/areas/",
    "Canberra and surrounds",
    "Our base is in Moncrieff in northern Canberra. We take painting enquiries across the ACT and nearby areas.",
  ],
  [
    "/contact/",
    "Contact & painting quotes",
    "Contact High Rise Painting Group in Moncrieff on 0478 864 885 for a painting quote for your home, business or construction site.",
  ],
];
