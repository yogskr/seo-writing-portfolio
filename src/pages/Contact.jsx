import { useEffect } from "react";
import { ContactForm } from "../components/contact/ContactForm";
import { ContactInfo } from "../components/contact/ContactInfo";
import { contactData } from "../data";
import { PageHeader } from "../components/page-header/PageHeader";
import emailjs from "@emailjs/browser";

// EmailJS configuration, read from .env (see .env.example)
const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  toEmail: contactData.directContact.email,
};

export function Contact() {
  useEffect(() => {
    // Initialize EmailJS with public key
    emailjs.init(emailjsConfig.publicKey);
  }, []);

  return (
    <div className="flex flex-col gap-3 md:gap-4">
      <PageHeader
        title={contactData.header.title}
        description={contactData.header.description}
      />

      <div className="grid gap-3 md:grid-cols-3 md:gap-4">
        {/* Contact Form */}
        <section className="tile md:col-span-2">
          <h2 className="mb-5 text-2xl font-bold tracking-tight">
            {contactData.formFields.title}
          </h2>
          <ContactForm emailjsConfig={emailjsConfig} />
        </section>

        <div className="flex flex-col gap-3 md:gap-4">
          {/* Contact Info */}
          <ContactInfo contactData={contactData} />

          {/* Availability */}
          <section className="tile">
            <h2 className="eyebrow">{contactData.availability.title}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {contactData.availability.description.map((job) => (
                <li key={job.id} className="chip">
                  {job.name}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
