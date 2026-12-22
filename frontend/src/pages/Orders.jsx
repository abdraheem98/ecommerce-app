import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
export default function Orders() {
  const { user } = useAuth(); const [orders, setOrders] = useState([]); const [error, setError] = useState('');
  useEffect(() => { if (user) api.get('/orders').then(r => setOrders(r.data.orders)).catch(() => setError('Unable to load orders')); }, [user]);
  if (!user) return <main className="content-page"><p>Please <Link to="/login">sign in</Link> to view your orders.</p></main>;
  return <main className="content-page"><div className="page-title"><span className="eyebrow">PURCHASE HISTORY</span><h1>My orders</h1></div>{error && <p className="form-error">{error}</p>}{!orders.length && !error ? <div className="empty-state"><h2>No orders yet</h2><Link to="/" className="primary-button inline-button">Explore products</Link></div> : <div className="orders-list">{orders.map(order => <article className="order-card" key={order.id}><div className="order-head"><div><small>ORDER PLACED</small><p>{new Date(order.createdAt).toLocaleDateString()}</p></div><div><small>ORDER TOTAL</small><p>₹{Number(order.totalAmount).toLocaleString('en-IN')}</p></div><span className={`status status-${order.status.toLowerCase()}`}>{order.status}</span></div><div className="order-items">{order.items.map(item => <p key={item.id}>{item.product.name} <span>× {item.quantity}</span></p>)}</div></article>)}</div>}</main>;
}
