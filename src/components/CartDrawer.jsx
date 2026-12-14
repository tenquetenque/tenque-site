
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import products from "../data/products";

function CartDrawer({ onClose }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, []);

  const updateCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const changeQuantity = (code, amount) => {
    const newCart = cart
      .map((item) =>
        item.code === code
          ? { ...item, quantity: item.quantity + amount }
          : item
      )
      .filter((item) => item.quantity > 0);

    updateCart(newCart);
  };

  const removeItem = (code) => {
    updateCart(cart.filter((item) => item.code !== code));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const navigate = useNavigate();

  const checkout = async () => {
    try {
      const response = await fetch("/.netlify/functions/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart }),
      });

      const data = await response.json();

      if (response.ok && data.url) {
        window.location.href = data.url;
      } else {
        alert("決済ページを作成できませんでした。");
      }
    } catch (error) {
      console.error(error);
      alert("通信に失敗しました。もう一度お試しください。");
    }
  };

  return (
    <div className="cart-drawer-overlay" onClick={onClose}>
      <aside
        className="cart-drawer"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cart-drawer-top">
          <span>
            YOUR CART — {cart.reduce((sum, item) => sum + item.quantity, 0)} ITEMS
          </span>
          <button
            className="cart-drawer-close"
            onClick={onClose}
            aria-label="カートを閉じる"
          >
            ×
          </button>
        </div>

        <h2 className="cart-drawer-title">YOUR CART</h2>

        <div className="cart-drawer-items">
          {cart.length === 0 ? (
            <div className="cart-drawer-empty">
              <p>カートは空です。</p>
              <button
                className="cart-drawer-text-button"
                onClick={() => {
                  onClose();
                  navigate("/shop");
                }}
              >
                通販ページを見る →
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find(
                (p) => p.code === item.code
              );
              const title = product?.title || item.title;
              const image = product?.image || item.image;
              const price = product?.price ?? item.price;

              return (
                <div className="cart-drawer-item" key={item.code}>
                  <img src={image} alt={title} />

                  <div className="cart-drawer-info">
                    <h3>{title}</h3>
                    <p className="cart-drawer-price">
                      ¥{price.toLocaleString()}
                    </p>

                    <div className="cart-drawer-quantity">
                      <button
                        onClick={() => changeQuantity(item.code, -1)}
                        aria-label="数量を減らす"
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => changeQuantity(item.code, 1)}
                        aria-label="数量を増やす"
                      >
                        ＋
                      </button>
                    </div>

                    <button
                      className="cart-drawer-remove"
                      onClick={() => removeItem(item.code)}
                    >
                      REMOVE
                    </button>
                  </div>

                  <p className="cart-drawer-subtotal">
                    ¥{(price * item.quantity).toLocaleString()}
                  </p>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-bottom">
            <div className="cart-drawer-total">
              <span>SUBTOTAL</span>
              <strong>¥{total.toLocaleString()}</strong>
            </div>
            <p className="cart-drawer-note">
              ※送料は購入手続き時に加算されます。
            </p>
            <button
              className="cart-drawer-checkout"
              onClick={checkout}
            >
              購入手続きへ →
            </button>
            <button
              className="cart-drawer-continue"
              onClick={onClose}
            >
              買い物を続ける
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export default CartDrawer;

