import { supabase } from "@/lib/supabase"
import Link from "next/link"

export default async function ProductsPage() {
  const { data: products, error } = await supabase
    .from('products')
    .select('id, title, description, image_url')
    .limit(20)

  if (error) {
    console.error('Error fetching products:', error)
    return <div>Error loading products</div>
  }

  return (
    <div className="min-h-screen bg-[#271d1d] text-[#FDEDD6]">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold mb-8">All Products</h1>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product.id} className="bg-[#463737] rounded-lg p-6 hover:bg-[#5a4848] transition-colors">
                <h2 className="text-xl font-semibold mb-3">{product.title}</h2>
                <p className="text-[#FDEDD6]/70 mb-4 line-clamp-3">
                  {product.description || 'No description available'}
                </p>
                <Link
                  href={`/products/${product.id}`}
                  className="inline-block bg-[#e26139] hover:bg-[#d4532e] text-white font-medium py-2 px-4 rounded transition-colors"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-[#FDEDD6]/70">No products found</p>
          </div>
        )}
      </div>
    </div>
  )
}