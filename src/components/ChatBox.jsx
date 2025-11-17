import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, ExternalLink } from "lucide-react";
import "../assets/ChatBox.css";

// Hàm fetchWithRetry giữ nguyên
const fetchWithRetry = async (url, options, maxRetries = 3) => {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return await response.json();
      if (response.status === 429 && attempt < maxRetries - 1) {
        const delay = Math.pow(2, attempt) * 1000 + Math.random() * 500;
        await new Promise((resolve) => setTimeout(resolve, delay));
        attempt++;
      } else {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          errorData.error || `API call failed: ${response.status}`
        );
      }
    } catch (e) {
      if (attempt < maxRetries - 1) {
        const delay = Math.pow(2, attempt) * 1000 + Math.random() * 500;
        await new Promise((resolve) => setTimeout(resolve, delay));
        attempt++;
      } else throw e;
    }
  }
  throw new Error("API call failed after all retries.");
};

// Component SimpleTourCard - Phiên bản đơn giản
const SimpleTourCard = ({ tour }) => {
  const handleClick = () => {
    // Chuyển đến trang chi tiết tour
    window.location.href = `/tours/${tour.id}`;
  };

  return (
    <div onClick={handleClick} className="tour-card">
      {/* Tour Image */}
      {tour.image && (
        <div className="tour-card-image-wrapper">
          <img src={tour.image} alt={tour.name} className="tour-card-image" />
        </div>
      )}

      {/* Tour Info - Chỉ hiển thị thông tin cơ bản */}
      <div className="tour-card-content">
        <h3 className="tour-card-title">{tour.name}</h3>

        {(tour.summary || tour.description) && (
          <p className="tour-card-summary">
            {tour.summary || tour.description}
          </p>
        )}

        <div className="tour-card-footer">
          <span className="tour-price">{tour.price}k VNĐ</span>
          <ExternalLink size={14} className="tour-link-icon" />
        </div>
      </div>
    </div>
  );
};

// Component để render tour cards
const TourCardsContainer = ({ tours }) => {
  return (
    <div className="tours-container">
      {tours.map((tour, index) => (
        <SimpleTourCard key={tour.id || index} tour={tour} />
      ))}
    </div>
  );
};

// Component Message với khả năng render tour cards
const MessageContent = ({ message }) => {
  // Kiểm tra xem message có chứa tour data không
  if (message.tours && message.tours.length > 0) {
    return (
      <div>
        {message.text && (
          <div className="message-intro-text">{message.text}</div>
        )}
        <TourCardsContainer tours={message.tours} />
      </div>
    );
  }

  // Render text bình thường
  return <div>{message.text}</div>;
};

const ChatBox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Xin chào! Tôi là trợ lý AI của TravelQuest. Bạn có thể hỏi tôi về các tour du lịch miền Trung Việt Nam mà chúng tôi đang cung cấp!",
      sender: "ai",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Thêm event listener cho phím Escape
  useEffect(() => {
    const handleEscapeKey = (e) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    // Thêm event listener khi component mount
    document.addEventListener("keydown", handleEscapeKey);

    // Cleanup: Xóa event listener khi component unmount
    return () => {
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [isOpen]); // Dependency array bao gồm isOpen để theo dõi trạng thái

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    const currentQuery = inputMessage;
    setInputMessage("");
    setIsLoading(true);

    try {
      const result = await fetchWithRetry("/api/v1/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userQuery: currentQuery }),
      });

      // Parse tour data từ response nếu có
      let aiMessage = {
        id: Date.now() + 1,
        text:
          result.aiResponseText || "Xin lỗi, tôi không thể trả lời lúc này.",
        sender: "ai",
        timestamp: new Date(),
      };

      // Nếu có tour data trong response, thêm vào message
      if (result.tours && result.tours.length > 0) {
        aiMessage.tours = result.tours;
      }

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error("Chat API Error:", error);
      let displayError = "Xin lỗi, đã có lỗi xảy ra. Vui lòng thử lại sau.";
      if (error.message.includes("403"))
        displayError = "Lỗi kết nối AI (403). Kiểm tra cấu hình API.";
      else if (error.message.includes("429"))
        displayError = "Hệ thống quá tải. Vui lòng chờ.";
      else if (error.message.includes("400"))
        displayError = "Yêu cầu không hợp lệ.";

      const errorMessage = {
        id: Date.now() + 1,
        text: displayError,
        sender: "ai",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const LoadingDots = () => (
    <div style={{ display: "flex", gap: "4px" }}>
      <div className="dot"></div>
      <div className="dot delay-75"></div>
      <div className="dot delay-150"></div>
    </div>
  );

  return (
    <div className="chatbox-container">
      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          {/* Header */}
          <div className="chat-header">
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div className="chat-header-avatar">
                <Bot size={24} />
              </div>
              <div>
                <div className="chat-header-title">TravelQuest AI</div>
                <div className="chat-header-subtitle">
                  Trợ lý du lịch thông minh
                </div>
              </div>
            </div>
            <button className="close-button" onClick={() => setIsOpen(false)}>
              <X size={24} />
            </button>
          </div>

          {/* Messages */}
          <div className="messages-container">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`message-wrapper ${message.sender}`}
              >
                <div className={`message-content ${message.sender}`}>
                  <div className={`message-avatar ${message.sender}`}>
                    {message.sender === "user" ? (
                      <User size={16} color="white" />
                    ) : (
                      <Bot size={16} color="#4b5563" />
                    )}
                  </div>
                  <div>
                    <div className={`message-bubble ${message.sender}`}>
                      <MessageContent message={message} />
                    </div>
                    <div className={`message-time ${message.sender}`}>
                      {message.timestamp.toLocaleTimeString("vi-VN", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Loading */}
            {isLoading && (
              <div className="loading-wrapper">
                <div className="message-avatar ai">
                  <Bot size={16} color="#4b5563" />
                </div>
                <div className="loading-bubble">
                  <LoadingDots />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="input-area">
            <div className="input-container">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Hỏi về các tour du lịch miền Trung..."
                disabled={isLoading}
                className="message-input"
                rows={1}
              />
              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim() || isLoading}
                className={`send-button ${
                  inputMessage.trim() && !isLoading ? "enabled" : ""
                }`}
              >
                <Send size={20} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button onClick={() => setIsOpen(!isOpen)} className="toggle-button-chat">
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
};

export default ChatBox;
