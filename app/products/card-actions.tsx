'use client';

import { useCart, type Item } from '../store';

export default function CardActions({ item }: { item: Item }) {
  const { add, items, ready } = useCart();
  const quantity = items.find(product => product.id === item.id)?.quantity ?? 0;
  const unavailable = item.stockQuantity < 1;
  const full = quantity >= item.stockQuantity;

  return <div className="card-actions">
    <div className="card-buttons">
      <button type="button" disabled={!ready || unavailable || full} onClick={() => add(item)} aria-label={`Add ${item.name} to cart`}>
        {unavailable ? 'Out of stock' : full ? 'Max in cart' : 'Add to Cart'}
      </button>
      <button type="button" className="buy-button" disabled aria-label={`Buy ${item.name} now — ordering is currently unavailable`}>Buy Now</button>
    </div>
    <p className="card-feedback" aria-live="polite">{quantity > 0 ? `${quantity} in your cart` : ''}</p>
  </div>;
}
