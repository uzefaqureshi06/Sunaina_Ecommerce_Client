import { Link, useNavigate, useParams } from "react-router-dom";
import "./CategoryProducts.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getProducts } from "../../redux/actions/products";
import useAuthenticated from "../../hooks/useAuthenticate";
import { ArrowBigLeft } from "lucide-react";
import { createCartProducts } from "../../redux/actions/cart";

function CategoryProducts() {
  const { categoryId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useAuthenticated();

  const productData = useSelector(
    (state) => state?.products?.products?.products || [],
  );

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const categoryProducts = productData.filter(
    (product) => product.category && product.category._id === categoryId,
  );

  const handleAddtoCart = (productId) => {
    dispatch(
      createCartProducts({
        product: productId,
        user: user._id,
        quantity: 1,
      }),
    );
  };

  /* BANNERS */
  const banners = {
    "693d939ae12a766a49cd4345": {
      image:
        "https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769920292/uefa_bqot6m.jpg",
    },
    "693d9312e12a766a49cd433d": {
      image:
        "https://thediaryofareader.com/wp-content/uploads/2024/05/dark-romance-1024x257.png",
    },
    "693d93cde12a766a49cd4349": {
      image:
        "https://t4.ftcdn.net/jpg/09/59/85/15/360_F_959851591_a8zeRwsrltQGld71Qt6JzwCFFiTytjML.jpg",
    },
    "693d93b2e12a766a49cd4347": {
      image:
        "https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769920292/uefa_bqot6m.jpg",
    },
    "693d9378e12a766a49cd4343": {
      image:
        "https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769924649/NT_342_qlg6ig.jpg",
    },
    "693d935ee12a766a49cd4341": {
      image:
        "https://res.cloudinary.com/dxqt7tfgl/image/upload/v1769926063/Darkbright-Abby-kane-_cai92m.jpg",
    },
    "693d9341e12a766a49cd433f": {
      image:
        "https://arapahoelibraries.org/wp-content/uploads/sites/28/2019/03/Blog-Banner-Image-1000x300-Arapahoe-Libraries-12.png",
    },
  };

  const banner = banners[categoryId];

  return (
    <>
      {banner && (
        <div
          className="category-banner"
          style={{ backgroundImage: `url(${banner.image})` }}
        >
          <div className="overlay"></div>
        </div>
      )}

      {/* BACK BUTTON */}
      <div className="back-container">
        <Link to="/" className="back-btn">
          <ArrowBigLeft size={20} />
          Back
        </Link>
      </div>

      <section className="products-section">
        <div className="cards-container">
          {categoryProducts.map((item) => (
            <div className="product-card" key={item._id}>
              <img src={item.frontImg} alt={item.name} />

              <div className="product-info">
                <h3>{item.name}</h3>

                <p className="price">₹ {item.price}</p>

                <button
                  className="add-cart"
                  onClick={() => handleAddtoCart(item._id)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default CategoryProducts;
