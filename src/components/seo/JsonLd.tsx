/**
 * Renders a single JSON-LD <script> with an @graph so each page emits one
 * coherent block. `<` is escaped to prevent breaking out of the script tag.
 */
export function JsonLd({ graph }: { graph: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": graph };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
