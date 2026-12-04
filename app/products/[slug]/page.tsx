import {notFound} from 'next/navigation';
import {db} from '../../../lib/db';
import {money} from '../../../lib/money';
import Add from '../../add';
import Link from 'next/link';
export const dynamic='force-dynamic';
export default async function Product({params}:{params:Promise<{slug:string}>}) {const {slug}=await params; const p=await db.product.findUnique({where:{slug}}); if(!p||!p.active) notFound(); return <section className="container"><Link className="back-link" href="/products">← Back to collection</Link><div className="detail"><div className="detail-image"><img src={p.image} alt=""/></div><div className="detail-copy"><p className="eyebrow">THE COLLECTION / {p.sku}</p><h1>{p.name}</h1><p className="price">{money(p.pricePaise)}</p><p className="detail-description">{p.description}</p><p className={p.stockQuantity>0?'stock':'stock unavailable'}>{p.stockQuantity>0?`${p.stockQuantity} in stock`:'Out of stock'}</p><Add item={{id:p.id,slug:p.slug,name:p.name,pricePaise:p.pricePaise,stockQuantity:p.stockQuantity,quantity:1}}/><p className="detail-note">Ordering is currently unavailable. Prices and availability will be confirmed at checkout.</p></div></div></section>;}
