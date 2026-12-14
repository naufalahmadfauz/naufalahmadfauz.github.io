import { Blocks, Gamepad2, Github, Mail, MessageCircle, Music, Twitter } from "lucide-react";

export const profile = {
  name: "Yivani",
  age: 23,
  email: "contact@yivani.dev",
  city: "Berlin",
  country: "DE",
  coordinates: "52.52° N, 13.40° E",
  timeZone: "Europe/Berlin",
  availability: "Available for work",
  intro:
    "Yivani. Web developer and photographer in Berlin. I make websites and tools, shoot the city with a camera that is always ready, and I'm currently deep into web dev, 3D, and game dev.",
  bio: [
    "I love nature in a way that's hard to explain: the breeze, the smell of grass, the soft sunlight shining through trees and painting the ground with golden light. I don't plan my days, I just go. I like walking through the city, watching people live their lives, seeing small moments of happiness, beauty, and real humanity.",
    "I've always been fascinated by ocean life. The way massive, quiet water carries these graceful animals, the way sunlight breaks through the blue when you dive. Sometimes I imagine what it would feel like to live as one of them. Reef sharks are my favourite.",
    "Creatively, I love unique web design, the kind that breaks the usual patterns. Smooth typography, subtle animations, dark themes with soft white tones, grey filters on images that bloom into colour on hover.",
    "And when I'm not coding or taking photos, I'm probably gaming, exploring new ideas, or just wandering through the world in my own way.",
  ],
  quote: "I want design to feel like a person, not just a layout.",
};

export const socials = [
  { name: "GitHub", handle: "@yivani", href: "https://github.com/yivani", icon: Github },
  { name: "Email", handle: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  {
    name: "Discord",
    handle: "The Void",
    href: "https://discord.gg/xBEHgfjtE2",
    icon: MessageCircle,
  },
  {
    name: "Steam",
    handle: "Yivani",
    href: "https://steamcommunity.com/id/Yivani/",
    icon: Gamepad2,
  },
  {
    name: "Spotify",
    handle: "Yivani",
    href: "https://open.spotify.com/user/td7md7sr2wt11trnc0rb5wgze?si=fb6517011e154670",
    icon: Music,
  },
  { name: "Modrinth", handle: "Yivani", href: "https://modrinth.com/user/Yivani", icon: Blocks },
  { name: "X (Twitter)", handle: "@yivani", href: "https://x.com/Yyvani", icon: Twitter },
];

export const kit = {
  Languages: ["TypeScript", "JavaScript", "Python", "Java", "Rust", "C/C++", "SQL"],
  Web: ["Next.js", "React", "HTML", "CSS"],
  Tools: ["GitHub", "Docker", "Linux (Ubuntu)", "VS Code", "Photoshop"],
};
