
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Header.css";
import logo from "../assets/logo横.png";
import CartDrawer from "./CartDrawer";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartCount(
      cart.reduce((sum, item) => sum + item.quantity, 0)
    );
  };

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    window.addEventListener("storage", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
      window.removeEventListener("storage", updateCartCount);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  const menuItems = [
    { name: "天★Que広場", path: "/#hiroba" },
    { name: "ニュース", path: "/news" },
    { name: "鑑賞記録", path: "https://tenque-kansho.netlify.app" },
    { name: "作品", path: "/works" },
    { name: "通販ページ", path: "/shop" },
    { name: "天★Que新聞", path: "/newspaper" },
  ];

  return (
    <>
      <header className="header">
        <Link to="/" className="logo">
          <img src={logo} alt="天★Que" className="logo-img" />
        </Link>

        <div className="about-wrapper">
          <div className="about-button">about</div>
          <div className="about-menu">
            <Link to="/about" className="about-item">
  天★Queとは
</Link>
            <div className="about-item">年表</div>
            <div className="about-item">Q&A</div>
            <div className="about-item">お問い合わせ</div>
            <div className="about-item">SNS</div>
          </div>
        </div>

        <nav className="nav">
          {menuItems.map((item, index) =>
            item.path.startsWith("http") ? (
              <a
                key={index}
                href={item.path}
                className="nav-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.name}
              </a>
            ) : (
              <Link key={index} to={item.path} className="nav-item">
                {item.name}
              </Link>
            )
          )}
        </nav>

        <button
          type="button"
          className="cart-link"
          onClick={() => setCartOpen((open) => !open)}
          aria-label="カートを開閉"
          aria-expanded={cartOpen}
        >
          <img src="/images/cart.png" alt="" />
          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}
        </button>

        <div
          className="hamburger"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </div>

        {isOpen && (
          <div className="menu">
            {menuItems.map((item, index) =>
              item.path.startsWith("http") ? (
                <a
                  key={index}
                  href={item.path}
                  className="menu-item"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={index}
                  to={item.path}
                  className="menu-item"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </Link>
              )
            )}
          </div>
        )}
      </header>

      {cartOpen && (
        <CartDrawer onClose={() => setCartOpen(false)} />
      )}
    </>
  );
}

export default Header;
