import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useCart } from '../context/CartContext';
export default function Checkout() {
  const { items, total, refresh } = useCart(); const navigate = useNavigate(); const [shippingAddress, setShippingAddress] = useState(''); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async e => { e.preventDefault(); setBusy(true); setError(''); try { await api.post('/orders/checkout', { shippingAddress }); await refresh(); navigate('/orders'); } catch (err) { setError(err.response?.data?.message || 'Checkout failed'); } finally { setBusy(false); } };
  return <main className="content-page narrow-page"><div className="page-title"><span className="eyebrow">ALMOST THERE</span><h1>Checkout</h1></div>{!items.length ? <p>Your cart is empty.</p> : <form className="checkout-card" onSubmit={submit}><label>Shipping address<textarea value={shippingAddress} onChange={e => setShippingAddress(e.target.value)} required minLength="10" placeholder="House number, street, city, state, PIN code" rows="4"/></label><div className="checkout-total"><span>Order total</span><strong>₹{total.toLocaleString('en-IN')}</strong></div>{error && <p className="form-error">{error}</p>}<button className="primary-button" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button><small className="muted">Demo checkout: no payment is collected.</small></form>}</main>;
}
