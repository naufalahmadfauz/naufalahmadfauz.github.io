import { profile } from "../../content/profile";
import { Catalog } from "./catalog";

export const viewport = { colorScheme: "light", themeColor: "#76cdf4" };

export const metadata = {
  title: { absolute: `Catalog | ${profile.fullName}` },
  description: `${profile.fullName}’s backend work on Muslim 101 and MyWorkSpace, and a voice agent in development with Cognigy.`,
};

export default function ProjectsPage() {
  return <Catalog />;
}
