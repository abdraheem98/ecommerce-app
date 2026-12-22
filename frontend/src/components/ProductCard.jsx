import { ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
export default function ProductCard({ product }) {
  const { add } = useCart();
  return <article className="product-card"><div className="product-image">{product.imageUrl ? <img src={product.imageUrl} alt={product.name}/> : <span>No image</span>}<span className="stock-tag">{product.stock > 0 ? 'In stock' : 'Sold out'}</span></div><div className="product-info"><small>{product.category?.name}</small><h3>{product.name}</h3><p>{product.description}</p><div className="product-bottom"><strong>₹{Number(product.price).toLocaleString('en-IN')}</strong><button disabled={product.stock < 1} onClick={() => add(product.id).catch(e => alert(e.response?.data?.message || 'Please sign in first'))}><ShoppingCart size={16}/> Add</button></div></div></article>;
}
