import { ArrowLeft } from "lucide-react";
import { SiteLink } from "./navigation";

export function BackLink() {
  return (
    <SiteLink href="/" className="back mono">
      <ArrowLeft size={13} strokeWidth={1.75} aria-hidden="true" /> Back to Cirrus
    </SiteLink>
  );
}
