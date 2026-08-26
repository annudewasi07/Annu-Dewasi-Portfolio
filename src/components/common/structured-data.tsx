import { BASE_URL, OG_IMAGE } from "@/lib/constants";

export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Annu Dewasi",
    url: BASE_URL,
    image: OG_IMAGE,
    description:
      "Professional web developer and designer specializing in modern web technologies and creative digital solutions.",
    jobTitle: "Java Developer • AI Enthusiast • Full Stack Learner",
    sameAs: [
      // Add your social media profiles
      "https://github.com/annudewasi07",
      "https://linkedin.com/in/annudewasi",
      "https://leetcode.com/AnnuDewasi",
    ],
    knowsAbout: [
      "Java Development",
      "Artificial Intelligence",
      "Full Stack Development",
      "Next.js",
      "React",
      "TypeScript",
      "Backend Development",
    ],
  };

  const websiteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Annu Dewasi Portfolio",
    url: BASE_URL,
    description:
      "Professional portfolio showcasing web development, design, and digital solutions.",
    author: {
      "@type": "Person",
      name: "Annu Dewasi",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${BASE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const organizationStructuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Annu Dewasi",
    image: `${BASE_URL}/md-red-logo.svg`,
    "@id": BASE_URL,
    url: BASE_URL,
    telephone: "",
    address: {
      "@type": "PostalAddress",
      streetAddress: "",
      addressLocality: "",
      postalCode: "",
      addressCountry: "",
    },
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "18:00",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteStructuredData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationStructuredData),
        }}
      />
    </>
  );
}
