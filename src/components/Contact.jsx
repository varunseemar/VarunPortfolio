import Reveal from "./Reveal.jsx";
import { profile } from "../data/profile.js";

const socialIcons = {
  github: (
    <path d="M12 2C6.5 2 2 6.6 2 12.3c0 4.5 2.9 8.3 6.8 9.7.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.4-3.4-1.4-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.3-1.1.6-1.4-2.2-.3-4.5-1.1-4.5-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .8-.3 2.7 1a9.3 9.3 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.5 5 .3.3.6.9.6 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 22 12.3C22 6.6 17.5 2 12 2z" />
  ),
  linkedin: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V21H9z" />
  ),
  twitter: (
    <path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.4 11.4 0 0 1 3.8 4.6a4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.8-.5a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.6 11.3 11.3 0 0 0 8.2 20c7.4 0 11.5-6.2 11.5-11.5v-.5c.8-.6 1.5-1.3 2-2.1z" />
  ),
};

const mailIcon = (
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </>
);
const phoneIcon = (
  <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
);

const isReal = (url) => url && !/your-handle|your-username|example\.com/.test(url);

export default function Contact() {
  const socials = Object.entries(profile.socials).filter(([, v]) => isReal(v));
  const telHref = profile.phone ? `tel:${profile.phone.replace(/[^+\d]/g, "")}` : "";

  return (
    <section id="contact" className="section text-center">
      <Reveal>
        <p className="eyebrow mb-4">// contact</p>
        <h2 className="font-display text-4xl font-bold sm:text-5xl">Let's build something.</h2>
        <p className="mx-auto mt-4 max-w-md text-muted">
          Open to roles and collaboration. Reach me directly — I reply fast.
        </p>

        {/* Email + phone — primary contact rows */}
        <div className="mx-auto mt-10 flex max-w-xl flex-col gap-4 sm:flex-row sm:justify-center">
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center justify-center gap-3 rounded-2xl border border-border bg-surface px-6 py-4 transition-colors hover:border-primary/60"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                {mailIcon}
              </svg>
              <span className="font-mono text-sm sm:text-base">{profile.email}</span>
            </a>
          )}
          {profile.phone && (
            <a
              href={telHref}
              className="group flex items-center justify-center gap-3 rounded-2xl border border-border bg-surface px-6 py-4 transition-colors hover:border-primary/60"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                {phoneIcon}
              </svg>
              <span className="font-mono text-sm sm:text-base">{profile.phone}</span>
            </a>
          )}
        </div>

        {/* GitHub + LinkedIn — social icons */}
        {socials.length > 0 && (
          <div className="mt-8 flex justify-center gap-4">
            {socials.map(([key, url]) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noreferrer"
                aria-label={key}
                className="grid h-12 w-12 place-items-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-primary hover:text-primary"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  {socialIcons[key]}
                </svg>
              </a>
            ))}
          </div>
        )}

        {profile.location && (
          <p className="mt-8 font-mono text-sm text-muted">{profile.location}</p>
        )}
      </Reveal>
    </section>
  );
}
