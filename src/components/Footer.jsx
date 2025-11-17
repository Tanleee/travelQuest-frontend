import React from "react";
import "./../assets/Footer.css";
import { useNavigate } from "react-router";

// Footer Component
function FooterSection({ title, items, links }) {
  const navigate = useNavigate();

  const handleClick = (link) => {
    if (link === "#" || link === "/#") {
      // Nếu link là # thì không làm gì
      return;
    }
    navigate(link);
  };

  return (
    <div className="footer-section">
      <h3 className="footer-section-title">{title}</h3>
      <ul className="footer-links">
        {items.map((item, index) => (
          <li key={index}>
            <span
              onClick={() => handleClick(links[index])}
              className="footer-link"
              style={{
                cursor:
                  links[index] === "#" || links[index] === "/#"
                    ? "default"
                    : "pointer",
              }}
            >
              {item}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const footerSections = [
    {
      title: "Công Ty",
      items: ["Về Chúng Tôi", "Tuyển Dụng", "Truyền Thông"],
      links: ["/about", "/#", "/#"], // ✅ ĐÃ ĐÚNG - /about ở vị trí đầu
    },
    {
      title: "Hỗ Trợ",
      items: ["Trung Tâm Trợ Giúp", "Liên Hệ", "Câu Hỏi Thường Gặp"],
      links: ["/#", "/contact", "/#"],
    },
    {
      title: "Pháp Lý",
      items: ["Chính Sách Bảo Mật", "Điều Khoản Dịch Vụ", "Chính Sách Cookie"],
      links: ["/#", "/#", "/#"],
    },
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand-section">
            <div className="footer-brand">
              <div className="footer-logo">
                <svg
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
              <span className="footer-brand-name">TravelQuest</span>
            </div>
            <p className="footer-brand-description">
              Khám phá những hành trình khó quên đến các điểm đến tuyệt đẹp nhất
              miền Trung Việt Nam.
            </p>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <FooterSection
              key={index}
              title={section.title}
              items={section.items}
              links={section.links}
            />
          ))}
        </div>

        {/* Copyright */}
        <div className="footer-copyright">
          <p className="footer-copyright-text">
            © 2025 TravelQuest. Tất cả các quyền được bảo lưu.
          </p>
        </div>
      </div>
    </footer>
  );
}
