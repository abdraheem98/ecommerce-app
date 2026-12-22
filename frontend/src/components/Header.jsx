import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, LogOut, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
export default function Header() {
  const { user, logout } = useAuth(); const { count } = useCart();
  return <header className="header"><Link to="/" className="brand">NORTHSTAR<span>.</span></Link><nav><NavLink to="/">Shop</NavLink><NavLink to="/orders">My orders</NavLink></nav><div className="header-actions"><Link className="cart-link" to="/cart"><ShoppingBag size={19}/> Cart <b>{count}</b></Link>{user ? <><span className="welcome"><UserRound size={16}/> {user.name}</span><button className="icon-button" title="Logout" onClick={logout}><LogOut size={18}/></button></> : <Link className="login-link" to="/login">Sign in</Link>}</div></header>;
}
