interface PersonJsonLdProps {
  name: string;
  jobTitle: string;
  url: string;
  sameAs: string[];
}

/** schema.org Person data so search engines can identify the owner of the site. */
export function PersonJsonLd({ name, jobTitle, url, sameAs }: PersonJsonLdProps) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    jobTitle,
    url,
    sameAs,
  }).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
