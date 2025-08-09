import ProductShowcase from '../components/ProductShowcase'
import { getMock } from '../lib/mock'
export default async function Home(){
  const data = await getMock()
  return (
    <div className="space-y-12">
      <section className="grid md:grid-cols-2 gap-6 section-card p-8 items-center">
        <div>
          <h1 className="text-4xl font-bold mb-4">Curated fashion for every season</h1>
          <p className="text-neutral mb-6">Browse latest collections and handpicked favourites. High-quality materials, thoughtful design, and sustainable sourcing where possible.</p>
        </div>
        <div className="flex justify-center"><img src="/images/hero/hero.jpg" className="w-full max-w-md" alt="hero" /></div>
      </section>
      <section className="grid md:grid-cols-3 gap-6">
        {data.banners.map((b,i)=>(<div key={i} className="section-card overflow-hidden"><img src={b.image} className="w-full h-48 object-cover" alt={'banner-'+i} /></div>))}
      </section>
      {data.categories.map((c,idx)=>(<ProductShowcase key={idx} category={c} reverse={idx%2===1} />))}
      <section className="grid md:grid-cols-2 gap-6">
        {data.promotions.map((p,i)=>(<div key={i} className="section-card overflow-hidden"><img src={p.image} className="w-full h-56 object-cover" alt={'promo-'+i} /></div>))}
      </section>
      <section className="grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-2xl font-semibold mb-4">Latest Products</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {data.newProducts.slice(0,9).map((n,i)=>(<div key={i} className="section-card overflow-hidden"><img src={n.image} className="w-full h-48 object-cover" alt={n.title} /><div className="p-3"><h3 className="font-medium">{n.title}</h3></div></div>))}
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">Most Favourite</h2>
          <div className="space-y-3">{data.favourites.slice(0,9).map((f,i)=>(<div key={i} className="flex items-center gap-4 section-card p-3"><img src={f.image} className="w-28 h-20 object-cover rounded" alt={f.title} /><div><h4 className="font-medium">{f.title}</h4></div></div>))}</div>
        </div>
      </section>
    </div>
  )
}
