import React, { useState, useEffect } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState(null);
  const [characterCount, setCharacterCount] = useState(0);
  const [animateSuccess, setAnimateSuccess] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);
  const [buttonPulse, setButtonPulse] = useState(false);
  const [typingEffect, setTypingEffect] = useState("");
  const [floatingHearts, setFloatingHearts] = useState([]);

  const TELEGRAM_BOT_TOKEN = "8415406815:AAG-Exvb59vC6NW98Msyu9sC_yHC7y56zxA";
  const TELEGRAM_CHAT_ID = "1397865732";

  // Typing animation effect for placeholder
  useEffect(() => {
    const messages = [
      "Don't Thai to me!!!",
      "What's on your mind?",
      "Share your thoughts...",
      "Type your message here",
    ];

    let currentMessage = "";
    let messageIndex = 0;
    let charIndex = 0;
    let typing = true;

    const typeWriter = () => {
      if (typing) {
        if (charIndex < messages[messageIndex].length) {
          currentMessage += messages[messageIndex].charAt(charIndex);
          setTypingEffect(currentMessage);
          charIndex++;
          setTimeout(typeWriter, 50);
        } else {
          typing = false;
          setTimeout(typeWriter, 2000);
        }
      } else {
        if (charIndex > 0) {
          currentMessage = currentMessage.slice(0, -1);
          setTypingEffect(currentMessage);
          charIndex--;
          setTimeout(typeWriter, 30);
        } else {
          typing = true;
          messageIndex = (messageIndex + 1) % messages.length;
          setTimeout(typeWriter, 500);
        }
      }
    };

    typeWriter();
  }, []);

  // Add floating hearts occasionally
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7 && floatingHearts.length < 8) {
        const newHeart = {
          id: Date.now(),
          left: Math.random() * 100,
          size: Math.random() * 20 + 10,
          duration: Math.random() * 3 + 2,
        };
        setFloatingHearts((prev) => [...prev.slice(-7), newHeart]);

        // Remove heart after animation
        setTimeout(() => {
          setFloatingHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
        }, newHeart.duration * 1000);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [floatingHearts.length]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "message") {
      setCharacterCount(value.length);

      // Pulse effect when reaching certain lengths
      if (
        value.length === 100 ||
        value.length === 250 ||
        value.length === 400
      ) {
        setButtonPulse(true);
        setTimeout(() => setButtonPulse(false), 1000);
      }
    }
  };

  const sendToTelegram = async (data) => {
    const formattedMessage = `
MESSAGE form ${data.name || "Anonymous Superhero"}!
━━━━━━━━━━━━━━━━━━━━
Sent by: ${data.name || "Anonymous Superhero"}
Message:${data.message}
━━━━━━━━━━━━━━━━━━━━
Time of Awesomeness: ${new Date().toLocaleString()}
Priority Level: ${data.message.length > 200 ? "URGENT!" : "Chill"}
    `;

    try {
      const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: TELEGRAM_CHAT_ID,
          text: formattedMessage,
          parse_mode: "Markdown",
          disable_web_page_preview: true,
        }),
      });

      const result = await response.json();
      if (result.ok) {
        return { success: true, data: result };
      } else {
        throw new Error(result.description || "Telegram API did a silly");
      }
    } catch (error) {
      return {
        success: false,
        error: error.message,
        fallback: formattedMessage,
      };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.message.trim()) {
      // Shake animation for error
      const form = e.currentTarget;
      form.classList.add("shake");
      setTimeout(() => form.classList.remove("shake"), 500);

      setSubmissionStatus({
        type: "error",
        title: "Hold up!",
        message: "Need to write something first, buddy!",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionStatus(null);
    setIsCelebrating(true);

    try {
      const telegramResult = await sendToTelegram(formData);

      if (telegramResult.success) {
        setAnimateSuccess(true);
        setIsCelebrating(true);

        // Add burst of hearts
        for (let i = 0; i < 15; i++) {
          setTimeout(() => {
            const newHeart = {
              id: Date.now() + i,
              left: Math.random() * 100,
              size: Math.random() * 25 + 15,
              duration: Math.random() * 2 + 1,
            };
            setFloatingHearts((prev) => [...prev, newHeart]);

            setTimeout(() => {
              setFloatingHearts((prev) =>
                prev.filter((h) => h.id !== newHeart.id)
              );
            }, newHeart.duration * 1000);
          }, i * 50);
        }

        const randomMessage =
          funnyMessages[Math.floor(Math.random() * funnyMessages.length)];

        setSubmissionStatus({
          type: "success",
          title: randomMessage,
          message: "message របស់អ្នកបានហោះទៅហើយ",
        });

        setTimeout(() => setIsCelebrating(false), 3000);

        // Reset form with fun
        setTimeout(() => {
          setFormData({
            name: "",
            message: "",
          });
          setCharacterCount(0);
        }, 800);

        setTimeout(() => setAnimateSuccess(false), 3500);
      } else {
        throw new Error(
          telegramResult.error || "Oops! Message got lost in space"
        );
      }
    } catch (error) {
      setSubmissionStatus({
        type: "error",
        title: "Uh oh!",
        message: "message របស់អ្នកមិនបានហោះទៅទេ",
      });
      setIsCelebrating(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const funnyMessages = [
    "យ៉ាហូ! សារ​បាញ់​ចេញ​រួចហើយ! 🚀",
    "ប៊ូម! Telegram ទទួលដឹងហើយ! 💥",
    "សារ​បាន​ផ្ញើ! ប៉ះដៃមួយ! ✋",
    "ពាក្យបណ្ដឹង​របស់​អ្នក​បាន​មាន​ស្លាបហោះហើយ! 🕊️",
    "សារ​ដឹកជញ្ជូន​ជាមួយ​តាមF16!",
  ];

  // Floating Hearts Component
  const FloatingHearts = () => (
    <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
      {floatingHearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float"
          style={{
            left: `${heart.left}%`,
            bottom: "-50px",
            fontSize: `${heart.size}px`,
            animationDuration: `${heart.duration}s`,
            animationDelay: `${Math.random()}s`,
            opacity: 0.7,
            color: ["#ff6b6b", "#4ecdc4", "#ffd166", "#06d6a0", "#118ab2"][
              Math.floor(Math.random() * 5)
            ],
          }}
        >
          {["❤️", "💖", "💕", "💗", "💓"][Math.floor(Math.random() * 5)]}
        </div>
      ))}
    </div>
  );

  // Celebration confetti
  const Confetti = () => (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(100)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 animate-confetti"
          style={{
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${Math.random() * 2 + 1}s`,
            backgroundColor: [
              "#ff6b6b",
              "#4ecdc4",
              "#ffd166",
              "#06d6a0",
              "#118ab2",
              "#ef476f",
              "#ffd166",
              "#06d6a0",
              "#073b4c",
            ][Math.floor(Math.random() * 9)],
            borderRadius: ["50%", "0%", "30%"][Math.floor(Math.random() * 3)],
            transform: `rotate(${Math.random() * 360}deg) scale(${Math.random() * 0.5 + 0.5})`,
          }}
        />
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-yellow-50 to-cyan-100 animate-gradient-x font-khmer overflow-hidden">
      {isCelebrating && <Confetti />}
      <FloatingHearts />

      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Floating animated shapes */}
        <div className="absolute top-10 left-10 animate-float-slow text-4xl">
          ●
        </div>
        <div className="absolute top-20 right-20 animate-spin-slow text-4xl">
          <div className="animate-pulse">■</div>
        </div>
        <div className="absolute bottom-32 left-1/4 animate-bounce text-3xl">
          ▲
        </div>
        <div className="absolute bottom-40 right-32 animate-float text-5xl">
          ◆
        </div>
        <div className="absolute top-1/3 left-16 animate-spin-slow text-2xl">
          ★
        </div>
        <div className="absolute top-1/2 right-16 animate-ping text-3xl">✦</div>

        {/* More floating elements */}
        <div className="absolute top-1/4 left-1/3 animate-float-slow text-2xl">
          ☆
        </div>
        <div className="absolute bottom-1/4 right-1/3 animate-spin text-3xl">
          ◈
        </div>
        <div className="absolute top-3/4 left-1/5 animate-pulse text-4xl">
          ▣
        </div>

        {/* Animated gradient blobs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/4 w-60 h-60 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-1/3 right-1/4 w-70 h-70 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-blob animation-delay-3000"></div>
      </div>

      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-5xl mx-auto">
          {/* Header with enhanced animations */}
          <div className="text-center mb-6 md:mb-10 lg:mb-12">
            <div className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-black px-6 py-3 rounded-full mb-4 animate-bounce hover:scale-105 transition-transform duration-300 cursor-pointer">
              <span className="font-bold text-black text-sm sm:text-base animate-pulse">
                និយាយរឿងក្នុងចិត្ត
              </span>
              <span className="animate-bounce">💬</span>
            </div>

            <div className="flex items-center justify-center gap-3 md:gap-4 mb-3 md:mb-4">
              <div className="text-2xl sm:text-3xl md:text-4xl text-orange-500 animate-bounce">
                ✦
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl text-blue-500 animate-pulse">
                ▲
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl text-green-500 animate-spin-slow">
                ◆
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl text-red-500 animate-bounce-slow">
                ❤️
              </div>
              <div className="text-2xl sm:text-3xl md:text-4xl text-purple-500 animate-ping">
                ✨
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 md:mb-4 leading-tight px-2 animate-fade-in">
              ចង់និយាយរឿងអីនិយាយមក{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-500 to-orange-500 animate-gradient block sm:inline mt-1 hover:scale-105 transition-transform duration-500">
                ម្នាក់នេះចាំស្ដាប់!
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-2xl mx-auto font-medium px-4 animate-slide-up">
              ធានារក្សាការសម្ងាត់ ១០០% <span className="animate-pulse">🔒</span>
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
            {/* Form Section */}
            <div className="lg:w-full">
              <div className="bg-gradient-to-br from-white to-purple-50 rounded-3xl shadow-2xl border-4 border-blue-300 overflow-hidden hover:border-pink-400  hover:shadow-3xl">
                {/* Form Header with animation */}
                <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-4 sm:p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 text-white/20 text-6xl sm:text-8xl animate-pulse">
                    ✉
                  </div>
                  <div className="absolute -bottom-10 -left-10 text-white/10 text-9xl animate-spin-slow">
                    ◎
                  </div>
                  <div className="relative">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3 sm:gap-4">
                        <div className="p-2 sm:p-3 bg-white/30 rounded-2xl backdrop-blur-sm animate-bounce-slow">
                          <span className="text-white text-xl sm:text-2xl animate-pulse">
                            ✎
                          </span>
                        </div>
                        <div>
                          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black animate-fade-in">
                            រឿងក្នុងចិត្ត
                          </h2>
                          <p className="text-black font-medium text-sm sm:text-base animate-slide-up">
                            ប្រាប់មកខ្ញុំចង់ដឹងរឿងគេ
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2 self-start sm:self-auto">
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-white rounded-full animate-ping"></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-300 rounded-full animate-pulse animation-delay-200"></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse animation-delay-400"></div>
                        <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-400 rounded-full animate-pulse animation-delay-600"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Form Content */}
                <form onSubmit={handleSubmit} className="p-4 sm:p-6 md:p-8">
                  <div className="space-y-6 md:space-y-8">
                    {/* Name Field */}
                    <div className="animate-slide-up">
                      <label className="flex items-center gap-2 text-base sm:text-lg font-bold text-gray-800 mb-2 sm:mb-3">
                        <span className="hover:scale-105 transition-transform duration-300">
                          បើមានឈ្មោះដាក់​ បើអត់មានមិនបាច់ដាក់ទេ!
                        </span>
                        <span className="text-xl animate-bounce-slow">👤</span>
                      </label>
                      <div className="relative group">
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="KDMV ah Siem"
                          className="w-full px-4 py-3 sm:px-5 sm:py-4 border-2 border-purple-200 rounded-2xl focus:ring-4 focus:ring-purple-300 focus:border-transparent outline-none transition-all duration-300 hover:border-purple-300 text-base sm:text-lg shadow-lg hover:shadow-xl group-hover:scale-[1.02] transform"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-purple-400 animate-pulse">
                          {formData.name && "✓"}
                        </div>
                      </div>
                    </div>

                    {/* Message Field */}
                    <div className="animate-slide-up animation-delay-200">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2 sm:mb-3 gap-2">
                        <label className="flex items-center gap-2 text-base sm:text-lg font-bold text-gray-800">
                          <span className="hover:scale-105 transition-transform duration-300">
                            ចង់និយាយរឿងអី​ សរសេរចូលមក
                          </span>
                          <span className="text-xl animate-bounce">💭</span>
                        </label>
                        <div className="flex items-center gap-2">
                          <div
                            className={`h-2 w-16 sm:w-24 rounded-full bg-gray-200 overflow-hidden ${buttonPulse ? "animate-pulse" : ""}`}
                          >
                            <div
                              className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-300"
                              style={{
                                width: `${Math.min(100, (characterCount / 500) * 100)}%`,
                              }}
                            ></div>
                          </div>
                          <span
                            className={`text-base sm:text-lg font-bold ${characterCount >= 450 ? "text-red-500 animate-pulse" : "text-purple-600"} transition-colors duration-300`}
                          >
                            {characterCount}/500
                          </span>
                        </div>
                      </div>
                      <div className="relative group">
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Don't Thai to me!!!"
                          className="w-full px-4 py-3 sm:px-5 sm:py-4 border-2 border-pink-200 rounded-2xl focus:ring-4 focus:ring-pink-300 focus:border-transparent outline-none transition-all duration-300 hover:border-pink-300 resize-none h-40 sm:h-48 text-base sm:text-lg shadow-lg hover:shadow-xl group-hover:scale-[1.01] transform"
                          rows={5}
                          maxLength={500}
                          required
                        />
                        <div className="absolute bottom-3 right-3 text-pink-400 animate-pulse">
                          {characterCount > 0 && "✏️"}
                        </div>
                      </div>
                    </div>

                    {/* Status Messages with enhanced animations */}
                    {submissionStatus && (
                      <div
                        className={`animate-jump-in ${submissionStatus.type === "success" ? "animate-success" : "animate-error"}`}
                      >
                        <div
                          className={`p-4 sm:p-5 rounded-2xl border-4 ${submissionStatus.type === "success" ? "bg-gradient-to-r from-green-100 to-emerald-100 border-green-300 animate-pulse" : "bg-gradient-to-r from-red-100 to-orange-100 border-red-300 shake"}`}
                        >
                          <div className="flex items-start gap-3 sm:gap-4">
                            <div
                              className={`p-2 rounded-xl text-xl sm:text-2xl animate-bounce ${submissionStatus.type === "success" ? "bg-green-200" : "bg-red-200"}`}
                            >
                              {submissionStatus.type === "success"
                                ? "🎉"
                                : "⚠️"}
                            </div>
                            <div>
                              <h4
                                className={`text-lg sm:text-xl font-bold mb-1 ${submissionStatus.type === "success" ? "text-green-800" : "text-red-800"}`}
                              >
                                {submissionStatus.title}
                              </h4>
                              <p
                                className={`text-base sm:text-lg ${submissionStatus.type === "success" ? "text-green-700" : "text-red-700"}`}
                              >
                                {submissionStatus.message}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Submit Button with enhanced animations */}
                    <div className="animate-slide-up animation-delay-400">
                      <button
                        type="submit"
                        disabled={isSubmitting || !formData.message.trim()}
                        className={`w-full py-4 sm:py-5 px-4 sm:px-6 rounded-2xl font-bold text-white text-lg sm:text-xl transition-all duration-500 flex items-center justify-center gap-3 sm:gap-4 shadow-2xl hover:shadow-3xl ${
                          isSubmitting || !formData.message.trim()
                            ? "bg-gray-300 cursor-not-allowed"
                            : "bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 hover:scale-[1.02] active:scale-95"
                        }`}
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 sm:w-7 sm:h-7 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span className="animate-pulse text-sm sm:text-base">
                              Launching Message...
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-sm text-black sm:text-base md:text-lg">
                              ចុចខ្ញុំ​មក​ ដើម្បីផ្ញើសារ
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* Footer with enhanced animations */}
         {/* Footer */}
<div className="text-center mt-8 sm:mt-10 md:mt-12 pt-6 sm:pt-8 border-t-4 border-dotted border-purple-200 animate-fade-in">
  <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-4 text-2xl sm:text-3xl">
    {["✦", "■", "▲", "◆", "●", "★", "✦", "■", "▲", "◆", "●", "★"].map(
      (symbol, i) => (
        <span
          key={i}
          className="animate-bounce hover:scale-125 transition-transform duration-300 cursor-pointer"
          style={{
            animationDelay: `${i * 0.1}s`,
            animationDuration: `${1 + i * 0.2}s`,
          }}
        >
          {symbol}
        </span>
      )
    )}
  </div>

  {/* Social Media Section */}
  <div className="mb-6 px-4">
    <p className="text-gray-700 text-sm sm:text-base mb-6 animate-pulse font-medium">
      Connect with us
    </p>
    
    {/* Social Media Icons */}
    <div className="flex justify-center gap-4 sm:gap-8 mb-6">
      {/* Facebook */}
      <a
        href="https://web.facebook.com/Mr.Kimchhay"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
      >
        <div className="p-3 sm:p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-xl shadow-lg">
          <div className="flex items-center justify-center">
            <svg 
              className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:animate-bounce transition-all duration-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </div>
        </div>
        <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-medium">
          Facebook
        </span>
      </a>

      {/* Telegram */}
      <a
        href="https://t.me/hongkimchhay"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
      >
        <div className="p-3 sm:p-4 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-xl shadow-lg">
          <div className="flex items-center justify-center">
            <svg 
              className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:animate-bounce transition-all duration-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M23.91 3.79L20.3 20.84c-.25 1.21-.98 1.5-2 .94l-5.5-4.07-2.66 2.57c-.3.3-.55.55-1.1.55l.4-5.77 10.67-9.59c.45-.4-.1-.62-.69-.22L6.45 13.14 1.18 11.6c-1.21-.38-1.23-1.2.26-1.77L22.19 2.06c1-.39 1.86.24 1.72 1.73z"/>
            </svg>
          </div>
        </div>
        <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-cyan-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-medium">
          Telegram
        </span>
      </a>

      {/* Instagram */}
      <a
        href="https://www.instagram.com/hong_kim_chhay/"
        target="_blank"
        rel="noopener noreferrer"
        className="group relative"
      >
        <div className="p-3 sm:p-4 bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 rounded-2xl transition-all duration-300 transform hover:scale-110 hover:shadow-xl shadow-lg">
          <div className="flex items-center justify-center">
            <svg 
              className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:animate-bounce transition-all duration-300" 
              fill="currentColor" 
              viewBox="0 0 24 24"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
        </div>
        <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-medium">
          Instagram
        </span>
      </a>
    </div>

    {/* Connection Status */}
    <div className="flex items-center justify-center gap-2 mb-6">
      <div className="flex items-center gap-1">
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-200"></div>
        <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-400"></div>
        <span className="text-gray-600 text-xs ml-2">Always Online</span>
        <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-600"></div>
        <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-800"></div>
        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse animation-delay-1000"></div>
      </div>
    </div>
  </div>

  {/* Copyright & Footer Text */}
  
</div>
          
        </div>
      </div>

      {/* Add custom CSS for animations */}
      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Angkor&display=swap");

        * {
          font-family: "Angkor", serif;
        }

        /* Enhanced Animations */
        @keyframes gradient {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes float-slow {
          0%,
          100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(2deg);
          }
        }

        @keyframes blob {
          0% {
            transform: translate(0px, 0px) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          100% {
            transform: translate(0px, 0px) scale(1);
          }
        }

        @keyframes slide-up {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes jump-in {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          70% {
            transform: scale(1.1);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          10%,
          30%,
          50%,
          70%,
          90% {
            transform: translateX(-5px);
          }
          20%,
          40%,
          60%,
          80% {
            transform: translateX(5px);
          }
        }

        @keyframes pulse-ring {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7);
          }
          70% {
            box-shadow: 0 0 0 10px rgba(255, 255, 255, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0);
          }
        }

        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        @keyframes typing {
          0% {
            width: 0;
          }
          50% {
            width: 100%;
          }
          100% {
            width: 0;
          }
        }

        /* Animation Classes */
        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-confetti {
          animation: confetti 2s linear forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: float-slow 4s ease-in-out infinite;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-slide-up {
          animation: slide-up 0.6s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        .animate-jump-in {
          animation: jump-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        .shake {
          animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }

        .animate-pulse-ring {
          animation: pulse-ring 1.5s infinite;
        }

        .animate-heartbeat {
          animation: heartbeat 1s infinite;
        }

        .animate-typing {
          display: inline-block;
          overflow: hidden;
          border-right: 2px solid transparent;
          animation: typing 3s steps(40) infinite;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }
        .animation-delay-400 {
          animation-delay: 400ms;
        }
        .animation-delay-600 {
          animation-delay: 600ms;
        }
        .animation-delay-1000 {
          animation-delay: 1000ms;
        }
        .animation-delay-2000 {
          animation-delay: 2000ms;
        }
        .animation-delay-3000 {
          animation-delay: 3000ms;
        }
        .animation-delay-4000 {
          animation-delay: 4000ms;
        }

        /* Responsive font sizes */
        @media (max-width: 640px) {
          .font-khmer {
            font-size: 95%;
          }
          .animate-bounce {
            animation-duration: 1.5s;
          }
          .animate-pulse {
            animation-duration: 2s;
          }
        }

        /* Better line height for Khmer */
        .font-khmer * {
          line-height: 1.6;
        }
      `}</style>
    </div>
  );
}

export default App;
