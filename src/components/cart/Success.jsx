import React, { useEffect } from "react";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./SuccessPage.css";

const SuccessPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/");
    }, 5000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="success-container">
      {/* Floating shapes */}
      <div className="floating-shape shape-top-left"></div>
      <div className="floating-shape shape-bottom-right"></div>

      <div className="success-card">
        <div className="tick-wrapper">
          <CheckCircle className="tick-icon" />
          <div className="tick-glow"></div>
        </div>

        <h1 className="success-title">Payment Successful!</h1>
        <p className="success-message">
          Thank you for your purchase. You will be redirected shortly.
        </p>

        <button className="home-button" onClick={() => navigate("/")}>
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;