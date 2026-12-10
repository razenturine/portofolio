import type { Metadata } from "next";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="px-5 py-16 md:px-10">
      <h1 className="display text-[clamp(2.75rem,9vw,8rem)]">Let&rsquo;s create something meaningful.</h1>
      <p className="mt-8 max-w-xl text-lg text-mute">
        Open to new opportunities, creative collaborations, and interesting projects.
      </p>
      <div className="mt-12 max-w-md space-y-1">
        <a href={`mailto:${site.email}`} className="choice">Send an email</a>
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
      <div className="mt-10 space-y-1 text-mute">
        <p>{site.email}</p>
        <p>{site.location}</p>
      </div>
    </div>
  );
}
