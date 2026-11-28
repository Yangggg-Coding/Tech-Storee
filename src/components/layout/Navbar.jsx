import { useEffect, useState } from "react";
import { Link, NavLink, useSearchParams } from "react-router-dom";
import { Heart, ShoppingBag, ArrowUpRight } from "lucide-react";
import "../../styles/navbar.css";
import useCart from "../../hooks/useCart";
import SearchBar from "../shop/SearchBar";
import {
  getTradeCredit,
  TRADE_CREDIT_CHANGE_EVENT,
} from "../../utils/trade";
export default function Navbar() {
  const [cart] = useCart();
  const [tradeCredit, setTradeCredit] = useState(getTradeCredit);
  const departments = [
    { name: "Shop all", to: "/shop" },
    { name: "Computers", to: "/shop?category=computers" },
    { name: "Phones & tablets", to: "/shop?category=phones" },
    { name: "Audio", to: "/shop?category=audio" },
    { name: "Gaming", to: "/shop?category=gaming" },
    { name: "Smart home", to: "/shop?category=smart-home" },
    { name: "Accessories", to: "/shop?category=accessories" },
  ];
  const cartQuantity =
    cart.reduce((total, item) => total + item.quantity, 0) +
    (tradeCredit ? 1 : 0);

  const [searchParams] = useSearchParams();
  const q = searchParams.get("q") || "";

  useEffect(() => {
    function updateTradeCredit() {
      setTradeCredit(getTradeCredit());
    }

    window.addEventListener(TRADE_CREDIT_CHANGE_EVENT, updateTradeCredit);
    return () =>
      window.removeEventListener(TRADE_CREDIT_CHANGE_EVENT, updateTradeCredit);
  }, []);

  return (
    <header className="navbar">
      <div className="navbar_main">
        <Link to="/" className="navbar_brand">
          volt<span>.</span>
        </Link>

        <SearchBar key={q} initial={q} />

        <div className="navbar_tools">
          <button className="navbar_tool heart-icon" aria-label="Wishlist">
            <Link to="/wishlist">
              <Heart size={20} />
            </Link>
          </button>
          <Link to="/cart" className="navbar_tool" aria-label="Cart">
            <ShoppingBag size={20} />
            <span className="navbar_count">{cartQuantity}</span>
          </Link>
        </div>
      </div>

      <nav className="navbar_categories">
        <ul className="navbar_departments">
          {departments.map((d) => (
            <li key={d.name}>
              <NavLink to={d.to}>{d.name}</NavLink>
            </li>
          ))}
        </ul>
        <ul className="navbar_featured">
          <li>
            <NavLink to="/shop?sort=newest" className="navbar_drop">
              New arrivals
              <ArrowUpRight size={14} />
            </NavLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
