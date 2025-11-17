import React, { useState } from "react";
import { Mail, X, ArrowLeft, Check } from "lucide-react";
import "./../assets/ForgotPasswordModal.css";
import axios from "axios";

export default function ForgotPasswordModal({
  isOpen,
  setIsOpen,
  showSuccess,
  showError,
}) {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await axios.post("/api/v1/users/forgotPassword", {
        email: email,
      });

      // Kiểm tra response.data.status thay vì res.status
      if (res.data.status === "success") {
        setIsSubmitted(true);
        showSuccess(res.data.message || "Email đã được gửi!", 2000);
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "Đã có lỗi xảy ra";
      showError(errorMessage, 2000);
    } finally {
      setIsLoading(false);
    }
  }

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => {
      setIsSubmitted(false);
      setEmail("");
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <button onClick={handleClose} className="modal-close-button">
            <X size={20} />
          </button>

          <div className="header-content">
            <div className="icon-container">
              <Mail className="icon" size={24} />
            </div>
            <div>
              <h2 className="modal-title">
                {isSubmitted ? "Kiểm Tra Email" : "Quên Mật Khẩu"}
              </h2>
              <p className="modal-subtitle">
                {isSubmitted
                  ? "Email đã được gửi"
                  : "Khôi phục tài khoản của bạn"}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="modal-body">
          {!isSubmitted ? (
            <>
              <p className="description">
                Nhập địa chỉ email của bạn và chúng tôi sẽ gửi link khôi phục
                mật khẩu để bạn có thể đặt lại mật khẩu mới.
              </p>

              <div className="form-container">
                <div>
                  <label className="form-label">Địa Chỉ Email</label>
                  <div className="input-wrapper">
                    <Mail className="input-icon" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ban@example.com"
                      className="email-input"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSubmit}
                  disabled={isLoading || !email}
                  className="modal-submit-button"
                >
                  {isLoading ? (
                    <>
                      <div className="modal-spinner"></div>
                      <span>Đang gửi...</span>
                    </>
                  ) : (
                    "Gửi Link Khôi Phục"
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="success-container">
              <div className="success-icon">
                <Check className="check-icon" size={32} />
              </div>

              <h3 className="success-title">Email Đã Được Gửi!</h3>

              <p className="success-text">
                Chúng tôi đã gửi link khôi phục mật khẩu đến
              </p>
              <p className="email-display">{email}</p>

              <div className="info-box">
                <p className="info-title">
                  <strong>Lưu ý:</strong>
                </p>
                <ul className="info-list">
                  <li>Kiểm tra cả hộp thư spam/junk</li>
                  <li>Link có hiệu lực trong 10 phút</li>
                  <li>Không chia sẻ link với người khác</li>
                </ul>
              </div>

              <button onClick={handleClose} className="modal-submit-button">
                Đã Hiểu
              </button>

              <button
                onClick={() => setIsSubmitted(false)}
                className="resend-button"
              >
                Không nhận được email? Gửi lại
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {!isSubmitted && (
          <div className="modal-footer">
            <div className="footer-content">
              <p className="footer-text">
                <strong>Gặp vấn đề?</strong> Liên hệ{" "}
                <a
                  href="mailto:support@travelquest.com"
                  className="support-link"
                >
                  support@travelquest.com
                </a>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
