/**
 * Site-wide details, shared by the page, the metadata, robots.txt, the sitemap, the web app
 * manifest and the structured data.
 *
 * The address comes from NEXT_PUBLIC_SITE_URL when it is set (set it in Vercel once you have a
 * domain). Until then Vercel's own production address is used.
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Gridvanta",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelUrl ? `https://${vercelUrl}` : "http://localhost:3000"),
  title: "Gridvanta | AI Inspection for Power, Pipelines & Geothermal",
  description:
    "Gridvanta turns drone and sensor footage of power lines, pipelines and geothermal sites into a ranked list of what to fix first, and trains new inspectors in VR on real defects.",
  email: "hello@gridvanta.com",
  phone: "+234 816 835 0254",
  phoneHref: "tel:+2348168350254",
  address: "3 Agede Street, Port Harcourt 500262, Nigeria",
  themeColor: { light: "#f6f4ea", dark: "#0d1210" },
};

/** Organization, WebSite and SoftwareApplication structured data (schema.org). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/icon-512.png`,
      description: site.description,
      email: site.email,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "3 Agede Street",
        addressLocality: "Port Harcourt",
        postalCode: "500262",
        addressCountry: "NG",
      },
      founder: { "@type": "Person", name: "Cynthia Uba", jobTitle: "Founder & CEO" },
      employee: [
        { "@type": "Person", name: "Obed Aboje", jobTitle: "CTO & Lead Developer" },
        { "@type": "Person", name: "Paul Okpe", jobTitle: "Head of Product & Operations" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${site.url}/#app`,
      name: site.name,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description: site.description,
      publisher: { "@id": `${site.url}/#organization` },
    },
  ],
};

/** The structured data as a string that is safe to place inside a script tag. */
export const jsonLdHtml = JSON.stringify(jsonLd).replace(/</g, "\\u003c");
