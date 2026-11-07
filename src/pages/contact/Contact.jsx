import { useEffect } from "react";
import { ContactForm } from "../../components/contact/ContactForm";
import { ContactInfo } from "../../components/contact/ContactInfo";
import { contactData } from "../../data";
import { PageHeader } from "../../components/page-header/PageHeader";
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
    <div className="lg:px-72 lg:py-16 lg:col-span-10 lg:row-span-10">
      <PageHeader
        title={contactData.header.title}
        description={contactData.header.description}
      />

      <div className="grid grid-cols-12 auto-rows-auto gap-y-4 gap-x-3 md:gap-8 p-4 md:p-8 md:pt-4">
        {/* Contact Info*/}
        <ContactInfo contactData={contactData} />

        {/* Contact Form*/}
        <div className="col-span-12 border-2 border-solid border-pollar-night-nord3 p-4 md:p-8 rounded-lg flex flex-col gap-4 md:gap-6 shadow-small">
          <h3 className="text-sm md:text-base lowercase font-cascadia-code text-pollar-night-nord0">
            {contactData.formFields.title}
          </h3>
          <ContactForm emailjsConfig={emailjsConfig} />
        </div>

        {/* Availability */}
        <div className="col-span-12 flex flex-col p-4 gap-4 md:gap-6 border-2 border-solid border-pollar-night-nord3 rounded-lg shadow-small bg-frost-nord8">
          <h3 className="lowercase text-sm md:text-base font-cascadia-code">
            {contactData.availability.title}
          </h3>
          <ul className="lowercase flex flex-wrap gap-2 md:gap-6">
            {contactData.availability.description.map((job) => (
              <li
                key={job.id}
                className="border-2 border-solid border-pollar-night-nord0 font-jetbrains-mono px-2 py-1 md:px-4 md:py-2 rounded-md md:text-lg"
              >
                {job.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
