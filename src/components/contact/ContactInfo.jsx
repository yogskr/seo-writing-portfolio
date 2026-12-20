import { contactData } from "../../data";
import { SocialLinks } from "./SocialLinks";

const { title, email } = contactData.directContact;
const [emailTitle, socialTitle] = title;

export function EmailCard({ className = "" }) {
  return (
    <section className={`tile ${className}`}>
      <h2 className="eyebrow">{emailTitle}</h2>
      <a
        href={`mailto:${email}`}
        className="mt-2 inline-flex min-h-11 items-center text-lg font-semibold break-all text-accent underline-offset-4 hover:underline"
      >
        {email}
      </a>
    </section>
  );
}

export function SocialCard({ className = "" }) {
  return (
    <section className={`tile ${className}`}>
      <h2 className="eyebrow mb-3">{socialTitle}</h2>
      <SocialLinks linkClassName="bg-tile-raised hover:bg-frost hover:text-ink" />
    </section>
  );
}
