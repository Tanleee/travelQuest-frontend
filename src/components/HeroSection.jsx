import React from "react";
import { useNavigate, useRouteLoaderData } from "react-router";

import { ArrowRight, Play } from "lucide-react";
import "./../assets/HeroSection.css";

function HeroSection() {
  const navigate = useNavigate();
  const user = useRouteLoaderData("root");

  function handleStart() {
    if (user) {
      navigate("/tours");
      return;
    }
    navigate("/auth");
  }

  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <div className="hero-text-wrapper">
          <h1 className="hero-title">Khám Phá Thế Giới</h1>
          <h2 className="hero-subtitle">Hành Trình Mới Đang Chờ Đợi</h2>
          <p className="hero-description">
            Khám phá những chuyến đi không thể nào quên đến các điểm đến tuyệt
            đẹp nhất miền Trung. Từ những bãi biển xanh ngát đến những chuyến
            trekking núi rừng, câu chuyện tiếp theo của bạn bắt đầu tại đây.
          </p>

          <div className="hero-buttons">
            <button className="btn-primary" onClick={handleStart}>
              Bắt Đầu
              <ArrowRight className="btn-icon" size={20} />
            </button>
            <button
              className="btn-secondary"
              onClick={() => navigate("/tours")}
            >
              <Play className="btn-icon" size={20} fill="currentColor" />
              Xem Các Tour
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
