import { contactData } from "../../data";
import { Icon } from "../icon/Icon";

export function SocialLinks({ linkClassName }) {
  return (
    <ul className="flex gap-2.5">
      {contactData.directContact.socialLinks.map((link) => (
        <li key={link.name}>
          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            title={link.name}
            className={`grid size-11.5 place-items-center rounded-[0.875rem] transition-colors ${linkClassName}`}
          >
            <Icon name={link.icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
