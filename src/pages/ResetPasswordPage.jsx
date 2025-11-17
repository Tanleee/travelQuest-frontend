import React, { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Lock, Eye, EyeOff, Check, X } from "lucide-react";
import ShowAlert from "../components/ShowAlert";
import useAlert from "../hooks/useAlert";

import axios from "axios";

import validatePassword from "../utils/validatePassword";
import "./../assets/ResetPassword.css";

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();

  // ✅ Sửa: useAlert trả về object, không phải array
  const { alert, showSuccess, showError, hideAlert } = useAlert();

  const [formData, setFormData] = useState({
    password: "",
    passwordConfirm: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!validatePassword(formData.password)) {
      showError(
        "Mật khẩu phải bao gồm: 8+ ký tự, chữ hoa, chữ thường, số, và ký tự đặc biệt",
        3000
      );
      return;
    }

    if (formData.password !== formData.passwordConfirm) {
      showError("Mật khẩu xác nhận không khớp", 3000);
      return;
    }

    setIsLoading(true);

    try {
      const res = await axios({
        method: "patch",
        url: `/api/v1/users/resetPassword/${token}`,
        data: {
          password: formData.password,
          passwordConfirm: formData.passwordConfirm,
        },
        withCredentials: true,
      });

      if (res.data.status === "success") {
        setSuccess(true);
        showSuccess("Đặt lại mật khẩu thành công!", 2000);

        // Redirect sau 2.5 giây (sau khi alert hiển thị xong)
        setTimeout(() => {
          navigate("/auth");
        }, 2500);
      }
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        "Link không hợp lệ hoặc đã hết hạn. Vui lòng thử lại!";

      showError(errorMessage, 4000);
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = () =>
    formData.password &&
    formData.passwordConfirm &&
    validatePassword(formData.password) &&
    formData.password === formData.passwordConfirm;

  // Success State
  if (success) {
    return (
      <>
        {alert && (
          <ShowAlert
            message={alert.message}
            type={alert.type}
            duration={alert.duration}
            onClose={hideAlert}
          />
        )}
        <div className="container">
          <div className="card">
            <div className="successIcon">
              <Check size={64} color="#16a34a" />
            </div>
            <h1 className="title">Đặt Lại Mật Khẩu Thành Công!</h1>
            <p className="subtitle">
              Mật khẩu của bạn đã được cập nhật. Đang chuyển hướng đến trang
              đăng nhập...
            </p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {alert && (
        <ShowAlert
          message={alert.message}
          type={alert.type}
          duration={alert.duration}
          onClose={hideAlert}
        />
      )}
      <div className="container">
        <div className="card">
          {/* Header */}
          <div className="header">
            <div className="iconContainer">
              <Lock size={32} color="#ff5722" />
            </div>
            <h1 className="title">Đặt Lại Mật Khẩu</h1>
            <p className="subtitle">Nhập mật khẩu mới cho tài khoản của bạn</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="form">
            {/* Password Field */}
            <div className="fieldGroup">
              <label className="label">Mật Khẩu Mới</label>
              <div className="inputWrapper">
                <Lock className="inputIcon" size={20} />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input"
                  required
                  disabled={isLoading}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="toggleButton"
                  disabled={isLoading}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              {formData.password && (
                <small
                  className={
                    validatePassword(formData.password)
                      ? "text-success"
                      : "text-error"
                  }
                >
                  {validatePassword(formData.password)
                    ? "Mật khẩu mạnh ✓"
                    : "Mật khẩu phải bao gồm: 8+ ký tự, chữ hoa, chữ thường, số, và ký tự đặc biệt"}
                </small>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="fieldGroup">
              <label className="label">Xác Nhận Mật Khẩu</label>
              <div className="inputWrapper">
                <Lock className="inputIcon" size={20} />
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="passwordConfirm"
                  value={formData.passwordConfirm}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="input"
                  required
                  disabled={isLoading}
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="toggleButton"
                  disabled={isLoading}
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {formData.passwordConfirm && (
                <small
                  className={
                    formData.password === formData.passwordConfirm
                      ? "text-success"
                      : "text-error"
                  }
                >
                  {formData.password === formData.passwordConfirm
                    ? "Mật khẩu khớp ✓"
                    : "Mật khẩu không khớp"}
                </small>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={!isFormValid() || isLoading}
              className="submitButton"
              style={{
                opacity: isFormValid() && !isLoading ? 1 : 0.6,
                cursor: isFormValid() && !isLoading ? "pointer" : "not-allowed",
              }}
            >
              {isLoading ? (
                <>
                  <span className="spinner"></span>
                  Đang xử lý...
                </>
              ) : (
                "Đặt Lại Mật Khẩu"
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="footer">
            <p className="footerText">
              Nhớ mật khẩu?{" "}
              <a href="/auth" className="link">
                Đăng nhập
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
