import { useEffect, useState } from "react";
import "./Products.css";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../../redux/actions/products";
import useAuthenticated from "../../hooks/useAuthenticate";
import { useNavigate } from "react-router-dom";
import { createCartProducts } from "../../redux/actions/cart";

function Products() {
  const [showAll, setShowAll] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuthenticated();

  const productData = useSelector(
    (state) => state?.products?.products?.products || [],
  );

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const handleAddtoCart = (productId) => {


    dispatch(
      createCartProducts({
        product: productId,
        user: user._id,
        quantity: 1,
      }),
    );
  };

  const visibleProducts = showAll ? productData : productData.slice(0, 8);

  return (
    <section className="products-section relative">
      <h1 className="at-title">Fresh Dairy Products</h1>

      <div className="cards-container ">
        {visibleProducts.map((product) => (
          <div
            className="product-card border-1 border-[#57a71a]"
            key={product._id}
          >
            <img
              src={product.frontImg}
              alt={product.name}
              className="product-img"
            />

            <div className="product-info">
              <h3>{product.name}</h3>
              <p>₹{product.price}</p>

              <button
                className="cart-btn"
                onClick={() => handleAddtoCart(product._id)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {!showAll && productData.length > 4 && (
        <div className=" w-full flex items-center justify-center "></div>
      )}
    </section>
  );
}

export default Products;
