import type { Metadata } from "next";
import PageShell, { StaggerPanel } from "@/components/PageShell";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <PageShell
      title="Let’s create something meaningful."
      sectionCode="04 // LINK"
      currentPath="/contact"
    >
      <div className="max-w-3xl space-y-10">
        <StaggerPanel index={0}>
          <p className="max-w-xl text-lg leading-relaxed text-mute">
            Open to new opportunities, creative collaborations, and interesting projects.
          </p>
        </StaggerPanel>

        <StaggerPanel index={1}>
          <div className="max-w-md space-y-1">
            <a href={`mailto:${site.email}`} className="choice">
              Send an email
            </a>
            {site.linkedin && (
              <a href={site.linkedin} className="choice" target="_blank" rel="noreferrer">
                Connect on LinkedIn
              </a>
            )}
            {site.instagram && (
              <a href={site.instagram} className="choice" target="_blank" rel="noreferrer">
                Instagram ({site.instagramHandle})
              </a>
            )}
          </div>
        </StaggerPanel>

        <StaggerPanel index={2}>
          <div className="space-y-1 border-l-4 border-ice bg-navy p-5 text-mute">
            <p className="font-semibold text-ivory">{site.email}</p>
            <p>{site.location}</p>
          </div>
        </StaggerPanel>
      </div>
    </PageShell>
  );
}
