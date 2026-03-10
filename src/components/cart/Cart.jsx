import { useEffect, useState } from "react";
import "./Cart.css";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteCartProduct,
  getCartProductByUserID,
} from "../../redux/actions/cart";
import useAuthenticated from "../../hooks/useAuthenticate";

import { Plus, Minus, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
function Cart() {
  const [quantities, setQuantities] = useState({});
  const [removedItems, setRemovedItems] = useState({});

  const { user } = useAuthenticated();
  const dispatch = useDispatch();
  const cartData = useSelector((state) => state.cart || []);
  const navigate = useNavigate();
  /* FETCH CART */
  useEffect(() => {
    if (user?._id) {
      dispatch(getCartProductByUserID(user._id));
    }
  }, [dispatch, user]);

  /* LOAD STORAGE */
  useEffect(() => {
    const storedQty = localStorage.getItem("cart_quantities");
    const storedRemoved = localStorage.getItem("cart_removed");

    if (storedQty) setQuantities(JSON.parse(storedQty));
    if (storedRemoved) setRemovedItems(JSON.parse(storedRemoved));
  }, []);

  /* SAVE STORAGE */
  useEffect(() => {
    localStorage.setItem("cart_quantities", JSON.stringify(quantities));
  }, [quantities]);

  useEffect(() => {
    localStorage.setItem("cart_removed", JSON.stringify(removedItems));
  }, [removedItems]);

  /* QTY HANDLERS */
  const increaseQty = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 1) + 1,
    }));
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => {
      const current = prev[id] || 1;
      if (current <= 1) return prev;
      return { ...prev, [id]: current - 1 };
    });
  };

  /* REMOVE ITEM */
  const removeItem = (id) => {
    setRemovedItems((prev) => ({ ...prev, [id]: true }));

    setQuantities((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });

    dispatch(deleteCartProduct(id));
  };
  const handleCheckout = () => {
    // You can add API call/payment logic here
    navigate("/success"); // redirect to success page
  };
  /* FILTER */
  const visibleCartItems = cartData.filter((item) => !removedItems[item._id]);

  /* PRICE CALCULATIONS */
  const subtotal = visibleCartItems.reduce((total, item) => {
    const qty = quantities[item._id] || item.quantity || 1;
    return total + (item.product?.price || 0) * qty;
  }, 0);

  const taxPrice = Math.round(subtotal * 0.18);
  const shippingPrice = subtotal > 5000 ? 0 : 200;
  const totalPrice = subtotal + taxPrice + shippingPrice;

  return (
    <div className="cart_page">
      <h2>Your Cart</h2>

      {visibleCartItems.length > 0 ? (
        visibleCartItems.map((item) => {
          const qty = quantities[item._id] || item.quantity || 1;
          const product = item.product || {};

          return (
            <div className="cart_item" key={item._id}>
              <img src={product.frontImg} alt={product.name} />

              <div className="cart_info">
                <p>{product.name}</p>

                <div className="qty-controls">
                  <button onClick={() => decreaseQty(item._id)}>
                    <Minus size={14} />
                  </button>

                  <span>{qty}</span>

                  <button onClick={() => increaseQty(item._id)}>
                    <Plus size={14} />
                  </button>
                </div>

                <span>Rs. {product.price * qty}</span>
              </div>

              <button onClick={() => removeItem(item._id)}>
                <X size={18} />
              </button>
            </div>
          );
        })
      ) : (
        <p>Your cart is empty</p>
      )}

      {visibleCartItems.length > 0 && (
        <div className="cart_summary">
          <p>Subtotal: Rs. {subtotal}</p>
          <p>Tax: Rs. {taxPrice}</p>
          <p>
            Shipping: {shippingPrice === 0 ? "Free" : `Rs. ${shippingPrice}`}
          </p>

          <h3>Total: Rs. {totalPrice}</h3>

          {/* Checkout Button */}
          <button
            onClick={handleCheckout}
            className="w-full mt-4 cursor-pointer h-[5vh] bg-green-700 hover:bg-green-800 text-white rounded-xl font-semibold text-lg transition"
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

export default Cart;
