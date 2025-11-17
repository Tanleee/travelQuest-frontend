import React from "react";
import { ArrowRight } from "lucide-react";
import TourCard from "./../components/TourCard";
import "./../assets/FeatureTour.css";
import { useNavigate } from "react-router";

function FeatureTourSection({ tours }) {
  const navigate = useNavigate();

  return (
    <section className="feature-tour-container">
      {/* Header với title và button (button chỉ hiện trên tablet+) */}
      <div className="feature-tour-header">
        <div className="feature-tour-title">
          <h2>Tour Nổi Bật</h2> {/* Đã dịch: Featured Tours */}
          <p>Khám phá các chuyến phiêu lưu phổ biến nhất của chúng tôi</p>{" "}
          {/* Đã dịch: Discover our most popular adventures */}
        </div>
        {/* Button trên header - chỉ hiện từ tablet trở lên */}
        <button
          className="feature-tour-btn feature-tour-btn-header"
          onClick={() => navigate("tours")}
        >
          <span>Xem Tất Cả Tour</span> {/* Đã dịch: View All Tours */}
          <ArrowRight size={18} />
        </button>
      </div>

      {/* Tours Grid */}
      <div className="feature-tour-tours">
        {tours.map((tour) => (
          <TourCard tour={tour} key={tour.id} />
        ))}
      </div>

      {/* Button ở dưới tours - chỉ hiện trên mobile */}
      <div className="feature-tour-btn-bottom">
        <button className="feature-tour-btn" onClick={() => navigate("tours")}>
          <span>Xem Tất Cả Tour</span> {/* Đã dịch: View All Tours */}
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}

export default FeatureTourSection;
