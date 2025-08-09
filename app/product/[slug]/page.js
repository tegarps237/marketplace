import { getProductBySlug } from '../../../lib/mock'
export default async function ProductPage({ params }) {
  const { slug } = params
  const product = await getProductBySlug(slug)
  if (!product) return <div>Product not found</div>
  return (
    <div className="grid md:grid-cols-2 gap-8">
      <div className="rounded-xl overflow-hidden"><img src={product.image} className="w-full h-96 object-cover" alt={product.title} /></div>
      <div>
        <h1 className="text-2xl font-semibold mb-2">{product.title}</h1>
        <p className="text-accent font-bold text-2xl mb-3">IDR {product.price.toLocaleString()}</p>
        <p className="text-neutral mb-4">{product.description}</p>
        <div className="mb-4">
          <h4 className="font-medium">Details</h4>
          <ul className="list-disc pl-5 text-sm text-neutral">
            <li><strong>SKU:</strong> {product.sku}</li>
            <li><strong>Materials:</strong> {product.materials}</li>
            <li><strong>Available sizes:</strong> {product.sizes.join(', ')}</li>
            <li><strong>Available colors:</strong> {product.colors.join(', ')}</li>
            <li><strong>Care:</strong> {product.care}</li>
            <li><strong>Weight:</strong> {product.weight}</li>
            <li><strong>Dimensions:</strong> {product.dimensions}</li>
            <li><strong>Stock:</strong> {product.stock}</li>
          </ul>
        </div>
        <div className="flex gap-3">
          <a href="/checkout" className="px-4 py-3 rounded bg-accent text-white">Buy now</a>
          <button className="px-4 py-3 rounded border">Add to cart</button>
        </div>
      </div>
    </div>
  )
}
