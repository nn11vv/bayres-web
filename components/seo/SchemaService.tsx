import { SITE } from "@/lib/constants";

type Props = {
  serviceName: string;
  description: string;
  /** Absolute URL of the service page (from servicePath). */
  url: string;
};

export default function SchemaService({
  serviceName,
  description,
  url,
}: Props) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: serviceName,
    description,
    serviceType: serviceName,
    url,
    areaServed: {
      "@type": "State",
      name: "Alicante",
    },
    provider: {
      "@id": `${SITE.domain}/#business`,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
