import './style.css';
import Link from 'next/link';
import { CartProvider } from './store';
export const metadata = { title:'BrainUp Labs Store', description:'Thoughtful learning through play.' };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><body><CartProvider><div className="notice">Ordering is currently unavailable. Explore our sample collection.</div><header><Link className="brand" href="/">BrainUp <span>Labs</span></Link><nav aria-label="Main navigation"><Link href="/products">Shop</Link><Link href="/cart">Cart</Link></nav></header><main>{children}</main><footer>BrainUp Labs · Learning begins with curiosity</footer></CartProvider></body></html>; }
