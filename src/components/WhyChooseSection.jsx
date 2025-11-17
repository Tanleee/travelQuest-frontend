import React from "react";
import { MapPin, Users, Shield, Star } from "lucide-react";
import "./../assets/WhyChoose.css";

// Why Choose Component
function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-icon-wrapper">
        <Icon className="feature-icon" strokeWidth={2} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
    </div>
  );
}

export default function WhyChooseSection() {
  const features = [
    {
      icon: MapPin,
      title: "Điểm Đến Chọn Lọc",
      description:
        "Các tour được lựa chọn kỹ lưỡng đến những địa danh đẹp nhất miền Trung: từ cố đô Huế đến biển đảo Quảng Nam",
    },
    {
      icon: Users,
      title: "Quy Mô Nhóm Nhỏ",
      description:
        "Trải nghiệm thân mật với số lượng người tham gia giới hạn để đảm bảo sự quan tâm cá nhân hóa",
    },
    {
      icon: Shield,
      title: "An Toàn & Bảo Hiểm",
      description:
        "Các chuyến đi được bảo hiểm toàn diện, có hướng dẫn viên giàu kinh nghiệm và áp dụng các biện pháp an toàn nghiêm ngặt",
    },
    {
      icon: Star,
      title: "Đánh Giá Hàng Đầu",
      description:
        "Những trải nghiệm du lịch được đánh giá cao bởi hàng nghìn du khách đã hài lòng",
    },
  ];

  return (
    <section className="why-choose-section">
      <div className="why-choose-container">
        <div className="why-choose-header">
          <h2 className="why-choose-title">Vì Sao Chọn TravelQuest</h2>
          <p className="why-choose-description">
            Chúng tôi tận tâm kiến tạo những trải nghiệm du lịch khó quên với sự
            chú ý đến từng chi tiết nhỏ nhất
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
