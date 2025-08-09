import Link from 'next/link'
export default function ProductShowcase({ category, reverse=false }) {
  return (
    <section className={`grid md:grid-cols-2 gap-8 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}>
      <div>
        <h2 className="text-2xl font-semibold mb-2">{category.name}</h2>
        <p className="text-neutral mb-6">{category.description}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {category.items.map((it, idx) => (
            <Link key={idx} href={`/product/${it.slug}`} className="block section-card overflow-hidden rounded-lg">
              <img src={it.image} className="w-full h-40 object-cover" alt={it.title} />
              <div className="p-4"><h3 className="font-medium">{it.title}</h3><p className="text-sm text-neutral mt-1">IDR {it.price?.toLocaleString ? it.price.toLocaleString() : ''}</p></div>
            </Link>
          ))}
        </div>
      </div>
      <div className="rounded-xl overflow-hidden"><img src={category.items[0].image} className="w-full h-72 object-cover" alt={category.name} /></div>
    </section>
  )
}
