import { supabase } from "@/lib/supabase"
import { notFound } from "next/navigation"
import Link from "next/link"

export default async function ProductDetail({ 
  params 
}: { 
  params: Promise<{ id: string }>
}) {
  // Await the params promise first
  const { id } = await params;
  
  // Fetch product data
  const { data: product, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single()

  if (error || !product) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Back button */}
        <div className="mb-8">
          <Link
            href="/products"
            className="text-[#e26139] hover:text-[#d4532e] transition-colors inline-flex items-center gap-2"
          >
            ← B← Back to All Products
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Column */}
          <div className="bg-[#463737] rounded-xl p-6">
            {product.image_url ? (
              <img
                src={product.image_url}
                alt={product.title}
                className="w-full h-auto rounded-lg max-h-[500px] object-contain"
              />
            ) : (
              <div className="h-[400px] flex items-center justify-center rounded-lg bg-[#5a4848]">
                <span className="text-[#FDEDD6]/50 text-lg">No Image Available</span>
              </div>
            )}
          </div>

          {/* Details Column */}
          <div className="space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold">{product.title}</h1>
            
            {product.description && (
              <div className="bg-[#463737] rounded-xl p-6">
                <h2 className="text-2xl font-semibold mb-4">Description</h2>
                <p className="text-[#FDEDD6]/90 leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Product Info */}
            <div className="bg-[#463737] rounded-xl p-6">
              <h2 className="text-2xl font-semibold mb-4">Product Information</h2>
              
              <div className="space-y-4">
                {product.hair_type && (
                  <div className="flex justify-between items-center border-b border-[#5a4848] pb-3">
                    <span className="font-medium">Hair Type:</span>
                    <span className="text-[#FDEDD6]/90">{product.hair_type}</span>
                  </div>
                )}

                {product.brand_id && (
                  <div className="flex justify-between items-center border-b border-[#5a4848] pb-3">
                    <span className="font-medium">Brand ID:</span>
                    <span className="text-[#FDEDD6]/90">{product.brand_id}</span>
                  </div>
                )}

                {product.category_id && (
                  <div className="flex justify-between items-center border-b border-[#5a4848] pb-3">
                    <span className="font-medium">Category ID:</span>
                    <span className="text-[#FDEDD6]/90">{product.category_id}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Affiliate Links */}
            {product.affiliate_links && product.affiliate_links.length > 0 && (
              <div className="bg-[#463737] rounded-xl p-6">
                <h2 className="text-2xl font-semibold mb-4">Where to Buy</h2>
                <div className="flex flex-wrap gap-3">
                  {product.affiliate_links.map((link: string, index: number) => (
                    <a
                      key={index}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#e26139] hover:bg-[#d4532e] text-white font-medium py-3 px-6 rounded-lg transition-colors"
                    >
                      Buy Now
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}



