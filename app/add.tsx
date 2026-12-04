'use client';
import {useCart,Item} from './store';
export default function Add({item}:{item:Item}) {const {add,ready,items}=useCart(); const quantity=items.find(x=>x.id===item.id)?.quantity ?? 0; return <div className="add-action"><button disabled={!ready || item.stockQuantity<1 || quantity>=item.stockQuantity} onClick={()=>add(item)}>{item.stockQuantity<1?'Out of stock':quantity>=item.stockQuantity?'Maximum in cart':'Add to cart  +'}</button><p aria-live="polite">{quantity>0?`${quantity} in your cart`:''}</p></div>;}
