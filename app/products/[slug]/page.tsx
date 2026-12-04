import {notFound} from 'next/navigation';
import {db} from '../../../lib/db';
import {money} from '../../../lib/money';
import Add from '../../add';
export const dynamic='force-dynamic';
export default async function Product({params}:{params:Promise<{slug:string}>}) {const {slug}=await params; const p=await db.product.findUnique({where:{slug}}); if(!p||!p.active) notFound(); return <section className="container detail"><img src={p.image} alt=""/><div><p className="eyebrow">{p.sku}</p><h1>{p.name}</h1><p className="price">{money(p.pricePaise)}</p><p>{p.description}</p><p>{p.stockQuantity>0?`${p.stockQuantity} in stock`:'Out of stock'}</p><Add item={{id:p.id,slug:p.slug,name:p.name,pricePaise:p.pricePaise,stockQuantity:p.stockQuantity,quantity:1}}/><p>Ordering is currently unavailable.</p></div></section>;}
