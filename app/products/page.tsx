import { supabase } from "@/lib/supabase"; 
ECHO is on.
export default async function ProductsPage() { 
  const { data: products } = await supabase 
    .from('products') 
    .select('*') 
    .limit(20); 
ECHO is on.
  return ( 
    <div className="container mx-auto px-4 py-8"> 
      <h1 className="text-3xl font-bold mb-6">All Products</h1> 
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6"> 
        {products?.map((product) =
          <div key={product.id} className="bg-white rounded-lg shadow p-4"> 
            <h2 className="text-xl font-semibold">{product.title}</h2> 
            <p className="text-gray-600 mt-2">{product.description?.slice(0, 100)}...</p> 
            <a href={`/products/${product.id}`} className="text-blue-600 mt-4 inline-block">View Product</a> 
          </div> 
        ))} 
      </div> 
    </div> 
  ); 
} 
