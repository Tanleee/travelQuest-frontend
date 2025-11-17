import React, { useState, useEffect } from "react";
import { Search, SlidersHorizontal, X, Check } from "lucide-react";
import TourCard from "./../components/TourCard";
import "./../assets/Tours.css";

// Component for Sort Dropdown
function SortDropdown({
  selectedSort,
  showSortDropdown,
  setShowSortDropdown,
  sortOptions,
  handleSortSelect,
}) {
  return (
    <div className="sort-dropdown-container">
      <button
        className="sort-dropdown-btn"
        onClick={() => setShowSortDropdown(!showSortDropdown)}
      >
        <span>{selectedSort}</span>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className={showSortDropdown ? "rotate" : ""}
        >
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </button>

      {showSortDropdown && (
        <>
          <div
            className="dropdown-overlay"
            onClick={() => setShowSortDropdown(false)}
          />
          <div className="sort-dropdown-menu">
            {sortOptions.map((option) => (
              <div
                key={option}
                className="sort-option"
                onClick={() => handleSortSelect(option)}
              >
                {selectedSort === option && (
                  <Check size={18} className="check-icon" />
                )}
                <span>{option}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// Component for Search Controls (Filters button + Sort dropdown)
function SearchControls({
  selectedSort,
  showSortDropdown,
  setShowSortDropdown,
  sortOptions,
  setShowFilters,
  handleSortSelect,
}) {
  return (
    <div className="search-controls">
      <button
        className="filter-btn-mobile"
        onClick={() => setShowFilters(true)}
      >
        <SlidersHorizontal size={20} />
        <span>Lọc</span> {/* Đã dịch: Filters */}
      </button>

      <SortDropdown
        selectedSort={selectedSort}
        showSortDropdown={showSortDropdown}
        setShowSortDropdown={setShowSortDropdown}
        sortOptions={sortOptions}
        handleSortSelect={handleSortSelect}
      />
    </div>
  );
}

// Component for Filter Sidebar
function FilterSidebar({
  showFilters,
  setShowFilters,
  filters,
  handleFilterChange,
  handleClearFilters,
}) {
  const [openDropdown, setOpenDropdown] = useState(null);

  const difficultyOptions = ["Tất cả", "Dễ", "Trung bình", "Khó"]; // Đã dịch

  const durationOptions = [
    "Mọi khoảng thời gian", // Đã dịch: Any duration
    "1-3 ngày",
    "4-7 ngày",
    "8-14 ngày",
    "15+ ngày",
  ];

  if (!showFilters) return null;

  return (
    <>
      <div className="filter-overlay" onClick={() => setShowFilters(false)} />
      <div className="filter-sidebar">
        <div className="filter-header">
          <h2 className="filter-title">Bộ Lọc Tour</h2>{" "}
          {/* Đã dịch: Filter Tours */}
          <button className="close-btn" onClick={() => setShowFilters(false)}>
            <X size={24} />
          </button>
        </div>
        <p className="filter-subtitle">
          Tinh chỉnh tìm kiếm để tìm tour hoàn hảo
        </p>{" "}
        {/* Đã dịch: Refine your search to find the perfect tour */}
        <CustomDropdown
          label="Mức Độ Khó" // Đã dịch: Difficulty Level
          value={filters.difficulty}
          options={difficultyOptions}
          onChange={(value) => handleFilterChange("difficulty", value)}
          isOpen={openDropdown === "difficulty"}
          onToggle={() =>
            setOpenDropdown(openDropdown === "difficulty" ? null : "difficulty")
          }
        />
        <CustomDropdown
          label="Thời Lượng Tour" // Đã dịch: Tour Duration
          value={filters.duration}
          options={durationOptions}
          onChange={(value) => handleFilterChange("duration", value)}
          isOpen={openDropdown === "duration"}
          onToggle={() =>
            setOpenDropdown(openDropdown === "duration" ? null : "duration")
          }
        />
        <div className="filter-section">
          <label className="filter-label">Khoảng Giá</label>{" "}
          {/* Đã dịch: Price Range */}
          <div className="price-inputs">
            <div className="price-input-group">
              <label className="price-label">Giá Tối Thiểu</label>{" "}
              {/* Đã dịch: Min Price */}
              <div className="price-input-wrapper">
                <span className="currency-symbol">₫</span>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) =>
                    handleFilterChange("minPrice", e.target.value)
                  }
                  className="price-input"
                />
              </div>
            </div>

            <div className="price-input-group">
              <label className="price-label">Giá Tối Đa</label>{" "}
              {/* Đã dịch: Max Price */}
              <div className="price-input-wrapper">
                <span className="currency-symbol">₫</span>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) =>
                    handleFilterChange("maxPrice", e.target.value)
                  }
                  className="price-input"
                />
              </div>
            </div>
          </div>
          <p className="price-info">
            Hiển thị tour từ ₫{filters.minPrice} đến ₫{filters.maxPrice}
          </p>{" "}
          {/* Đã dịch: Showing tours from... */}
        </div>
        <button className="clear-filters-btn" onClick={handleClearFilters}>
          <X size={18} />
          <span>Xóa Tất Cả Bộ Lọc</span> {/* Đã dịch: Clear All Filters */}
        </button>
      </div>
    </>
  );
}

// Component for Custom Dropdown
function CustomDropdown({ label, value, options, onChange, isOpen, onToggle }) {
  // Format display value - Cần điều chỉnh logic hiển thị cho phù hợp với tiếng Việt
  const displayValue =
    value === "Tất cả" || value === "Mọi khoảng thời gian"
      ? value
      : value.charAt(0).toUpperCase() + value.slice(1);

  return (
    <div className="filter-section">
      <label className="filter-label">{label}</label>
      <div className="custom-dropdown-container">
        <button
          className="custom-dropdown-btn"
          onClick={onToggle}
          type="button"
        >
          <span>{displayValue}</span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={isOpen ? "rotate" : ""}
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </button>

        {isOpen && (
          <>
            <div className="dropdown-overlay-local" onClick={onToggle} />
            <div className="custom-dropdown-menu">
              {options.map((option) => {
                // Điều chỉnh logic hiển thị cho tiếng Việt
                const displayOption =
                  option === "Tất cả" || option === "Mọi khoảng thời gian"
                    ? option
                    : option.charAt(0).toUpperCase() + option.slice(1);

                return (
                  <div
                    key={option}
                    className="custom-dropdown-option"
                    onClick={() => {
                      onChange(option);
                      onToggle();
                    }}
                  >
                    {value === option && (
                      <Check size={18} className="check-icon" />
                    )}
                    <span>{displayOption}</span>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// Component for Desktop Filter Panel
function DesktopFilterPanel({
  filters,
  handleFilterChange,
  handleClearFilters,
}) {
  const [openDropdown, setOpenDropdown] = useState(null);

  const difficultyOptions = ["Tất cả", "Dễ", "Trung bình", "Khó"]; // Đã dịch

  const durationOptions = [
    "Mọi khoảng thời gian", // Đã dịch
    "1-3 ngày",
    "4-7 ngày",
    "8-14 ngày",
    "15+ ngày",
  ];

  return (
    <div className="filter-panel-desktop">
      <h2 className="filter-title">Bộ Lọc</h2> {/* Đã dịch: Filters */}
      <CustomDropdown
        label="Mức Độ Khó" // Đã dịch: Difficulty Level
        value={filters.difficulty}
        options={difficultyOptions}
        onChange={(value) => handleFilterChange("difficulty", value)}
        isOpen={openDropdown === "difficulty"}
        onToggle={() =>
          setOpenDropdown(openDropdown === "difficulty" ? null : "difficulty")
        }
      />
      <CustomDropdown
        label="Thời Lượng Tour" // Đã dịch: Tour Duration
        value={filters.duration}
        options={durationOptions}
        onChange={(value) => handleFilterChange("duration", value)}
        isOpen={openDropdown === "duration"}
        onToggle={() =>
          setOpenDropdown(openDropdown === "duration" ? null : "duration")
        }
      />
      <div className="filter-section">
        <label className="filter-label">Khoảng Giá</label>{" "}
        {/* Đã dịch: Price Range */}
        <div className="price-inputs">
          <div className="price-input-group">
            <label className="price-label">Giá Tối Thiểu</label>{" "}
            {/* Đã dịch: Min Price */}
            <div className="price-input-wrapper">
              <span className="currency-symbol">₫</span>
              <input
                type="number"
                value={filters.minPrice}
                onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                className="price-input"
              />
            </div>
          </div>

          <div className="price-input-group">
            <label className="price-label">Giá Tối Đa</label>{" "}
            {/* Đã dịch: Max Price */}
            <div className="price-input-wrapper">
              <span className="currency-symbol">₫</span>
              <input
                type="number"
                value={filters.maxPrice}
                onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                className="price-input"
              />
            </div>
          </div>
        </div>
        <p className="price-info">
          Hiển thị tour từ ₫{filters.minPrice} đến ₫{filters.maxPrice}
        </p>{" "}
        {/* Đã dịch: Showing tours from... */}
      </div>
      <button className="clear-filters-btn" onClick={handleClearFilters}>
        <X size={18} />
        <span>Xóa Tất Cả Bộ Lọc</span> {/* Đã dịch: Clear All Filters */}
      </button>
    </div>
  );
}

// Main SearchBar Component
function SearchBar({ tours = [] }) {
  const [showFilters, setShowFilters] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [selectedSort, setSelectedSort] = useState("Nổi bật"); // Đã dịch: Featured
  const [query, setQuery] = useState("");
  const [filteredTours, setFilteredTours] = useState(tours);

  const [filters, setFilters] = useState({
    difficulty: "Tất cả", // Đã dịch
    duration: "Mọi khoảng thời gian", // Đã dịch
    minPrice: 0,
    maxPrice: 50000000, // 50 triệu VND
  });

  const sortOptions = [
    "Nổi bật",
    "Giá: Thấp đến Cao",
    "Giá: Cao đến Thấp",
    "Đánh giá Cao nhất",
    "Thời lượng: Ngắn đến Dài",
    "Thời lượng: Dài đến Ngắn",
  ];

  // Filter and sort tours whenever dependencies change
  useEffect(() => {
    let result = [...tours];

    // Apply search query
    if (query.trim()) {
      const searchLower = query.toLowerCase();
      result = result.filter(
        (tour) =>
          tour.name.toLowerCase().includes(searchLower) ||
          tour.startLocation?.description
            ?.toLowerCase()
            .includes(searchLower) ||
          tour.summary?.toLowerCase().includes(searchLower)
      );
    }

    // Apply difficulty filter
    if (filters.difficulty !== "Tất cả") {
      const difficultyMap = {
        Dễ: "easy",
        "Trung bình": "medium",
        Khó: "difficult",
      };
      const normalizedDifficulty =
        difficultyMap[filters.difficulty] || filters.difficulty;
      result = result.filter(
        (tour) =>
          tour.difficulty.toLowerCase() === normalizedDifficulty.toLowerCase()
      );
    }

    // Apply duration filter
    if (filters.duration !== "Mọi khoảng thời gian") {
      result = result.filter((tour) => {
        const duration = tour.duration;
        switch (filters.duration) {
          case "1-3 ngày":
            return duration >= 1 && duration <= 3;
          case "4-7 ngày":
            return duration >= 4 && duration <= 7;
          case "8-14 ngày":
            return duration >= 8 && duration <= 14;
          case "15+ ngày":
            return duration >= 15;
          default:
            return true;
        }
      });
    }

    // Apply price filter
    const minPrice = parseFloat(filters.minPrice) || 0;
    const maxPrice = parseFloat(filters.maxPrice) || Infinity;
    result = result.filter(
      (tour) => tour.price >= minPrice && tour.price <= maxPrice
    );

    // Apply sorting
    switch (selectedSort) {
      case "Giá: Thấp đến Cao":
        result.sort((a, b) => a.price - b.price);
        break;
      case "Giá: Cao đến Thấp":
        result.sort((a, b) => b.price - a.price);
        break;
      case "Đánh giá Cao nhất":
        result.sort(
          (a, b) => (b.ratingsAverage || 0) - (a.ratingsAverage || 0)
        );
        break;
      case "Thời lượng: Ngắn đến Dài":
        result.sort((a, b) => a.duration - b.duration);
        break;
      case "Thời lượng: Dài đến Ngắn":
        result.sort((a, b) => b.duration - a.duration);
        break;
      default:
        // Nổi bật (Featured) - giữ nguyên thứ tự ban đầu hoặc sắp xếp theo đánh giá
        result.sort(
          (a, b) => (b.ratingsAverage || 0) - (a.ratingsAverage || 0)
        );
    }

    setFilteredTours(result);
  }, [tours, query, filters, selectedSort]);

  const handleClearFilters = () => {
    const defaultFilters = {
      difficulty: "Tất cả", // Đã dịch
      duration: "Mọi khoảng thời gian", // Đã dịch
      minPrice: 0,
      maxPrice: 5000,
    };
    setFilters(defaultFilters);
    setQuery("");
  };

  const handleSortSelect = (option) => {
    setSelectedSort(option);
    setShowSortDropdown(false);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="search-bar-wrapper">
      <DesktopFilterPanel
        filters={filters}
        handleFilterChange={handleFilterChange}
        handleClearFilters={handleClearFilters}
      />

      <div className="search-bar-content">
        <div className="search-bar-container">
          <div className="search-box">
            <Search className="search-icon" size={20} />
            <input
              type="text"
              placeholder="Tìm kiếm tour theo điểm đến, tên..." // Đã dịch: Search tours by destination, name...
              className="search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <SearchControls
            selectedSort={selectedSort}
            showSortDropdown={showSortDropdown}
            setShowSortDropdown={setShowSortDropdown}
            sortOptions={sortOptions}
            setShowFilters={setShowFilters}
            handleSortSelect={handleSortSelect}
          />
        </div>
        <div className="tours-count">
          {filteredTours.length} {filteredTours.length === 1 ? "tour" : "tour"}{" "}
          được tìm thấy
        </div>{" "}
        {/* Đã dịch: {filteredTours.length} {filteredTours.length === 1 ? "tour" : "tours"} found */}
        {/* Tours Grid */}
        <div className="tours-grid">
          {filteredTours.length > 0 ? (
            filteredTours.map((tour) => (
              <TourCard key={tour.id || tour._id} tour={tour} />
            ))
          ) : (
            <div
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "40px 20px",
                color: "#666",
              }}
            >
              <p style={{ fontSize: "18px", marginBottom: "10px" }}>
                Không tìm thấy tour nào
              </p>{" "}
              {/* Đã dịch: No tours found */}
              <p>Hãy thử điều chỉnh bộ lọc hoặc từ khóa tìm kiếm</p>{" "}
              {/* Đã dịch: Try adjusting your filters or search query */}
            </div>
          )}
        </div>
        <FilterSidebar
          showFilters={showFilters}
          setShowFilters={setShowFilters}
          filters={filters}
          handleFilterChange={handleFilterChange}
          handleClearFilters={handleClearFilters}
        />
      </div>
    </div>
  );
}

export default SearchBar;
