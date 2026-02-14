export default function ProductSchema({ product }: { product: any }) {
  const schema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.title,
    "image": product.display_image_url || "",
    "description": product.description || product.title,
    "brand": {
      "@type": "Brand",
      "name": product.brand_name || ""
    }
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
