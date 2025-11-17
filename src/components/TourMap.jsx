import React, { useEffect, useRef } from "react";
import { MapPin } from "lucide-react";

// Component để hiển thị bản đồ với các địa điểm tour
function TourMap({ locations, startLocation, tourName }) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);

  useEffect(() => {
    // Load Leaflet CSS and JS
    if (!document.getElementById("leaflet-css")) {
      const link = document.createElement("link");
      link.id = "leaflet-css";
      link.rel = "stylesheet";
      link.href =
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css";
      document.head.appendChild(link);
    }

    const loadLeaflet = async () => {
      if (window.L) {
        initMap();
        return;
      }

      const script = document.createElement("script");
      script.src =
        "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js";
      script.onload = () => initMap();
      document.body.appendChild(script);
    };

    const initMap = () => {
      if (!mapRef.current || mapInstanceRef.current) return;

      const L = window.L;

      // Initialize map
      const map = L.map(mapRef.current, {
        zoomControl: true,
        scrollWheelZoom: false,
      });

      mapInstanceRef.current = map;

      // Add tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map);

      // Custom icon for markers
      const createCustomIcon = (day, isStart = false) => {
        return L.divIcon({
          className: "custom-marker",
          html: `
            <div style="
              background: ${isStart ? "#ff5722" : "#2196F3"};
              color: white;
              width: 36px;
              height: 36px;
              border-radius: 50% 50% 50% 0;
              transform: rotate(-45deg);
              display: flex;
              align-items: center;
              justify-content: center;
              border: 3px solid white;
              box-shadow: 0 3px 10px rgba(0,0,0,0.3);
              font-weight: bold;
              font-size: 14px;
            ">
              <span style="transform: rotate(45deg);">${
                isStart ? "🚩" : day
              }</span>
            </div>
          `,
          iconSize: [36, 36],
          iconAnchor: [18, 36],
          popupAnchor: [0, -36],
        });
      };

      const bounds = [];

      // Add start location marker
      if (startLocation?.coordinates) {
        const [lng, lat] = startLocation.coordinates;
        bounds.push([lat, lng]);

        L.marker([lat, lng], {
          icon: createCustomIcon(null, true),
        }).addTo(map).bindPopup(`
            <div style="font-family: sans-serif;">
              <strong style="color: #ff5722; font-size: 14px;">Điểm Bắt Đầu</strong><br/>
              <span style="font-size: 13px;">${
                startLocation.description || "Nơi Khởi Hành Tour"
              }</span>
            </div>
          `);
      }

      // Add location markers
      if (locations && locations.length > 0) {
        locations.forEach((location) => {
          const [lng, lat] = location.coordinates;
          bounds.push([lat, lng]);

          L.marker([lat, lng], {
            icon: createCustomIcon(location.day),
          }).addTo(map).bindPopup(`
              <div style="font-family: sans-serif;">
                <strong style="color: #2196F3; font-size: 14px;">Ngày ${location.day}</strong><br/>
                <span style="font-size: 13px;">${location.description}</span>
              </div>
            `);
        });

        // Draw path between locations
        const allPoints = [
          startLocation?.coordinates
            ? [startLocation.coordinates[1], startLocation.coordinates[0]]
            : null,
          ...locations.map((loc) => [loc.coordinates[1], loc.coordinates[0]]),
        ].filter(Boolean);

        if (allPoints.length > 1) {
          L.polyline(allPoints, {
            color: "#ff5722",
            weight: 3,
            opacity: 0.7,
            dashArray: "10, 10",
          }).addTo(map);
        }
      }

      // Fit map to bounds
      if (bounds.length > 0) {
        map.fitBounds(bounds, { padding: [50, 50] });
      }
    };

    loadLeaflet();

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [locations, startLocation]);

  return (
    <section
      style={{
        padding: "60px 20px",
        background: "linear-gradient(to bottom, #f8f9fa 0%, #ffffff 100%)",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            textAlign: "center",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              color: "#ff5722",
              marginBottom: "10px",
            }}
          >
            <MapPin size={24} />
            <h2
              style={{
                fontSize: "32px",
                fontWeight: "700",
                margin: 0,
                background: "linear-gradient(135deg, #ff5722 0%, #ff8a50 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Bản Đồ Hành Trình Tour
            </h2>
          </div>
          <p
            style={{
              color: "#666",
              fontSize: "16px",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Khám phá hành trình từ điểm xuất phát đến điểm kết thúc với tất cả
            các địa điểm được đánh dấu trên bản đồ.
          </p>
        </div>

        <div
          style={{
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
            border: "1px solid #e0e0e0",
          }}
        >
          <div
            ref={mapRef}
            style={{
              height: "500px",
              width: "100%",
              background: "#f0f0f0",
            }}
          />
        </div>

        {/* Legend */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "30px",
            marginTop: "30px",
            flexWrap: "wrap",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              background: "white",
              borderRadius: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                background: "#ff5722",
                border: "2px solid white",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            />
            <span style={{ fontSize: "14px", fontWeight: "500" }}>
              Điểm Bắt Đầu
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              background: "white",
              borderRadius: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                background: "#2196F3",
                border: "2px solid white",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
              }}
            />
            <span style={{ fontSize: "14px", fontWeight: "500" }}>
              Địa Điểm Tour
            </span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 16px",
              background: "white",
              borderRadius: "20px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <div
              style={{
                width: "30px",
                height: "3px",
                background: "#ff5722",
                opacity: 0.7,
                borderRadius: "2px",
              }}
            />
            <span style={{ fontSize: "14px", fontWeight: "500" }}>
              Lộ Trình Tour
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TourMap;
