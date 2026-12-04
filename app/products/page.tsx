import Link from 'next/link';
import {db} from '../../lib/db';
import {money} from '../../lib/money';
export const dynamic = 'force-dynamic';
export default async function Products(){const products=await db.product.findMany({where:{active:true},orderBy:{name:'asc'}}); return <section className="container"><p className="eyebrow">THE COLLECTION</p><h1>Made for curious minds.</h1><p>These are sample products. Ordering is not yet available.</p><div className="grid">{products.map(p=><Link className="card" href={'/products/'+p.slug} key={p.id}><img src={p.image} alt=""/><div><small>{p.stockQuantity>0?`${p.stockQuantity} in stock`:'Out of stock'}</small><h2>{p.name}</h2><p>{money(p.pricePaise)}</p></div></Link>)}</div>{!products.length&&<p>No products available yet.</p>}</section>}
