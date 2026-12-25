import { BrowserRouter, Route, Routes } from 'react-router-dom';

import Header from './components/Header';
import Shop from './pages/Shop';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import './styles.css';

function Layout() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Header />

          <Routes>
            <Route path="/" element={<Shop />} />
            <Route path="/login" element={<Auth />} />
            <Route path="/register" element={<Auth mode="register" />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />

            <Route
              path="*"
              element={
                <main className="content-page">
                  <h1>Page not found</h1>
                </main>
              }
            />
          </Routes>

          <footer className="footer">
            <span>NORTHSTAR.</span>
            <span>Thoughtful essentials for everyday life.</span>
            <span>© 2026 Northstar Store</span>
          </footer>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default function App() {
  return <Layout />;
}