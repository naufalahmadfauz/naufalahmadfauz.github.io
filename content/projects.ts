export type Project = {
  name: string;
  category: "Web" | "Games" | "Extensions";
  url: string;
  image: string;
  description: string;
  summary?: string;
  tags: string[];
  code?: boolean;
  inDevelopment?: boolean;
  featuredOrder?: number;
};

export const projects: Project[] = [
  {
    name: "Ludix",
    category: "Web",
    url: "https://hub.ludix.dev/",
    image: "/work/ludix.png",
    description: "Compare Steam libraries, discover shared games, and explore player insights.",
    tags: ["Web App", "Steam", "Next.js", "Steam API"],
    featuredOrder: 3,
  },
  {
    name: "Blacktip",
    category: "Web",
    url: "https://blacktip.pro/",
    image: "/work/blacktip.png",
    description:
      "Free tools for the browser, desktop, and terminal — including Black One, a native AI workspace built for chat, code, and agents.",
    tags: ["Tools", "Web App", "Next.js", "AI", "Tailwind CSS"],
    featuredOrder: 1,
  },
  {
    name: "VOIDMAP",
    category: "Web",
    url: "https://voidmap.yivani.dev/",
    image: "/work/voidmap.png",
    description: "AI depth map generator for extracting depth, matte, fog, and glow passes.",
    tags: ["Web App", "Image Tool", "Next.js", "AI"],
    featuredOrder: 2,
  },
  {
    name: "LUMEN",
    category: "Games",
    url: "https://github.com/Yivani/Lumen",
    image: "/work/lumen.png",
    description:
      "LUMEN is a powerful save editor for the survival game ICARUS. It allows players to modify their save files, inventory, and character stats with an intuitive GUI interface.",
    summary: "ICARUS Save Editor written in Python.",
    tags: ["Game Tool", "Python", "Tkinter", "Binary Parsing"],
    featuredOrder: 5,
    code: true,
  },
  {
    name: "YivManager",
    category: "Extensions",
    url: "https://marketplace.visualstudio.com/items?itemName=Yivani.yivmanager",
    image: "/work/yivmanager.png",
    description:
      "A VS Code extension that helps you manage your extensions efficiently. Create profiles, batch install/export, and keep your development environment consistent across machines.",
    summary: "Extension management for VS Code.",
    tags: ["VS Code Extension", "Productivity", "TypeScript", "VS Code API"],
    featuredOrder: 6,
  },
  {
    name: "YivColor",
    category: "Extensions",
    url: "https://marketplace.visualstudio.com/items?itemName=Yivani.yivcolor",
    image: "/work/yivcolor.png",
    description:
      "Generate beautiful custom VS Code themes with an intuitive interface. Adjust colors in real-time and export your unique theme to share with the community.",
    tags: ["VS Code Extension", "Design", "TypeScript", "Color Theory"],
  },
  {
    name: "ElementalMC",
    category: "Games",
    url: "https://elementalmc.live/",
    image: "/work/emc.png",
    description: "Master the four elements in an Avatar & Korra inspired survival world.",
    tags: ["Minecraft Server", "Gaming", "Java", "Minecraft"],
  },
  {
    name: "Athenayon",
    category: "Web",
    url: "https://athenayon.com/",
    image: "/work/athenaya.png",
    description:
      "A custom-designed personal website featuring smooth animations, dark aesthetic, and responsive design. Built to showcase creative work and professional experience.",
    tags: ["Web Design", "Portfolio", "Next.js", "Framer Motion", "Tailwind CSS"],
  },
  {
    name: "Mira the Medic",
    category: "Games",
    url: "https://miramedic.dev/",
    image: "/work/mira.png",
    description:
      "Heal the ocean, one creature at a time. A 2D underwater caretaker adventure — no combat, no killing, only care.",
    tags: ["Game", "Godot", "Godot 4", "Pixel Art"],
    featuredOrder: 4,
    inDevelopment: true,
  },
];

export const featured = projects
  .filter((project) => project.featuredOrder !== undefined)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);
