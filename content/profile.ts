import { Gamepad2, Github, Mail, MessageCircle, Music } from "lucide-react";

export const profile = {
  name: "Naufal",
  fullName: "Naufal Ahmad Fauzan",
  role: "Backend & AI engineer",
  availability: "Open for work",
  email: "naufalahmadfauz@gmail.com",
  github: "https://github.com/naufalahmadfauz",
  city: "Sumedang",
  country: "ID",
  coordinates: "-6.860115, 107.9181295",
  timeZone: "Asia/Jakarta",
  intro:
    "I’m Naufal. I build the systems behind travel bookings, sales reports and conversations with a voice agent.",
  bio: [
    "I started building web applications in 2023 while studying Information Systems at Indonesia Computer University. I graduated in 2024 and began working as a backend engineer the following year.",
    "At Muslim 101, I worked on what happens between a traveller choosing an Umrah package and an agency getting paid. For MyWorkSpace, I built APIs that turn store visits into reports for sales teams.",
    "These days, I’m building a voice agent for pizza orders at Sawala. A caller might know the nearest landmark but leave out their street number. When the address is unclear, the agent can ask for a map pin.",
  ],
};

export const socials = [
  { name: "GitHub", handle: "@naufal", href: profile.github, icon: Github },
  { name: "Email", handle: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  {
    name: "Discord",
    handle: "The Boyz",
    href: "https://discord.gg/6vVT6gFv2X",
    icon: MessageCircle,
  },
  {
    name: "Steam",
    handle: "TacticalNeet",
    href: "https://steamcommunity.com/id/naufap",
    icon: Gamepad2,
  },
  {
    name: "YouTube Music",
    handle: "Tactical Neet",
    href: "https://music.youtube.com/@tacticalneet?si=xyaBPrrCDJ1V4T9m&drli=1",
    icon: Music,
  },
];

export const kit = {
  Languages: ["TypeScript", "JavaScript"],
  Web: ["Node.js", "Express.js", "Next.js"],
  Data: ["PostgreSQL", "Sequelize"],
  Voice: ["Cognigy", "LivePerson"],
};
