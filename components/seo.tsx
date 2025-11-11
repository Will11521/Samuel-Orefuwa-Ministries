import React from "react";

type SeoProps = {
  jsonLd?: Array<Record<string, unknown>>;
};

export function Seo({ jsonLd = [] }: SeoProps) {
  if (!jsonLd.length) return null;

  return (
    <>
      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}
