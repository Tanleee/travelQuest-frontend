import React, { useState, useEffect } from "react";
import { Link, useLoaderData, useRouteLoaderData } from "react-router";
import axios from "axios";
import {
  Clock,
  MapPin,
  Users,
  TrendingUp,
  Calendar,
  Star,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import TourMap from "../components/TourMap";
import useAlert from "../hooks/useAlert";
import ShowAlert from "../components/ShowAlert";

import "./../assets/TourDetail.css";

function TourDetailPage() {
  const tour = useLoaderData();
  const user = useRouteLoaderData("root");
  const { alert, showError, hideAlert } = useAlert();

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isBooking, setIsBooking] = useState(false);

  // Helper function to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    // Thay đổi định dạng ngày sang tiếng Việt
    return date.toLocaleDateString("vi-VN", { month: "long", year: "numeric" });
  };

  // Helper function to capitalize first letter
  // const capitalize = (str) => {
  //   // Không cần thay đổi logic, chỉ áp dụng cho chuỗi tiếng Anh (easy/medium/difficult)
  //   return str.charAt(0).toUpperCase() + str.slice(1);
  // };

  const nextImage = () => {
    if (tour.images && tour.images.length > 0) {
      setCurrentImageIndex((prev) => (prev + 1) % tour.images.length);
      setIsAutoPlaying(false);
    }
  };

  const prevImage = () => {
    if (tour.images && tour.images.length > 0) {
      setCurrentImageIndex(
        (prev) => (prev - 1 + tour.images.length) % tour.images.length
      );
      setIsAutoPlaying(false);
    }
  };

  // Auto-play images every 4 seconds
  useEffect(() => {
    if (!isAutoPlaying || !tour?.images?.length) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % tour.images.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, tour?.images?.length]);

  // Book tour function
  const bookTour = async () => {
    if (!user) {
      showError("Vui lòng đăng nhập để đặt tour này");
      return;
    }

    if (!tour?._id) {
      showError("Thông tin tour không hợp lệ");
      return;
    }

    setIsBooking(true);

    try {
      const session = await axios({
        method: "GET",
        url: `/api/v1/bookings/checkout-session/${tour._id}`,
      });

      if (session.data.session?.url) {
        // Redirect to Stripe checkout
        window.location.href = session.data.session.url;
      } else {
        showError("Không thể tạo phiên thanh toán"); // Đã dịch
      }
    } catch (err) {
      console.error("Lỗi đặt tour:", err); // Đã dịch
      showError(
        err.response?.data?.message || "Đặt tour thất bại. Vui lòng thử lại."
      );
    } finally {
      setIsBooking(false);
    }
  };

  // If no tour data provided, show loading or placeholder
  if (!tour) {
    return (
      <div style={{ padding: "40px", textAlign: "center" }}>
        <p>Đang tải chi tiết tour...</p> {/* Đã dịch */}
      </div>
    );
  }

  // Chuẩn hóa Difficulty cho hiển thị tiếng Việt
  const getVietnameseDifficulty = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "Dễ";
      case "medium":
        return "Trung bình";
      case "difficult":
        return "Khó";
      default:
        return "Chưa rõ";
    }
  };

  // Prepare quick facts data
  const quickFacts = [
    {
      icon: Calendar,
      label: "Ngày Khởi Hành Gần nhất",
      value:
        tour.startDates && tour.startDates.length > 0
          ? formatDate(tour.startDates[0])
          : "Chưa xác định",
    },
    {
      icon: TrendingUp,
      label: "Mức Độ Khó",
      value: getVietnameseDifficulty(tour.difficulty),
    },
    {
      icon: Users,
      label: "Số Lượng Người tham gia",
      value: `${tour.maxGroupSize || 0} Người`,
    },
    {
      icon: Star,
      label: "Đánh Giá",
      value: `${tour.ratingsAverage || 0} / 5`,
    },
  ];

  const navLinks = [
    { label: "Tất Cả Tour", href: "/tours" },
    { label: "Về Chúng Tôi", href: "/about" },
    { label: "Liên Hệ", href: "/contact" },
  ];

  return (
    <div className="tour-detail-page">
      {/* Show alert */}
      {alert && (
        <ShowAlert
          type={alert.type}
          message={alert.message}
          duration={alert.duration}
          onClose={hideAlert}
        />
      )}

      {/* Navbar */}
      <NavBar links={navLinks} user={user} />

      {/* Hero Section with Cover Image */}
      <section className="tour-hero">
        <div className="tour-hero-overlay"></div>
        <img
          src={`http://127.0.0.1:3000/img/tours/${tour.imageCover}`}
          alt={tour.name}
          className="tour-hero-image"
        />
        <div className="tour-hero-content">
          <h1 className="tour-title">{tour.name}</h1>
          <div className="tour-meta">
            <div className="tour-meta-item">
              <Clock size={20} />
              <span>{tour.duration} ngày</span>
            </div>
            <div className="tour-meta-item">
              <MapPin size={20} />
              <span>
                {tour.startLocation?.description || "Chưa rõ địa điểm"}
              </span>{" "}
            </div>
          </div>
        </div>
        <div className="angled-bottom"></div>
      </section>

      <div className="tour-content-wrapper">
        {/* Quick Facts & About Section */}
        <div className="tour-main-content">
          <div className="content-grid">
            <aside className="tour-sidebar">
              <div className="quick-facts-card">
                <h2 className="section-title">Thông Tin Nhanh</h2>{" "}
                <div className="facts-list">
                  {quickFacts.map((fact, index) => (
                    <div key={index} className="fact-item">
                      <fact.icon size={20} className="fact-icon" />
                      <div className="fact-content">
                        <span className="fact-label">{fact.label}</span>
                        <span className="fact-value">{fact.value}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {tour.guides && tour.guides.length > 0 && (
                <div className="guides-card">
                  <h2 className="section-title">Hướng Dẫn Viên</h2>{" "}
                  <div className="guides-list">
                    {tour.guides.map((guide, index) => (
                      <div key={guide._id || index} className="guide-item">
                        <img
                          src={`http://127.0.0.1:3000/img/users/${guide.photo}`}
                          alt={guide.name}
                          className="guide-avatar"
                        />
                        <div className="guide-info">
                          <span className="guide-role">
                            {guide.role === "lead-guide"
                              ? "Hướng Dẫn Viên Trưởng"
                              : "Hướng Dẫn Viên"}{" "}
                          </span>
                          <span className="guide-name">{guide.name}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </aside>

            <div className="tour-description">
              <h2 className="section-title">Giới Thiệu Tour {tour.name}</h2>{" "}
              <p
                className="description-text"
                style={{ whiteSpace: "pre-line" }}
              >
                {tour.description}
              </p>
            </div>
          </div>
        </div>

        {/* Tour Route Map */}
        <TourMap
          locations={tour.locations}
          startLocation={tour.startLocation}
          tourName={tour.name}
        />

        {/* Image Gallery with Auto-play */}
        {tour.images && tour.images.length > 0 && (
          <section className="image-gallery-section">
            <div className="image-gallery">
              <button
                className="gallery-nav gallery-nav-prev"
                onClick={prevImage}
                onMouseEnter={() => setIsAutoPlaying(false)}
                aria-label="Ảnh trước"
              >
                <ChevronLeft size={24} />
              </button>
              <div className="gallery-images">
                {tour.images.map((img, index) => (
                  <img
                    key={index}
                    src={`http://127.0.0.1:3000/img/tours/${img}`}
                    alt={`${tour.name} - Thư viện ${index + 1}`}
                    className="gallery-image"
                    style={{
                      transform: `translateX(${
                        (index - currentImageIndex) * 100
                      }%)`,
                      opacity: index === currentImageIndex ? 1 : 0,
                    }}
                  />
                ))}
              </div>
              <button
                className="gallery-nav gallery-nav-next"
                onClick={nextImage}
                onMouseEnter={() => setIsAutoPlaying(false)}
                aria-label="Ảnh tiếp theo"
              >
                <ChevronRight size={24} />
              </button>

              {/* Image indicators */}
              <div className="gallery-indicators">
                {tour.images.map((_, index) => (
                  <button
                    key={index}
                    className={`indicator ${
                      index === currentImageIndex ? "active" : ""
                    }`}
                    onClick={() => {
                      setCurrentImageIndex(index);
                      setIsAutoPlaying(false);
                    }}
                    aria-label={`Đi đến ảnh ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Reviews Section */}
        {tour.reviews && tour.reviews.length > 0 && (
          <section className="reviews-section">
            <div className="reviews-container">
              <div className="reviews-scroll">
                {tour.reviews.map((review, index) => (
                  <div key={review._id || index} className="review-card">
                    <div className="review-header">
                      <img
                        src={`http://127.0.0.1:3000/img/users/${review.user.photo}`}
                        alt={review.user.name}
                        className="review-avatar"
                      />
                      <span className="review-name">{review.user.name}</span>
                    </div>
                    <p className="review-text">{review.review}</p>
                    <div className="review-rating">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={16}
                          className={
                            i < review.rating ? "star-filled" : "star-empty"
                          }
                          fill={i < review.rating ? "#ff5722" : "none"}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="cta-section">
          <div className="cta-card">
            <div className="cta-images">
              {/* Logo */}
              <div className="cta-logo">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="#ff5722"
                    strokeWidth="2"
                  />
                  <path d="M12 6L16 12L12 18L8 12L12 6Z" fill="#ff5722" />
                </svg>
              </div>

              {/* Tour Images */}
              {tour.images && tour.images.length >= 2 && (
                <>
                  <div className="cta-image-circle cta-image-1">
                    <img
                      src={`http://127.0.0.1:3000/img/tours/${tour.images[0]}`}
                      alt={`${tour.name} xem trước 1`}
                    />
                  </div>
                  <div className="cta-image-circle cta-image-2">
                    <img
                      src={`http://127.0.0.1:3000/img/tours/${tour.images[1]}`}
                      alt={`${tour.name} xem trước 2`}
                    />
                  </div>
                </>
              )}
            </div>
            <div className="cta-content">
              <h3 className="cta-title">Bạn còn chờ gì nữa?</h3>{" "}
              <p className="cta-text">
                {tour.duration} ngày. 1 chuyến phiêu lưu. Vô vàn kỷ niệm. Hãy
                đặt ngay hôm nay!
              </p>
            </div>

            {user ? (
              <button
                className="cta-button"
                onClick={bookTour}
                disabled={isBooking}
                style={{
                  opacity: isBooking ? 0.6 : 1,
                  cursor: isBooking ? "not-allowed" : "pointer",
                }}
              >
                {isBooking ? "Đang Xử Lý..." : "Đặt tour ngay!"}{" "}
              </button>
            ) : (
              <Link className="cta-button" to="/auth">
                Đăng nhập để đặt tour
              </Link>
            )}
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default TourDetailPage;
