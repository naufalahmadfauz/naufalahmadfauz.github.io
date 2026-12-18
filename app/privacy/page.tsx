import { profile } from "../../content/profile";
import { DocumentPage } from "../components/document";
import { newTab } from "../components/format";
import { SiteLink } from "../components/navigation";

export const metadata = {
  title: "Privacy policy",
  description: `How ${profile.name}’s portfolio handles hosting, local preferences and email.`,
};

const sections = [
  {
    id: "introduction",
    label: "Introduction",
    body: (
      <p>
        You can browse this portfolio without an account. I don’t use analytics scripts, advertising
        cookies or contact forms. The fonts, GitHub avatar and contribution chart load from the same
        site as the pages.
      </p>
    ),
  },
  {
    id: "data",
    label: "Hosting",
    body: (
      <p>
        GitHub Pages hosts the site. GitHub logs and stores visitors’ IP addresses for security.
        See the{" "}
        <a
          href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement"
          {...newTab}
        >
          GitHub Privacy Statement
        </a>{" "}
        for details.
      </p>
    ),
  },
  {
    id: "storage",
    label: "Browser storage",
    body: (
      <p>
        When you switch between my avatar and monogram, the site saves your choice in your
        browser’s local storage under “portrait-mode”. It stays on your device. Clear the site’s
        data in your browser to reset it.
      </p>
    ),
  },
  {
    id: "links",
    label: "External links",
    body: (
      <p>
        When you follow a link to another website, its privacy policy applies. Email links open
        your email app. If you send a message, I receive your email address and what you include.
      </p>
    ),
  },
  {
    id: "copyright",
    label: "Site content",
    body: (
      <p>
        For credits and licenses, see the <SiteLink href="/legal#credits">legal notice</SiteLink>.
      </p>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    body: (
      <p>
        For privacy questions, email {profile.name} at{" "}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <DocumentPage
      title="Privacy policy"
      label="Portfolio"
      updated="Last updated: 18 Dec 2026"
      sections={sections}
    />
  );
}
