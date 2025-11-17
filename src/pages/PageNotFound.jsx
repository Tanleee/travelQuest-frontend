import React from "react";
import { Home, Search, MapPin, ArrowLeft } from "lucide-react";
import "./../assets/PageNotFound.css";
import { useNavigate } from "react-router";

function PageNotFound() {
  const navigate = useNavigate();

  const handleGoHome = () => navigate("/");
  const handleGoBack = () => navigate(-1);

  const popularLinks = [
    "Tất Cả Tour",
    "Về Chúng Tôi",
    "Liên Hệ",
    "Đăng Nhập",
    "Đăng Ký",
  ];

  return (
    <div className="not-found-wrapper">
      {/* Background blobs */}
      <div className="bg-blob top"></div>
      <div className="bg-blob bottom"></div>

      <div className="not-found-content">
        {/* Logo */}
        <div className="logo-box">
          <MapPin size={40} color="#ff5722" />
        </div>

        {/* 404 */}
        <div className="four-oh-four">404</div>

        {/* Title & description */}
        <h1 className="title">Ối! Không tìm thấy trang</h1>
        <p className="description">
          Trang bạn đang tìm dường như đã lạc lối khỏi bản đồ. Hãy để chúng tôi
          giúp bạn trở lại đúng lộ trình khám phá những chuyến phiêu lưu tuyệt
          vời!
        </p>

        {/* Buttons */}
        <div className="btn-group">
          <button className="btn btn-primary" onClick={handleGoHome}>
            <Home size={20} />
            Về Trang Chủ
          </button>
          <button className="btn btn-secondary" onClick={handleGoBack}>
            <ArrowLeft size={20} />
            Quay Lại
          </button>
        </div>

        {/* Popular links */}
        <div className="popular-links">
          <div className="popular-header">
            <Search size={20} />
            <span>Các Trang Phổ Biến</span>
          </div>
          <div className="popular-list">
            {popularLinks.map((link, i) => (
              <a key={i} href="#" className="popular-link">
                {link}
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="footer-text">
          Bị lạc? Liên hệ đội ngũ hỗ trợ của chúng tôi tại{" "}
          <a href="mailto:support@travelquest.com">support@travelquest.com</a>
        </p>
      </div>
    </div>
  );
}

export default PageNotFound;
