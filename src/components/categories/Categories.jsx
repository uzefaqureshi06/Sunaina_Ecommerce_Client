import { useNavigate } from "react-router-dom";
import "./Categories.css";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getCategory } from "../../redux/actions/category";

function Categories() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Get category data from Redux
  const catData = useSelector((state) => state?.category);
// console.log(catData , "This is V")
  // Fetch categories on component mount
  useEffect(() => {
    dispatch(getCategory());
  }, [dispatch]);

  return (
    <section className="categories">
      <h2 className="at-title">Pure Dairy Collection</h2>

      <div className="cat-wrapper">
        {catData && catData.length > 0 ? (
          catData.map((category) => (
            <div
              key={category._id}
              className="cat-item"
              onClick={() => navigate(`/category/${category._id}`)}
            >
              <div className="cat-name">{category.name}</div>
            </div>
          ))
        ) : (
          <p className="loading">Loading categories...</p>
        )}
      </div>
    </section>
  );
}

export default Categories;
