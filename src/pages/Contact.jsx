import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import NavBar from "../components/NavBar";
import Footer from "../components/Footer";
import "./../assets/Contact.css";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const navLinks = [
    { label: "Trang Chủ", href: "/" }, // Đã dịch
    { label: "Tất Cả Tour", href: "/tours" }, // Đã dịch
    { label: "Về Chúng Tôi", href: "/about" }, // Đã dịch
    { label: "Liên Hệ", href: "/contact" }, // Đã dịch
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: "Điện Thoại", // Đã dịch
      content: "+1 (555) 123-4567",
      subContent: "Thứ 2 - Thứ 6: 8AM - 8PM EST", // Đã dịch
    },
    {
      icon: Mail,
      title: "Email",
      content: "info@travelquest.com",
      subContent: "Chúng tôi phản hồi trong vòng 24 giờ", // Đã dịch
    },
    {
      icon: MapPin,
      title: "Văn Phòng", // Đã dịch
      content: "123 Adventure Street",
      subContent: "San Francisco, CA 94102",
    },
    {
      icon: Clock,
      title: "Giờ Làm Việc", // Đã dịch
      content: "Thứ Hai - Thứ Sáu: 8AM - 8PM", // Đã dịch
      subContent: "Thứ Bảy - Chủ Nhật: 9AM - 5PM", // Đã dịch
    },
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
  ];

  const faqs = [
    {
      question: "Làm thế nào để đặt tour?", // Đã dịch
      answer:
        "Bạn có thể đặt tour trực tiếp qua website bằng cách chọn tour yêu thích và hoàn thành form đặt tour online. Hoặc liên hệ với đội ngũ của chúng tôi để được hỗ trợ cá nhân hóa.", // Đã dịch
    },
    {
      question: "Chính sách hủy tour của quý vị là gì?", // Đã dịch
      answer:
        "Chúng tôi cho phép hủy miễn phí tối đa 48 giờ trước giờ khởi hành tour. Việc hủy tour trong vòng 48 giờ sẽ chịu phí hủy 50%.", // Đã dịch
    },
    {
      question: "Quý vị có cung cấp giảm giá cho nhóm không?", // Đã dịch
      answer:
        "Có! Chúng tôi có mức giá đặc biệt cho các nhóm từ 10 người trở lên. Vui lòng liên hệ để nhận báo giá tùy chỉnh cho chuyến phiêu lưu nhóm của bạn.", // Đã dịch
    },
    {
      question: "Tour của quý vị có phù hợp cho trẻ em không?", // Đã dịch
      answer:
        "Nhiều tour của chúng tôi thân thiện với gia đình. Mỗi trang tour đều bao gồm khuyến nghị độ tuổi và mức độ khó để giúp bạn chọn trải nghiệm phù hợp.", // Đã dịch
    },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất có thể."); // Đã dịch
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="contact-page">
      <NavBar
        links={navLinks}
        onSignIn={() => console.log("Sign In")}
        onSignUp={() => console.log("Sign Up")}
      />

      {/* Hero Section */}
      <section className="contact-hero">
        <div className="contact-hero-overlay"></div>
        <div className="contact-hero-content">
          <h1 className="contact-hero-title">Liên Hệ Với Chúng Tôi</h1>{" "}
          {/* Đã dịch */}
          <p className="contact-hero-subtitle">
            Chúng tôi rất vui được nghe từ bạn. Hãy cùng nhau lên kế hoạch cho
            chuyến phiêu lưu tiếp theo! {/* Đã dịch */}
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="contact-info-section">
        <div className="contact-container">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card">
                <div className="contact-info-icon">
                  <info.icon size={28} />
                </div>
                <h3 className="contact-info-title">{info.title}</h3>
                <p className="contact-info-content">{info.content}</p>
                <p className="contact-info-subcontent">{info.subContent}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form & Map Section */}
      <section className="contact-form-section">
        <div className="contact-container">
          <div className="contact-form-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <div className="contact-form-header">
                <MessageSquare size={32} className="form-header-icon" />
                <h2 className="form-title">Gửi Tin Nhắn Cho Chúng Tôi</h2>{" "}
                {/* Đã dịch */}
                <p className="form-subtitle">
                  Điền vào biểu mẫu dưới đây và chúng tôi sẽ phản hồi sớm nhất
                  có thể
                </p>{" "}
                {/* Đã dịch */}
              </div>

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Họ và Tên *</label>{" "}
                    {/* Đã dịch */}
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Nguyễn Văn A" // Đã dịch
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Địa Chỉ Email *</label>{" "}
                    {/* Đã dịch */}
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="ban@email.com" // Đã dịch
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Số Điện Thoại</label>{" "}
                    {/* Đã dịch */}
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Chủ Đề *</label>{" "}
                    {/* Đã dịch */}
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className="form-input"
                      required
                    >
                      <option value="">Chọn một chủ đề</option> {/* Đã dịch */}
                      <option value="booking">Thắc mắc về Đặt tour</option>{" "}
                      {/* Đã dịch */}
                      <option value="general">Câu hỏi chung</option>{" "}
                      {/* Đã dịch */}
                      <option value="support">Hỗ trợ Khách hàng</option>{" "}
                      {/* Đã dịch */}
                      <option value="partnership">Hợp tác</option>{" "}
                      {/* Đã dịch */}
                      <option value="other">Khác</option> {/* Đã dịch */}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Nội Dung *</label>{" "}
                  {/* Đã dịch */}
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="Hãy cho chúng tôi biết thêm về thắc mắc của bạn..." // Đã dịch
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="form-submit-btn">
                  <Send size={20} />
                  Gửi Tin Nhắn {/* Đã dịch */}
                </button>
              </form>
            </div>

            {/* Map & Info */}
            <div className="contact-map-wrapper">
              <div className="contact-map">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.019324449964!2d-122.41941492346563!3d37.77492971300054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter%20HQ!5e0!3m2!1sen!2sus!4v1699564345678!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="TravelQuest Office Location"
                ></iframe>
              </div>

              <div className="social-links">
                <h3 className="social-title">Theo Dõi Chúng Tôi</h3>{" "}
                {/* Đã dịch */}
                <div className="social-icons">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="social-icon"
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq-section">
        <div className="contact-container">
          <h2 className="section-title-center">Các Câu Hỏi Thường Gặp</h2>{" "}
          {/* Đã dịch */}
          <p className="section-subtitle-center">
            Giải đáp nhanh các thắc mắc phổ biến
          </p>{" "}
          {/* Đã dịch */}
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-card">
                <h3 className="faq-question">{faq.question}</h3>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default ContactPage;
