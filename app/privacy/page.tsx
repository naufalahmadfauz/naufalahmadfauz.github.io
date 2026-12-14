import { profile } from "../../content/profile";
import { DocumentPage } from "../components/document";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for yivani.dev.",
};

const sections = [
  {
    id: "introduction",
    label: "Introduction",
    body: (
      <p>
        I, {profile.name}, place great importance on protecting your data and preserving your
        privacy. This policy informs you about the data processed on this website and explains how I
        safeguard your rights.
      </p>
    ),
  },
  {
    id: "data",
    label: "Data collected",
    heading: "Data collected – website",
    body: (
      <>
        <p>
          This website does not collect any personal data by default – there is neither a contact
          form nor any other input fields where you would need to provide data.
        </p>
        <ul>
          <li>
            <strong>Server log files:</strong> As with most websites, technical information (such as
            access times, browser versions, etc.) is automatically recorded in an anonymized form to
            ensure the stability and security of the site.
          </li>
          <li>
            <strong>Analytics:</strong> Anonymous usage data is collected for statistical purposes.
            No person-related tracking is performed, and no cookies are set for this tracking.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "links",
    label: "External links",
    body: (
      <p>
        My website may contain external links to third-party sites (e.g., social media platforms). I
        am not responsible for the data protection practices or content of these sites.
      </p>
    ),
  },
  {
    id: "copyright",
    label: "Copyright",
    heading: "Content & copyright",
    body: (
      <p>
        All content on this website – including texts, images, graphics, and other media – is
        copyright protected. Any unauthorized use, reproduction, or distribution of this content is
        prohibited. I reserve all rights to my content.
      </p>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    body: (
      <>
        <p>
          If you have any questions regarding data protection or the use of content, please contact
          me at:
        </p>
        <address>
          {profile.name}
          <br />
          Email: <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </address>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <DocumentPage
      title="Privacy policy"
      label="Datenschutz"
      updated="Last updated: Apr 6, 2026"
      sections={sections}
    />
  );
}
