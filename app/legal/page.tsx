import { profile } from "../../content/profile";
import { DocumentPage } from "../components/document";
import { newTab } from "../components/format";

export const metadata = {
  title: "Legal Notice",
  description: "Legal notice (Impressum) for yivani.dev.",
};

const address = (
  <address>
    {profile.name}
    <br />
    Address Coming Soon
  </address>
);

const sections = [
  {
    id: "information",
    label: "Information",
    heading: "Information pursuant to § 5 TMG",
    body: address,
  },
  {
    id: "contact",
    label: "Contact",
    body: (
      <p>
        Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
      </p>
    ),
  },
  {
    id: "responsibility",
    label: "Responsibility",
    heading: "Content responsibility",
    body: (
      <>
        <p>According to § 18 Abs. 2 MStV</p>
        {address}
      </>
    ),
  },
  {
    id: "credits",
    label: "Credits",
    body: (
      <>
        <h3>Profile picture</h3>
        <p>
          The profile picture used on this site is referenced from an archived source. Oldest known
          reference (approx. 8 years ago):{" "}
          <a href="https://pt.quizur.com/quiz/qual-tipo-fada-voce-e-pQ5" {...newTab}>
            Quizur Reference
          </a>
        </p>
        <h3>Design &amp; code</h3>
        <p>
          Designed and developed by Yivani. All original code and design concepts are protected.
        </p>
      </>
    ),
  },
  {
    id: "disclaimer",
    label: "Disclaimer",
    body: (
      <>
        <h3>Liability for content</h3>
        <p>
          The contents of our pages were created with the utmost care. However, we cannot guarantee
          the accuracy, completeness, or timeliness of the content.
        </p>
        <h3>Liability for links</h3>
        <p>
          Our offer contains links to external third-party websites. We have no influence on the
          content of these websites and therefore cannot assume any liability for these external
          contents.
        </p>
        <h3>Copyright</h3>
        <p>
          The contents and works on these pages are subject to German copyright law. Reproduction,
          processing, distribution, and any form of utilization beyond the scope of copyright law
          require the written consent of the respective author or creator.
        </p>
      </>
    ),
  },
];

export default function LegalPage() {
  return (
    <DocumentPage title="Legal notice" label="Impressum" updated="yivani.dev" sections={sections} />
  );
}
