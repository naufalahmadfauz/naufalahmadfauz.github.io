export type Project = {
  name: string;
  category: "Backend" | "Conversational AI";
  status: "Completed" | "In development";
  image: string;
  alt: string;
  url?: string;
  linkLabel: string;
  description: string;
  summary: string;
  tags: string[];
  featuredOrder?: number;
};

export const projects: Project[] = [
  {
    name: "Muslim 101",
    category: "Backend",
    status: "Completed",
    image: "/work/muslim101.webp",
    alt: "Muslim 101 package search on desktop and mobile.",
    url: "https://muslim101.id/",
    linkLabel: "Visit site",
    summary: "Bookings and payouts for an Umrah and Hajj marketplace.",
    description:
      "At PT Muslim 101, I built the backend for booking Umrah and Hajj packages, including custom Umrah trips. I also built the admin tools staff use to manage travel agencies, transactions and payouts.",
    tags: ["TypeScript", "Node.js", "Express.js", "Next.js"],
    featuredOrder: 1,
  },
  {
    name: "MWS",
    category: "Backend",
    status: "Completed",
    image: "/work/mws.webp",
    alt: "MyWorkSpace sales dashboard, purchase order settings and store visit survey.",
    linkLabel: "View screens",
    summary: "APIs for tracking store visits, stock and purchase orders in MyWorkSpace.",
    description:
      "I built the reporting APIs for MyWorkSpace Sales at PT Permata Indo Sejahtera. Sales reps log stock and purchase orders during store visits. Managers can track targets, filter reports by area and export them to Excel.",
    tags: ["Express.js", "Sequelize", "PostgreSQL", "REST APIs"],
    featuredOrder: 2,
  },
  {
    name: "Cognigy",
    category: "Conversational AI",
    status: "In development",
    image: "/work/cognigy.webp",
    alt: "Example Cognigy flow for pizza orders with branches for customer lookup, pickup locations and delivery addresses.",
    url: "/work/previews/cognigy-flow.webp",
    linkLabel: "View example flow",
    summary: "I help Sawala’s clients across ASEAN turn their chatbots into AI agents.",
    description:
      "At Sawala, I use Cognigy to turn conventional chatbots into AI agents for clients across ASEAN. One of my current projects is a voice agent for a pizza company. It can suggest a nearby pickup location or ask for a map pin when a caller’s delivery address is unclear.",
    tags: ["Cognigy.AI", "LivePerson", "Google Maps"],
    featuredOrder: 3,
  },
];

export const featured = projects
  .filter((project) => project.featuredOrder !== undefined)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);
