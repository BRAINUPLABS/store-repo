'use client';
import {createContext,useContext,useEffect,useState} from 'react';
export type Item = {id:string; slug:string; name:string; pricePaise:number; stockQuantity:number; quantity:number};
type Cart = {items:Item[]; ready:boolean; add:(item:Item)=>void; setQuantity:(id:string,n:number)=>void};
const Context = createContext<Cart | null>(null);
export function CartProvider({children}:{children:React.ReactNode}) {
 const [items,setItems]=useState<Item[]>([]); const [ready,setReady]=useState(false);
 useEffect(()=>{try {const raw=JSON.parse(localStorage.getItem('brainup-cart') || '[]'); if(Array.isArray(raw)) setItems(raw.filter((x:Item)=>x && typeof x.id==='string' && typeof x.slug==='string' && typeof x.name==='string' && Number.isSafeInteger(x.pricePaise) && x.pricePaise>=0 && Number.isSafeInteger(x.stockQuantity) && x.stockQuantity>0 && Number.isSafeInteger(x.quantity) && x.quantity>0 && x.quantity<=x.stockQuantity));} catch {} setReady(true);},[]);
 useEffect(()=>{if(ready) {try {localStorage.setItem('brainup-cart',JSON.stringify(items));} catch {}}},[items,ready]);
 const add=(item:Item)=>setItems(old=>{const found=old.find(x=>x.id===item.id); return found ? old.map(x=>x.id===item.id?{...item,quantity:Math.min(found.quantity+1,item.stockQuantity)}:x) : [...old,item];});
 const setQuantity=(id:string,n:number)=>setItems(old=>old.flatMap(x=>x.id!==id?[x]:n<=0?[]:[{...x,quantity:Math.min(n,x.stockQuantity)}]));
 return <Context.Provider value={{items,ready,add,setQuantity}}>{children}</Context.Provider>;
}
export function useCart(){const cart=useContext(Context); if(!cart) throw Error('Missing cart provider'); return cart;}
