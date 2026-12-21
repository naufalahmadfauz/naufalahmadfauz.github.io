import { profile } from "../../content/profile";
import { Catalog } from "./catalog";

export const viewport = { colorScheme: "light", themeColor: "#76cdf4" };

export const metadata = {
  title: { absolute: `Catalog | ${profile.fullName}` },
  description: `Explore ${profile.fullName}’s conversational AI work with Cognigy at Sawala and backend projects for Muslim 101 and MyWorkSpace.`,
};

export default function ProjectsPage() {
  return <Catalog />;
}
