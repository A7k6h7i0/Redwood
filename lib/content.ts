import {
  BadgeCheck,
  Fence,
  Hammer,
  Home,
  Ruler,
  ShieldCheck,
  Trees,
  Wrench
} from "lucide-react";

export const images = {
  hero: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=1800&q=85",
  deck: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=1200&q=85",
  fence: "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1200&q=85",
  pergola: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85",
  team: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=85",
  workshop: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=85",
  patio: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  tools: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=85",
  boards: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=85"
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" }
];

export const stats = [
  ["24+", "years building"],
  ["3.8k", "projects delivered"],
  ["98%", "client approval"],
  ["42", "local crews"]
];

export const services = [
  {
    title: "Custom Decking",
    copy: "Pressure-treated timber, composite systems and raised entertainment decks built to fit the home.",
    icon: Hammer,
    image: images.deck,
    details: ["Composite and timber builds", "Raised decks and stairs", "Railing and lighting systems"]
  },
  {
    title: "Privacy Fencing",
    copy: "Cedar, vinyl and metal fencing with durable posts, clean lines and security-first detailing.",
    icon: Fence,
    image: images.fence,
    details: ["Cedar privacy fences", "Metal and vinyl options", "Gates, posts and hardware"]
  },
  {
    title: "Pergolas & Gates",
    copy: "Architectural shade structures, garden gates and outdoor features finished with premium hardware.",
    icon: Trees,
    image: images.pergola,
    details: ["Pergolas and shade frames", "Garden gates", "Outdoor living upgrades"]
  },
  {
    title: "Repairs & Restores",
    copy: "Structural repairs, board replacement, staining and seasonal refreshes for older outdoor builds.",
    icon: Wrench,
    image: images.tools,
    details: ["Board and post replacement", "Deck resurfacing", "Stain and seal programs"]
  }
];

export const projects = [
  ["Cedar Ridge Deck", "Backyard living", images.deck],
  ["Oakline Privacy Fence", "Residential fencing", images.fence],
  ["Veranda Pergola", "Outdoor shade", images.pergola],
  ["Lakeview Boardwalk", "Composite decking", images.hero],
  ["Hillside Patio Rail", "Safety rails", images.patio],
  ["Workshop Gate Suite", "Custom gates", images.workshop]
];

export const processSteps = [
  ["01", "Site Visit", "Measurements, grades, access and material ideas are mapped on-site."],
  ["02", "Design & Quote", "You receive a scoped estimate with finish options and a realistic schedule."],
  ["03", "Build Week", "Licensed crews manage prep, installation, cleanup and final walk-through."],
  ["04", "Care Plan", "Warranty notes, maintenance reminders and seasonal service options keep the finish sharp."]
];

export const materialOptions = [
  ["Cedar", "Warm natural grain, strong privacy presence and classic residential character."],
  ["Composite", "Low-maintenance boards with strong color stability for modern outdoor rooms."],
  ["Aluminum", "Slim, durable railing and gate systems for clean architectural lines."],
  ["Treated Pine", "Budget-friendly structural performance for practical decks and fences."]
];

export const packages = [
  ["Starter", "$4.8k+", "Repair, small gate, short fence runs and compact landings."],
  ["Signature", "$12k+", "Full deck or fence installation with premium finish options."],
  ["Estate", "$28k+", "Multi-zone outdoor living build with lighting, railings and custom gates."]
];

export const featureCards = [
  ["Responsive sections", "Every section scales cleanly from mobile to wide desktop.", BadgeCheck],
  ["Quote-ready layout", "Calls to action appear at natural decision points.", ShieldCheck],
  ["Measured visuals", "Image-led blocks give buyers a polished contractor demo.", Ruler],
  ["Service depth", "Pages and sections cover the full sales journey.", Home]
];
