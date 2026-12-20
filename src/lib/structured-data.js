import { contactData, heroData, homeData, resumeData, siteData } from "../data";
import { toAbsoluteUrl } from "./urls";

const LANGUAGE = "en";

/** Wraps schema.org nodes in one JSON-LD document. */
export function createGraph(nodes) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function createWebsite(site) {
  return {
    "@type": "WebSite",
    "@id": toAbsoluteUrl("/#website", site),
    url: toAbsoluteUrl("/", site),
    name: siteData.name,
    inLanguage: LANGUAGE,
    publisher: getPersonReference(site),
  };
}

export function createPerson(site) {
  return {
    ...getPersonReference(site),
    "@type": "Person",
    name: heroData.author,
    alternateName: siteData.name,
    jobTitle: siteData.role,
    url: toAbsoluteUrl("/", site),
    image: toAbsoluteUrl(heroData.image, site),
    address: {
      "@type": "PostalAddress",
      addressLocality: siteData.locality,
      addressCountry: siteData.countryCode,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: resumeData.education.school,
    },
    knowsAbout: [...siteData.expertise, ...homeData.about.niches],
    sameAs: contactData.directContact.socialLinks.map((link) => link.url),
  };
}

/** `type` is a schema.org WebPage type, such as "ContactPage". */
export function createWebPage({ type, url, title, description, site }) {
  return {
    "@type": type,
    "@id": url,
    url,
    name: title,
    description,
    inLanguage: LANGUAGE,
    isPartOf: { "@id": toAbsoluteUrl("/#website", site) },
    ...(type === "ProfilePage" && { mainEntity: getPersonReference(site) }),
  };
}

export function createBlogPosting({ post, url, site }) {
  const { title, description, publishedDate, updatedDate } = post.data;

  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: title,
    description,
    datePublished: publishedDate?.toISOString(),
    dateModified: (updatedDate ?? publishedDate)?.toISOString(),
    inLanguage: LANGUAGE,
    image: toAbsoluteUrl(heroData.image, site),
    mainEntityOfPage: url,
    author: getPersonReference(site),
    publisher: getPersonReference(site),
  };
}

/** `crumbs` is a list of { name, path }, from Home to the current page. */
export function createBreadcrumbs(crumbs, site) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: toAbsoluteUrl(path, site),
    })),
  };
}

function getPersonReference(site) {
  return { "@id": toAbsoluteUrl("/#person", site) };
}
