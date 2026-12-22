import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api from '../api/client';
import { useAuth } from './AuthContext';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const refresh = async () => { if (!localStorage.getItem('ecom_token')) { setItems([]); setTotal(0); return; } const { data } = await api.get('/cart'); setItems(data.items); setTotal(data.total); };
  useEffect(() => { refresh().catch(() => { setItems([]); setTotal(0); }); }, [user]);
  const add = async (productId, quantity = 1) => { await api.post('/cart', { productId, quantity }); await refresh(); };
  const update = async (itemId, quantity) => { await api.patch(`/cart/${itemId}`, { quantity }); await refresh(); };
  const remove = async (itemId) => { await api.delete(`/cart/${itemId}`); await refresh(); };
  const value = useMemo(() => ({ items, total, refresh, add, update, remove, count: items.reduce((sum, item) => sum + item.quantity, 0) }), [items, total]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export const useCart = () => useContext(CartContext);
