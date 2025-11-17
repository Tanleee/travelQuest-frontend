import { GoogleLogin } from "@react-oauth/google";

import React, { useRef, useState } from "react";
import { useNavigate } from "react-router";
import {
  User,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";
import axios from "axios";

import useAlert from "./../hooks/useAlert";
import ShowAlert from "./../components/ShowAlert";
import ForgotPasswordModal from "../components/ForgotPasswordModal";
import AccountRecoveryModal from "../components/AccountRecoveryModal";
import validatePassword from "./../utils/validatePassword";

import "./../assets/AuthPage.css";

function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isRecoverModalOpen, setIsRecoverModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    rememberMe: false,
    agreeToTerms: false,
  });
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();
  const isSendingRef = useRef(false);

  const { alert, showSuccess, showError, hideAlert } = useAlert();

  const handleRecover = async () => {
    try {
      const { data } = await axios.patch("/api/v1/users/recover-account", {
        email: formData.email,
      });

      if (data.status === "success") {
        showSuccess(data.message, 2000);
      }
    } catch (err) {
      showError(err.response.data.message, 2000);
    } finally {
      setIsRecoverModalOpen(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const isFormValid = () => {
    if (isSignUp) {
      return (
        formData.fullName.trim() !== "" &&
        formData.email.trim() !== "" &&
        formData.password.trim() !== "" &&
        formData.confirmPassword.trim() !== "" &&
        validatePassword(formData.password) &&
        formData.password === formData.confirmPassword &&
        formData.agreeToTerms
      );
    } else {
      return formData.email.trim() !== "" && formData.password.trim() !== "";
    }
  };

  async function login(email, password) {
    try {
      const result = await axios({
        method: "post",
        url: "/api/v1/users/login",
        data: {
          email,
          password,
        },
        withCredentials: true,
      });

      if (result.data.status === "success") {
        showSuccess("Đăng nhập thành công", 2000);
        setTimeout(() => {
          document.location.href = "/";
        }, 2000);
      }
    } catch (err) {
      if (err.status === 403) {
        setIsRecoverModalOpen(true);
      } else {
        showError(err.response.data.message, 2000);
      }
      isSendingRef.current = false;
      setIsSending(false);
    }
  }

  async function signup(name, email, password, passwordConfirm) {
    try {
      const result = await axios({
        method: "post",
        url: "api/v1/users/signup",
        data: {
          name,
          email,
          password,
          passwordConfirm,
        },
        withCredentials: true,
      });

      if (result.data.status === "success") {
        showSuccess("Đăng ký thành công", 2000);
        setTimeout(() => {
          document.location.href = "/";
        }, 2000);
        // Không reset isSending vì sẽ redirect
      }
    } catch (err) {
      showError(err.response.data.message, 2000);
      // Reset NGAY LẬP TỨC khi có lỗi
      isSendingRef.current = false;
      setIsSending(false);
    }
  }

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const result = await axios({
        method: "post",
        url: "/api/v1/users/google-auth",
        data: {
          credential: credentialResponse.credential,
          isSignUp: isSignUp,
        },
        withCredentials: true,
      });

      if (result.data.status === "success") {
        showSuccess(
          isSignUp ? "Đăng ký thành công" : "Đăng nhập thành công",
          2000
        );
        setTimeout(() => {
          document.location.href = "/";
        }, 2000);
      }
    } catch (err) {
      if (err.status === 403) {
        setFormData({ ...formData, email: err.response.data.message });
        setIsRecoverModalOpen(true);
      } else {
        showError(err.response.data.message, 2000);
      }
    }
  };

  const handleGoogleError = () => {
    showError("Đăng nhập Google thất bại", 2000);
  };

  const handleSubmit = () => {
    if (isSendingRef.current) {
      return;
    }

    if (isFormValid()) {
      isSendingRef.current = true;
      setIsSending(true);

      if (isSignUp) {
        signup(
          formData.fullName,
          formData.email,
          formData.password,
          formData.confirmPassword
        );
      } else {
        login(formData.email, formData.password);
      }
    }
  };

  const toggleAuthMode = () => {
    setIsSignUp(!isSignUp);
    setFormData({
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      rememberMe: false,
      agreeToTerms: false,
    });
  };

  const handleBack = () => {
    navigate("/");
  };

  const isDesktop = window.innerWidth >= 1024;

  const getConfirmPasswordMessage = () => {
    if (!formData.confirmPassword) return null;

    if (formData.password !== formData.confirmPassword) {
      return <small style={{ color: "#dc2626" }}>Mật khẩu không khớp</small>; // Đã dịch
    }

    return <small style={{ color: "#16a34a" }}>Mật khẩu khớp ✓</small>; // Đã dịch
  };

  return (
    <>
      {alert && (
        <ShowAlert
          type={alert.type}
          message={alert.message}
          duration={alert.duration}
          onClose={hideAlert}
        />
      )}

      {isOpen && (
        <ForgotPasswordModal
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          showError={showError}
          showSuccess={showSuccess}
        />
      )}

      <AccountRecoveryModal
        isOpen={isRecoverModalOpen}
        onClose={() => setIsRecoverModalOpen(false)}
        onRecover={handleRecover}
        userEmail={formData.email}
      />

      <button
        className="auth-back-button"
        onClick={handleBack}
        aria-label="Quay lại"
      >
        {" "}
        <ArrowLeft size={24} />
      </button>

      <div className="auth-container">
        <div className="auth-wrapper">
          <div
            className="form-section"
            style={{
              transform: isDesktop
                ? isSignUp
                  ? "translateX(100%)"
                  : "translateX(0)"
                : "none",
              transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div className="form-content">
              <div className="logo-container">
                <div className="logo-circle">
                  <svg
                    width="32"
                    height="32"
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
              </div>

              <div className="header">
                <h1 className="auth-title">
                  {isSignUp ? "Tạo Tài Khoản" : "Chào Mừng Trở Lại"}{" "}
                </h1>
                <p className="subtitle">
                  {isSignUp
                    ? "Bắt đầu chuyến phiêu lưu của bạn ngay hôm nay"
                    : "Đăng nhập để tiếp tục khám phá"}{" "}
                </p>
              </div>

              <div className="form-fields">
                {isSignUp && (
                  <div className="field-group">
                    <label className="field-label">Họ và Tên</label>{" "}
                    <div className="input-wrapper">
                      <User className="input-icon" size={20} />
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Nguyễn Văn A"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="input-field"
                        disabled={isSending}
                      />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div className="field-group">
                  <label className="field-label">Địa Chỉ Email</label>{" "}
                  {/* Đã dịch */}
                  <div className="input-wrapper">
                    <Mail className="input-icon" size={20} />
                    <input
                      type="email"
                      name="email"
                      placeholder="ban@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="input-field"
                      disabled={isSending}
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="field-group">
                  <label className="field-label">Mật Khẩu</label>{" "}
                  {/* Đã dịch */}
                  <div className="input-wrapper">
                    <Lock className="input-icon" size={20} />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="input-field password-field"
                      autoComplete="new-password"
                      minLength={8}
                      maxLength={64}
                      disabled={isSending}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="toggle-password"
                      disabled={isSending}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {isSignUp &&
                    (!validatePassword(formData.password) ? (
                      <small style={{ color: "#dc2626 " }}>
                        Mật khẩu phải bao gồm: 8+ ký tự, chữ hoa, chữ thường,
                        số, và ký tự đặc biệt (!@#$...)
                      </small> // Đã dịch
                    ) : (
                      <small style={{ color: "#16a34a" }}>
                        Mật khẩu mạnh ✓
                      </small> // Đã dịch
                    ))}
                </div>

                {/* Confirm Password */}
                {isSignUp && (
                  <div className="field-group">
                    <label className="field-label">Xác Nhận Mật Khẩu</label>{" "}
                    {/* Đã dịch */}
                    <div className="input-wrapper">
                      <Lock className="input-icon" size={20} />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        placeholder="••••••••"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        className="input-field password-field"
                        disabled={isSending}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="toggle-password"
                        disabled={isSending}
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </button>
                    </div>
                    {formData.confirmPassword && getConfirmPasswordMessage()}
                  </div>
                )}

                {/* Options */}
                <div className="options-section">
                  {isSignUp ? (
                    <label className="checkbox-label terms-label">
                      <input
                        type="checkbox"
                        name="agreeToTerms"
                        checked={formData.agreeToTerms}
                        onChange={handleInputChange}
                        className="checkbox-input"
                        disabled={isSending}
                      />
                      <span>
                        Tôi đồng ý với {/* Đã dịch */}
                        <a href="#" className="link">
                          Điều Khoản Dịch Vụ
                        </a>{" "}
                        và {/* Đã dịch */}
                        <a href="#" className="link">
                          Chính Sách Bảo Mật
                        </a>{" "}
                        {/* Đã dịch */}
                      </span>
                    </label>
                  ) : (
                    <div className="remember-forgot">
                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          name="rememberMe"
                          checked={formData.rememberMe}
                          onChange={handleInputChange}
                          className="checkbox-input"
                          disabled={isSending}
                        />
                        <span>Ghi nhớ tôi</span> {/* Đã dịch */}
                      </label>
                      <a
                        href="#"
                        className="link"
                        onClick={() => setIsOpen(true)}
                      >
                        Quên mật khẩu?
                      </a>{" "}
                      {/* Đã dịch */}
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  className="auth-submit-button"
                  disabled={!isFormValid() || isSending}
                  style={{
                    opacity: isFormValid() && !isSending ? 1 : 0.6,
                    cursor:
                      isFormValid() && !isSending ? "pointer" : "not-allowed",
                    background:
                      isFormValid() && !isSending
                        ? "linear-gradient(135deg, #ff5722 0%, #f4511e 100%)"
                        : "#ff8a65",
                  }}
                >
                  {isSending ? (
                    <>
                      <span
                        style={{
                          display: "inline-block",
                          width: "16px",
                          height: "16px",
                          border: "2px solid #ffffff",
                          borderTopColor: "transparent",
                          borderRadius: "50%",
                          animation: "spin 0.6s linear infinite",
                          marginRight: "8px",
                        }}
                      ></span>
                      {isSignUp ? "Đang Tạo..." : "Đang Đăng Nhập..."}{" "}
                      {/* Đã dịch */}
                    </>
                  ) : (
                    <>
                      {isSignUp ? "Tạo Tài Khoản" : "Đăng Nhập"} {/* Đã dịch */}
                      <ArrowRight size={20} />
                    </>
                  )}
                </button>

                {/* Divider */}
                <div className="divider">
                  <div className="divider-line left"></div>
                  <div className="divider-line right"></div>
                  <span className="divider-text">HOẶC TIẾP TỤC VỚI</span>{" "}
                  {/* Đã dịch */}
                </div>

                {/* Social Buttons */}
                <div className="social-buttons">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    text={isSignUp ? "signup_with" : "signin_with"}
                    shape="pill"
                    theme="outline"
                    size="large"
                  />
                  <button className="social-button" disabled={isSending}>
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="#1877F2"
                    >
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Facebook
                  </button>
                </div>

                {/* Toggle */}
                <div className="toggle-section">
                  <p className="toggle-text">
                    {isSignUp ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
                    <button
                      onClick={toggleAuthMode}
                      className="toggle-button"
                      disabled={isSending}
                    >
                      {isSignUp ? "Đăng nhập" : "Đăng ký"} {/* Đã dịch */}
                    </button>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Section - Only on desktop */}
          {isDesktop && (
            <div
              className="image-section"
              style={{
                transform: isSignUp ? "translateX(-100%)" : "translateX(0)",
                transition: "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <div className="image-overlay"></div>
              <div className="image-content">
                <h2 className="brand-title">TravelQuest</h2>
                <p className="brand-description">
                  Khám phá những hành trình khó quên đến các điểm đến tuyệt đẹp
                  nhất miền Trung Việt Nam
                </p>{" "}
                {/* Đã dịch */}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default AuthPage;
