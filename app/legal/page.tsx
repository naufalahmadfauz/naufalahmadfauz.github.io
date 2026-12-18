import { profile } from "../../content/profile";
import { DocumentPage } from "../components/document";
import { newTab } from "../components/format";

export const metadata = {
  title: "Legal notice",
  description: `Contact details, credits and licenses for ${profile.fullName}’s portfolio.`,
};

const projectSite = process.env.NEXT_PUBLIC_BASE_PATH === "/portofolio";
const repository = `${profile.github}/${projectSite ? "portofolio" : "naufalahmadfauz.github.io"}`;

const sections = [
  {
    id: "information",
    label: "Information",
    heading: "About this site",
    body: (
      <p>
        This is the personal portfolio of {profile.fullName}, a backend and AI engineer based in{" "}
        {profile.city}, Indonesia.
      </p>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    body: (
      <address>
        {profile.name} · <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </address>
    ),
  },
  {
    id: "responsibility",
    label: "Projects",
    body: (
      <p>
        The project descriptions explain my role on each team. Product names, trademarks and
        screenshots belong to their respective owners.
      </p>
    ),
  },
  {
    id: "credits",
    label: "Credits",
    heading: "Credits and licenses",
    body: (
      <>
        <p>
          I adapted an existing portfolio design for this site. The{" "}
          <a
            href={`${repository}/blob/cd35c9ccde7faac5ad919b2935f4119a47ff533b/README.md#editing`}
            {...newTab}
          >
            original design credits
          </a>{" "}
          are in the project history. The avatar and activity chart come from my public GitHub
          profile.
        </p>
        <p>
          The <a href={repository} {...newTab}>source code</a> is available under the{" "}
          <a href={`${repository}/blob/master/LICENSE`} {...newTab}>GNU AGPL v3</a>. Bricolage
          Grotesque, Fraunces and Geist Mono are distributed with their{" "}
          <a href={`${repository}/tree/master/public/fonts`} {...newTab}>font licenses</a>.
        </p>
      </>
    ),
  },
  {
    id: "disclaimer",
    label: "External sites",
    body: <p>Project and social links open websites run by their respective operators.</p>,
  },
];

export default function LegalPage() {
  return (
    <DocumentPage
      title="Legal notice"
      label="Portfolio"
      updated="Last updated: 18 Dec 2026"
      sections={sections}
    />
  );
}
