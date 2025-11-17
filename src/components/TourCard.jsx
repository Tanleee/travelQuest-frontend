import React from "react";
import { MapPin, Calendar, Map, Users } from "lucide-react";
import "./../assets/Tours.css";
import { Link } from "react-router";

// Component for Tour Card
function TourCard({ tour }) {
  if (!tour) return null;

  const formatDate = (dateString) => {
    if (!dateString) return "Chưa xác định";
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("vi-VN", {
        month: "long",
        year: "numeric",
      });
    } catch (error) {
      return "Chưa xác định";
    }
  };

  const firstStartDate =
    tour.startDates && tour.startDates.length > 0
      ? formatDate(tour.startDates[0])
      : "Chưa xác định"; // Đã dịch

  const locationDescription =
    tour.startLocation?.description || tour.name || "Chưa rõ địa điểm"; // Đã dịch

  const stopsCount =
    tour.locations && Array.isArray(tour.locations) ? tour.locations.length : 0;

  return (
    <div className="tour-card">
      <div className="tour-image-container">
        <img
          src={
            tour.imageCover
              ? `http://127.0.0.1:3000/img/tours/${tour.imageCover}`
              : "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop"
          }
          alt={tour.name || "Tour"}
          className="tour-image"
        />
        <h3 className="tour-title">{tour.name || "Tour Chưa Có Tên"}</h3>{" "}
      </div>

      <div className="tour-content">
        <p className="tour-description">
          {tour.summary || tour.description || "Chưa có mô tả chi tiết"}{" "}
        </p>
        <div className="tour-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={
                  i < Math.floor(tour.ratingsAverage || 0)
                    ? "star-filled"
                    : "star-empty"
                }
              >
                ★
              </span>
            ))}
          </div>
          <span className="rating-text">
            {tour.ratingsAverage || 0} ({tour.ratingsQuantity || 0} đánh giá){" "}
          </span>
        </div>
        <div className="tour-details">
          <div className="tour-detail-item">
            <MapPin size={18} />
            <span>{locationDescription}</span>
          </div>
          <div className="tour-detail-item">
            <Calendar size={18} />
            <span>{firstStartDate}</span>
          </div>
          <div className="tour-detail-item">
            <Map size={18} />
            <span>{stopsCount} điểm dừng</span>
          </div>
          <div className="tour-detail-item">
            <Users size={18} />
            <span>{tour.maxGroupSize || 0} người</span>
          </div>
        </div>
        <p className="tour-duration">Tour {tour.duration || 0} ngày</p>{" "}
        <div className="tour-footer">
          <div className="tour-price">
            <span className="price-label">Chỉ từ</span>
            <div>
              <span className="price-amount">{tour.price || 0}k</span>
              <span className="price-per">/người</span>
            </div>
          </div>
          <Link to={`/tours/${tour.id}`} className="view-details-btn">
            Xem Chi Tiết
          </Link>{" "}
        </div>
      </div>
    </div>
  );
}

export default TourCard;
