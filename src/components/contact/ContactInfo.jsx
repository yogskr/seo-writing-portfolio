import { SocialLinks } from "./SocialLinks";

export function ContactInfo({ contactData }) {
  const [emailTitle, socialTitle] = contactData.directContact.title;

  return (
    <>
      {/* email */}
      <section className="tile">
        <h2 className="eyebrow">{emailTitle}</h2>
        <a
          href={`mailto:${contactData.directContact.email}`}
          className="mt-2 inline-flex min-h-11 items-center text-lg font-semibold break-all text-accent underline-offset-4 hover:underline"
        >
          {contactData.directContact.email}
        </a>
      </section>

      {/* social media */}
      <section className="tile">
        <h2 className="eyebrow mb-3">{socialTitle}</h2>
        <SocialLinks linkClassName="bg-tile-raised hover:bg-frost hover:text-ink" />
      </section>
    </>
  );
}
