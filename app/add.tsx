'use client';
import {useCart,Item} from './store';
export default function Add({item}:{item:Item}) {const {add,ready}=useCart(); return <button disabled={!ready || item.stockQuantity<1} onClick={()=>add(item)}>{item.stockQuantity<1?'Out of stock':'Add to cart'}</button>;}
