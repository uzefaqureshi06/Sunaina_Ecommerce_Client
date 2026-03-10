import "./FeatureBars.css";



function FeaturesBar() {
  return (
    <section className="features-bar">

      <div className="feature-item">
        <div className="circle">
          <img src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1772955388/Mask_Group_30649_3x_1675853575529_dkugnu.webp" alt="Milk collection" />
        </div>
        <h4>Milk collection from healthy cattle</h4>
      </div>

      <div className="feature-item">
        <div className="circle">
          <img src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1772955394/Mask_Group_30650_3x_1675853589422_mjn15n.webp" alt="Quality test" />
        </div>
        <h4>Quality tested for 100+ adulterants</h4>
      </div>

      <div className="feature-item">
        <div className="circle">
          <img src="https://res.cloudinary.com/dxqt7tfgl/image/upload/v1772955437/Mask_Group_30651_3x_1675853602429_pn1rhb.webp" alt="Home delivery" />
        </div>
        <h4>Home delivery by 7:30 am</h4>
      </div>

    </section>
  );
}

export default FeaturesBar;