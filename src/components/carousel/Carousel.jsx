import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import "./Carousel.css";

const CarouselPage = () => {
  const heroRef = useRef(null);
  const navigate = useNavigate();

  let isDown = false;
  let startX;
  let scrollLeft;

  const startDrag = (e, ref) => {
    isDown = true;
    startX = e.pageX - ref.current.offsetLeft;
    scrollLeft = ref.current.scrollLeft;
  };

  const stopDrag = () => {
    isDown = false;
  };

  const drag = (e, ref) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - startX) * 2;
    ref.current.scrollLeft = scrollLeft - walk;
  };

  const scrollHeroRight = () => {
    const slider = heroRef.current;
    const slide = slider.querySelector(".hero-slide");
    const slideWidth = slide.offsetWidth;

    if (slider.scrollLeft + slider.offsetWidth >= slider.scrollWidth - 5) {
      slider.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      slider.scrollBy({ left: slideWidth, behavior: "smooth" });
    }
  };

  const handleBuyNow = () => {
    navigate("/cart");
  };

  return (
    <div className="page-wrapper">
      {/* ================= HERO SLIDER ================= */}
      <div
        className="hero-slider"
        ref={heroRef}
        onMouseDown={(e) => startDrag(e, heroRef)}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        onMouseMove={(e) => drag(e, heroRef)}
      >
        <div className="hero-track">
          {/* ===== SLIDE 1 ===== */}
          <div className="hero-slide">
            <div className="hero-text">
              <h1>Fresh Milk Straight From the Farm</h1>
              <p>
                Pure, natural, and healthy dairy products delivered directly
                from our farms to your doorstep.
              </p>

              <div className="btns">
                <button className="primary" onClick={handleBuyNow}>
                  Order Fresh Milk
                </button>
                <button className="secondary">Learn More</button>
              </div>
            </div>

            {/* ===== BIG IMAGE ===== */}
            <div className="hero-image-container">
              <img
                src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1772901967/31a7d536-94f5-4e48-ae45-f356d476348d_tgkrx1.png"
                alt="cow farm"
                className="hero-image"
              />
            </div>
          </div>

          {/* ===== SLIDE 2 ===== */}
        </div>

       
      </div>
    </div>
  );
};

export default CarouselPage;
