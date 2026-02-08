import {
  siteConfig,
  barberProfiles,
  contactInfo,
  services,
} from "@/config/site";

export default function Schema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": `${siteConfig.url}/#business`,
        name: siteConfig.name,
        image: `${siteConfig.url}/images/shop-interior.jpg`, // Placeholder
        description: siteConfig.description,
        url: siteConfig.url,
        telephone: contactInfo.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: contactInfo.address.split(",")[0],
          addressLocality: contactInfo.address.split(",")[1]?.trim(),
          addressRegion: "CA", // Placeholder, needs config update if specific region needed
          postalCode: "90000", // Placeholder
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 34.0522, // Placeholder
          longitude: -118.2437, // Placeholder
        },
        priceRange: "$$",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            close: "18:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Saturday",
            opens: "10:00",
            close: "16:00",
          },
        ],
        sameAs: [
          // Using first barber's social for business for now, or could be empty if business has own
          barberProfiles[0].social.instagram,
          barberProfiles[0].social.facebook,
          barberProfiles[0].social.twitter,
        ],
      },
      ...barberProfiles.map((profile, index) => ({
        "@type": "Person",
        "@id": `${siteConfig.url}/#person-${index}`,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.bio,
        worksFor: {
          "@id": `${siteConfig.url}/#business`,
        },
        sameAs: [
          profile.social.instagram,
          profile.social.facebook,
          profile.social.twitter,
        ],
      })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
