import React, { useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { useNavigate, Link, useRouteLoaderData } from "react-router";
import "./../assets/NavBar.css";

function getPhotoUrl(fileName) {
  return `/img/users/${fileName}`;
}

// Button Component
function Button({ text, btnClass, onClick, children }) {
  return (
    <button className={btnClass} onClick={onClick}>
      {text} {children}
    </button>
  );
}

// Brand Component
function Brand() {
  const navigate = useNavigate();

  return (
    <div className="navbar-brand" onClick={() => navigate("/")}>
      <div className="navbar-logo">
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="12" cy="12" r="10" stroke="#ff5722" strokeWidth="2" />
          <path d="M12 6L16 12L12 18L8 12L12 6Z" fill="#ff5722" />
        </svg>
      </div>
      <span className="navbar-brand-name">TravelQuest</span>
    </div>
  );
}

// Navigation Links Component
function NavLinks({ links, isMobile, onLinkClick }) {
  if (!links || links.length === 0) return null;

  return (
    <nav className={`navbar-links ${isMobile ? "mobile" : ""}`}>
      {links.map((link, index) => (
        <Link
          key={index}
          to={link.href || "#"}
          className="navbar-link"
          onClick={(e) => {
            if (onLinkClick) {
              e.preventDefault();
              onLinkClick(link);
            }
          }}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}

// User Navigation Component
function UserNav({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <div className="navbar-user-section">
      <div className="navbar-user">
        {user.photo ? (
          <img
            src={user.isGoogleAuth ? user.photo : getPhotoUrl(user.photo)}
            alt={user.name}
            className="user-avatar-img"
            onClick={() => navigate("/user")}
          />
        ) : (
          <div className="user-avatar">
            {user.name ? user.name.charAt(0).toUpperCase() : "U"}
          </div>
        )}
        <span className="user-name">{user.name || "Guest"}</span>
      </div>
      <button className="navbar-logout" onClick={onLogout}>
        <LogOut size={20} />
        <span className="logout-text">Log out</span>
      </button>
    </div>
  );
}

// Auth Buttons Component
function AuthButtons() {
  const navigate = useNavigate();

  return (
    <div className="auth-btn">
      <Button
        text="Đăng nhập"
        btnClass="signin-btn"
        onClick={() => navigate("/auth")}
      />
      <Button
        text="Đăng ký"
        btnClass="signup-btn"
        onClick={() => navigate("/auth")}
      />
    </div>
  );
}

// Main NavBar Component
function NavBar({
  pageTitle = "",
  links = [],
  onSignIn,
  onSignUp,
  onLinkClick,
  variant = "default", // "default" | "transparent" | "solid"
  showMobileMenu = true,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navigate = useNavigate();
  const user = useRouteLoaderData("root");

  async function onLogout() {
    try {
      const res = await fetch("/api/v1/users/logout");
      if (!res.ok) {
        throw new Error("Logout failed !");
      }
      window.location.replace("/");
    } catch (err) {
      console.log(err.message);
    }
  }

  return (
    <div className={`navbar navbar-${variant}`}>
      <div className={`navbar-container `}>
        {/* Brand */}
        <Brand />

        {/* Desktop Navigation Links */}
        {links.length > 0 && (
          <div className="navbar-links-desktop">
            <NavLinks links={links} onLinkClick={onLinkClick} />
          </div>
        )}

        {/* Page Title (optional, for specific pages) */}
        {pageTitle && <h2 className="navbar-title">{pageTitle}</h2>}

        {/* Desktop User/Auth Section */}
        <div className="navbar-actions-desktop">
          {user ? (
            <UserNav user={user} onLogout={onLogout} />
          ) : (
            <AuthButtons onSignIn={onSignIn} onSignUp={onSignUp} />
          )}
        </div>

        {/* Mobile Menu Button */}
        {showMobileMenu && (
          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        )}
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && isMobileMenuOpen && (
        <div className="mobile-menu">
          {/* Mobile Navigation Links */}
          {links.length > 0 && (
            <NavLinks
              links={links}
              isMobile={true}
              onLinkClick={(link) => {
                if (onLinkClick) onLinkClick(link);
                setIsMobileMenuOpen(false);
              }}
            />
          )}

          {/* Mobile User/Auth Section */}
          <div className="mobile-menu-actions">
            {user ? (
              <>
                <div className="mobile-user-info">
                  {user.photo ? (
                    <img
                      src={getPhotoUrl(user.photo)}
                      alt={user.name}
                      className="user-avatar-img"
                      onClick={() => navigate("/user")}
                    />
                  ) : (
                    <div className="user-avatar">
                      {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                  )}
                  <span className="user-name">{user.name || "Guest"}</span>
                </div>
                <button
                  className="navbar-logout mobile"
                  onClick={() => {
                    if (onLogout) onLogout();
                    setIsMobileMenuOpen(false);
                  }}
                >
                  <LogOut size={20} />
                  <span>Log out</span>
                </button>
              </>
            ) : (
              <div className="mobile-auth-buttons">
                <Link className="signin-btn mobile" to="/auth">
                  Đăng nhập
                </Link>
                <Link className="signup-btn mobile" to="/auth">
                  Đăng ký
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NavBar;
