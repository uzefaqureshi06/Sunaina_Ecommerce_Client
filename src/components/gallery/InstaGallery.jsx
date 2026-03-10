import { useEffect, useState } from "react";
import "./InstaGallery.css";
import Loader from "../loader/Loader.jsx";

function InstagramGallery() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <section className="insta-section">
      <h2 className="insta-title">Explore our Range</h2>

      <div className="bookshelf-wrapper">
        <img
          src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1773142216/89b74892-f995-4d6d-9d9b-95ed3d105709_kpwemv.png"
          alt="Books Collection"
          className="bookshelf-image"
        />
      </div>
    </section>
  );
}

export default InstagramGallery;
