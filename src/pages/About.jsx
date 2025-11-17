import React from "react";
import { useNavigate } from "react-router";

import {
  MapPin,
  Users,
  Award,
  Heart,
  Globe,
  Shield,
  Clock,
  Star,
} from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import "./../assets/About.css";

function AboutPage() {
  const navigate = useNavigate();
  const navLinks = [
    { label: "Trang Chủ", href: "/" },
    { label: "Tất Cả Tour", href: "/tours" },
    { label: "Về Chúng Tôi", href: "/about" },
    { label: "Liên Hệ", href: "/contact" },
  ];

  const stats = [
    { icon: Users, value: "50K+", label: "Du Khách Hài Lòng" }, // Đã dịch
    { icon: MapPin, value: "20+", label: "Điểm Đến Miền Trung" }, // Đã dịch và điều chỉnh ngữ cảnh
    { icon: Award, value: "15+", label: "Năm Kinh Nghiệm" }, // Đã dịch
    { icon: Star, value: "4.9", label: "Đánh Giá Trung Bình" }, // Đã dịch
  ];

  const values = [
    {
      icon: Heart,
      title: "Đam Mê Du Lịch", // Đã dịch
      description:
        "Chúng tôi sống và hít thở bằng du lịch. Đội ngũ của chúng tôi là những người thích phiêu lưu, đã khám phá nhiều nơi và muốn chia sẻ đam mê đó với bạn.", // Đã dịch
    },
    {
      icon: Shield,
      title: "An Toàn Là Trên Hết", // Đã dịch
      description:
        "An toàn của bạn là ưu tiên hàng đầu. Chúng tôi hợp tác với các hướng dẫn viên địa phương đáng tin cậy và tuân thủ nghiêm ngặt các quy tắc an toàn.", // Đã dịch
    },
    {
      icon: Globe,
      title: "Du Lịch Bền Vững", // Đã dịch
      description:
        "Chúng tôi cam kết du lịch có trách nhiệm, tôn trọng văn hóa địa phương và bảo vệ môi trường cho các thế hệ tương lai.", // Đã dịch
    },
    {
      icon: Clock,
      title: "Hỗ Trợ 24/7", // Đã dịch
      description:
        "Đội ngũ hỗ trợ chuyên nghiệp của chúng tôi luôn sẵn sàng phục vụ suốt ngày đêm để đảm bảo trải nghiệm du lịch của bạn suôn sẻ và không lo lắng.", // Đã dịch
    },
  ];

  const team = [
    {
      name: "Lê Duy Tân", // Đã Việt hóa
      role: "Sáng Lập & CEO", // Đã dịch
      image:
        "https://i.pinimg.com/736x/ea/da/64/eada6462dbb21eb0654f2e34726154ee.jpg",
      bio: "15+ năm kinh nghiệm trong ngành du lịch, đã thăm 80+ quốc gia", // Đã dịch
    },
    {
      name: "Võ Hoàng Anh Vin", // Đã Việt hóa
      role: "Trưởng Ban Vận Hành", // Đã dịch
      image:
        "https://i.pinimg.com/736x/97/33/19/973319de51f009fd2a9750ab916bf5f6.jpg",
      bio: "Chuyên gia về logistics và lập kế hoạch tour", // Đã dịch
    },
    {
      name: "Nguyễn Nam Phương", // Đã Việt hóa
      role: "Trưởng Phòng Trải Nghiệm Khách Hàng", // Đã dịch
      image:
        "https://i.pinimg.com/736x/fa/4f/0a/fa4f0a213c5c21cf1e59a34475286113.jpg",
      bio: "Đam mê kiến tạo những trải nghiệm khó quên", // Đã dịch
    },
    {
      name: "Nguyễn Văn A", // Đã Việt hóa
      role: "Chuyên Viên Phiêu Lưu", // Đã dịch
      image:
        "https://i.pinimg.com/736x/e3/a0/81/e3a0813853846701fbbe68ba31c5230f.jpg",
      bio: "Người leo núi và đam mê khám phá thiên nhiên", // Đã dịch
    },
  ];

  const milestones = [
    { year: "2010", event: "Thành lập TravelQuest" }, // Đã dịch
    { year: "2013", event: "Đạt mốc 10.000 Du Khách Hài Lòng" }, // Đã dịch
    { year: "2016", event: "Mở rộng ra 20+ Điểm Đến Miền Trung" }, // Đã dịch và điều chỉnh ngữ cảnh
    { year: "2019", event: "Đoạt giải Công ty Du lịch Xuất sắc nhất" }, // Đã dịch
    { year: "2022", event: "Khởi động Sáng kiến Du lịch Bền vững" }, // Đã dịch
    { year: "2025", event: "Đạt mốc 50.000 Khách Hàng Hài Lòng" }, // Đã dịch
  ];

  return (
    <div className="about-page">
      <NavBar
        links={navLinks}
        onSignIn={() => console.log("Sign In")}
        onSignUp={() => console.log("Sign Up")}
      />

      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-overlay"></div>
        <div className="about-hero-content">
          <h1 className="about-hero-title">Về TravelQuest</h1> {/* Đã dịch */}
          <p className="about-hero-subtitle">
            Kiến Tạo Những Chuyến Phiêu Lưu Khó Quên Từ Năm 2010 {/* Đã dịch */}
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="about-container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-icon">
                  <stat.icon size={32} />
                </div>
                <h3 className="stat-value">{stat.value}</h3>
                <p className="stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="about-container">
          <div className="story-grid">
            <div className="story-image">
              <img
                src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&h=600&fit=crop"
                alt="Câu Chuyện Của Chúng Tôi" // Đã dịch
              />
            </div>
            <div className="story-content">
              <h2 className="section-title">Câu Chuyện Của Chúng Tôi</h2>{" "}
              {/* Đã dịch */}
              <p className="story-text">
                TravelQuest ra đời từ một niềm tin đơn giản: du lịch có sức mạnh
                thay đổi cuộc sống. Được thành lập vào năm 2010 bởi một nhóm
                những người đam mê du lịch, chúng tôi khởi đầu với chỉ một vài
                tour khám phá những điểm đến mang tính biểu tượng nhất miền
                Trung. {/* Đã dịch và điều chỉnh ngữ cảnh */}
              </p>
              <p className="story-text">
                Ngày nay, chúng tôi đã phát triển thành một công ty du lịch đáng
                tin cậy, giúp hơn 50.000 người khám phá hơn 20 điểm đến tuyệt
                đẹp. Nhưng sứ mệnh của chúng tôi vẫn không thay đổi – tạo ra
                những trải nghiệm du lịch ý nghĩa, kết nối mọi người với những
                nơi đáng kinh ngạc nhất trên thế giới.{" "}
                {/* Đã dịch và điều chỉnh ngữ cảnh */}
              </p>
              <p className="story-text">
                Mỗi tour chúng tôi thiết kế đều được xây dựng cẩn thận, kết hợp
                chuyên môn địa phương, thực hành bền vững và cam kết an toàn.
                Chúng tôi không chỉ hướng đến việc tham quan; chúng tôi hướng
                đến việc tạo ra những kỷ niệm kéo dài suốt cuộc đời.{" "}
                {/* Đã dịch */}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <div className="about-container">
          <h2 className="section-title-center">Giá Trị Cốt Lõi</h2>{" "}
          {/* Đã dịch */}
          <p className="section-subtitle-center">
            Những nguyên tắc dẫn dắt mọi hoạt động của chúng tôi {/* Đã dịch */}
          </p>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  <value.icon size={32} />
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <div className="about-container">
          <h2 className="section-title-center">Gặp Gỡ Đội Ngũ Của Chúng Tôi</h2>{" "}
          {/* Đã dịch */}
          <p className="section-subtitle-center">
            Những con người đầy nhiệt huyết đằng sau các chuyến phiêu lưu của
            bạn {/* Đã dịch */}
          </p>
          <div className="team-grid">
            {team.map((member, index) => (
              <div key={index} className="team-card">
                <div className="team-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-bio">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="about-timeline">
        <div className="about-container">
          <h2 className="section-title-center">Hành Trình Phát Triển</h2>{" "}
          {/* Đã dịch */}
          <p className="section-subtitle-center">
            Các cột mốc định hình nên chúng tôi ngày hôm nay {/* Đã dịch */}
          </p>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <span className="timeline-year">{milestone.year}</span>
                  <p className="timeline-event">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="about-container">
          <div className="cta-content">
            <h2 className="cta-title">
              Sẵn Sàng Bắt Đầu Chuyến Phiêu Lưu Của Bạn?
            </h2>{" "}
            {/* Đã dịch */}
            <p className="cta-text">
              Tham gia cùng hàng nghìn du khách đã khám phá thế giới cùng
              TravelQuest {/* Đã dịch */}
            </p>
            <div className="cta-buttons">
              <button
                className="cta-btn-primary"
                onClick={() => navigate("/tours")}
              >
                Tìm Tour Ngay
              </button>{" "}
              {/* Đã dịch: Browse Tours */}
              <button
                className="cta-btn-secondary"
                onClick={() => navigate("/contact")}
              >
                Liên Hệ Với Chúng Tôi
              </button>{" "}
              {/* Đã dịch: Contact Us */}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default AboutPage;
