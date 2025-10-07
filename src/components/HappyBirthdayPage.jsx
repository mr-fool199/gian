import React, { useState, useEffect } from "react";
import {
  Cake,
  Gift,
  Sparkles,
  Heart,
  PartyPopper,
  Star,
  Zap,
  Crown,
} from "lucide-react";

export default function BirthdayPage() {
  const [stage, setStage] = useState(0);
  const [balloons, setBalloons] = useState([]);
  const [confetti, setConfetti] = useState([]);
  const [ripples, setRipples] = useState([]);
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    // Stage progression
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1500),
      setTimeout(() => setStage(3), 2500),
      setTimeout(() => setStage(4), 3500),
      setTimeout(() => setShowFireworks(true), 4000),
    ];

    // Generate balloons - fewer for mobile
    const balloonCount = window.innerWidth < 640 ? 15 : 25;
    const newBalloons = Array.from({ length: balloonCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration:
        window.innerWidth < 640 ? 6 + Math.random() * 3 : 8 + Math.random() * 4,
      size:
        window.innerWidth < 640
          ? 15 + Math.random() * 15
          : 40 + Math.random() * 40,
      color: ["#FF1493", "#FF69B4", "#FFD700", "#00CED1", "#9370DB", "#FF6347"][
        Math.floor(Math.random() * 6)
      ],
    }));
    setBalloons(newBalloons);

    // Generate confetti - fewer for mobile
    const confettiCount = window.innerWidth < 640 ? 50 : 100;
    const newConfetti = Array.from({ length: confettiCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 4 + Math.random() * 3,
      rotation: Math.random() * 360,
      color: ["#FFD700", "#FF1493", "#00CED1", "#9370DB", "#FF6347", "#32CD32"][
        Math.floor(Math.random() * 6)
      ],
    }));
    setConfetti(newConfetti);

    // Ripple effect interval
    const rippleInterval = setInterval(() => {
      const newRipple = {
        id: Date.now(),
        x: Math.random() * 100,
        y: Math.random() * 100,
      };
      setRipples((prev) => [...prev, newRipple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 2000);
    }, 2000);

    return () => {
      timers.forEach((t) => clearTimeout(t));
      clearInterval(rippleInterval);
    };
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Animated gradient waves */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 animate-pulse"
          style={{ animation: "wave 8s ease-in-out infinite" }}
        ></div>
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-10 left-5 sm:left-10 w-32 sm:w-48 md:w-64 h-32 sm:h-48 md:h-64 bg-pink-500 rounded-full blur-3xl opacity-20 animate-pulse"></div>
      <div
        className="absolute bottom-10 sm:bottom-20 right-5 sm:right-10 w-40 sm:w-64 md:w-80 h-40 sm:h-64 md:h-80 bg-purple-500 rounded-full blur-3xl opacity-20 animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/4 sm:left-1/3 w-36 sm:w-56 md:w-72 h-36 sm:h-56 md:h-72 bg-cyan-500 rounded-full blur-3xl opacity-20 animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      {/* Ripple effects */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute w-4 h-4 rounded-full border-4 border-yellow-300"
          style={{
            left: `${ripple.x}%`,
            top: `${ripple.y}%`,
            animation: "ripple 2s ease-out forwards",
          }}
        />
      ))}

      {/* Floating balloons */}
      {balloons.map((balloon) => (
        <div
          key={balloon.id}
          className="absolute rounded-full shadow-2xl"
          style={{
            left: `${balloon.left}%`,
            bottom: "-100px",
            width: `${balloon.size}px`,
            height: `${balloon.size * 1.2}px`,
            backgroundColor: balloon.color,
            animation: `floatUp ${balloon.duration}s ease-in ${balloon.delay}s infinite`,
            boxShadow: `0 0 30px ${balloon.color}`,
            opacity: 0.8,
          }}
        >
          <div className="absolute top-1/3 left-1/4 w-1/2 h-1/3 bg-white rounded-full opacity-30"></div>
          <div className="absolute bottom-0 left-1/2 w-1 h-16 bg-gray-600 transform -translate-x-1/2 translate-y-full"></div>
        </div>
      ))}

      {/* Confetti rain */}
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute top-0 w-3 h-3 shadow-lg"
          style={{
            left: `${piece.left}%`,
            backgroundColor: piece.color,
            animation: `confettiFall ${piece.duration}s linear ${piece.delay}s infinite`,
            transform: `rotate(${piece.rotation}deg)`,
            boxShadow: `0 0 10px ${piece.color}`,
          }}
        />
      ))}

      {/* Fireworks */}
      {showFireworks && (
        <>
          {[...Array(window.innerWidth < 640 ? 5 : 8)].map((_, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                left: `${20 + i * (window.innerWidth < 640 ? 15 : 10)}%`,
                top: `${20 + (i % 3) * 20}%`,
                animation: `firework ${
                  window.innerWidth < 640 ? 2.5 : 2
                }s ease-out ${i * 0.3}s infinite`,
              }}
            >
              {[...Array(window.innerWidth < 640 ? 12 : 16)].map((_, j) => (
                <div
                  key={j}
                  className="absolute w-1 h-12 bg-gradient-to-t from-yellow-300 via-pink-400 to-purple-500 rounded-full"
                  style={{
                    transform: `rotate(${j * 22.5}deg)`,
                    transformOrigin: "bottom center",
                    animation: `sparkle 2s ease-out ${i * 0.3}s infinite`,
                  }}
                />
              ))}
            </div>
          ))}
        </>
      )}

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12">
        {/* Top icons - Stage 1 */}
        <div
          className={`flex justify-center gap-4 sm:gap-6 mb-6 sm:mb-8 transition-all duration-1000 transform ${
            stage >= 1
              ? "translate-y-0 opacity-100 scale-100"
              : "-translate-y-20 opacity-0 scale-50"
          }`}
        >
          <Crown
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-yellow-300 animate-bounce drop-shadow-2xl"
            style={{ filter: "drop-shadow(0 0 20px #FFD700)" }}
          />
          <PartyPopper
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-pink-300 animate-bounce drop-shadow-2xl"
            style={{
              animationDelay: "0.1s",
              filter: "drop-shadow(0 0 20px #FF69B4)",
            }}
          />
          <Zap
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-cyan-300 animate-bounce drop-shadow-2xl"
            style={{
              animationDelay: "0.2s",
              filter: "drop-shadow(0 0 20px #00CED1)",
            }}
          />
          <Gift
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-purple-300 animate-bounce drop-shadow-2xl"
            style={{
              animationDelay: "0.3s",
              filter: "drop-shadow(0 0 20px #9370DB)",
            }}
          />
          <Star
            className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 text-yellow-300 animate-bounce drop-shadow-2xl"
            style={{
              animationDelay: "0.4s",
              filter: "drop-shadow(0 0 20px #FFD700)",
            }}
          />
        </div>

        {/* Main card - Stage 2 */}
        <div
          className={`relative bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20 backdrop-blur-2xl rounded-3xl p-4 sm:p-6 md:p-12 lg:p-16 shadow-2xl border-4 border-white/30 max-w-5xl mx-auto transition-all duration-1000 transform ${
            stage >= 2
              ? "scale-100 opacity-100 rotate-0"
              : "scale-50 opacity-0 rotate-12"
          }`}
        >
          {/* Animated border glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 rounded-3xl blur-xl opacity-50 animate-pulse"></div>

          <div className="relative">
            {/* Cake with mega glow - Stage 3 */}
            <div
              className={`relative mb-8 transition-all duration-1000 transform ${
                stage >= 3
                  ? "scale-100 opacity-100 rotate-0"
                  : "scale-0 opacity-0 rotate-180"
              }`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 bg-yellow-300 rounded-full blur-3xl opacity-60 animate-pulse"></div>
                <div
                  className="absolute w-64 h-64 bg-pink-400 rounded-full blur-3xl opacity-40 animate-pulse"
                  style={{ animationDelay: "0.5s" }}
                ></div>
              </div>
              <div className="relative flex justify-center">
                <Cake
                  className="w-40 h-40 text-pink-200 drop-shadow-2xl"
                  style={{
                    animation:
                      "spin 4s linear infinite, bounce 2s ease-in-out infinite",
                    filter: "drop-shadow(0 0 30px #FF69B4)",
                  }}
                />
              </div>
            </div>

            {/* Main heading */}
            <div className="text-center space-y-6">
              <h1
                className={`text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 drop-shadow-2xl transition-all duration-1000 transform ${
                  stage >= 3
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-full opacity-0"
                }`}
                style={{
                  animation: "glow 2s ease-in-out infinite",
                  textShadow:
                    "0 0 40px rgba(255,215,0,0.8), 0 0 60px rgba(255,105,180,0.6)",
                }}
              >
                HAPPY
              </h1>
              <h1
                className={`text-4xl sm:text-6xl md:text-7xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-cyan-300 to-pink-300 drop-shadow-2xl transition-all duration-1000 transform ${
                  stage >= 3
                    ? "translate-x-0 opacity-100"
                    : "translate-x-full opacity-0"
                }`}
                style={{
                  animation: "glow 2s ease-in-out infinite 0.5s",
                  textShadow:
                    "0 0 40px rgba(147,112,219,0.8), 0 0 60px rgba(0,206,209,0.6)",
                }}
              >
                BIRTHDAY!
              </h1>
            </div>

            {/* Urdu message - Stage 4 */}
            <div
              className={`mt-6 sm:mt-8 md:mt-10 p-4 sm:p-6 md:p-8 bg-gradient-to-r from-yellow-500/30 via-pink-500/30 to-purple-500/30 rounded-3xl backdrop-blur-xl border-3 border-white/40 shadow-2xl transition-all duration-1000 transform ${
                stage >= 4 ? "scale-100 opacity-100" : "scale-75 opacity-0"
              }`}
            >
              <p
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-yellow-200 font-black text-center mb-4 drop-shadow-2xl animate-pulse"
                style={{ textShadow: "0 0 20px rgba(255,215,0,0.8)" }}
              >
                🎊 Let's Celebrate! 🎊
              </p>
              <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white font-bold text-center mb-3 leading-relaxed drop-shadow-lg">
                Happy Birthday Hafsa! ✨
              </p>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-pink-200 font-bold text-center leading-relaxed">
                May your day be filled with joy and laughter! 🎉
              </p>
            </div>

            {/* Bottom sparkles */}
            <div
              className={`flex justify-center gap-4 mt-10 flex-wrap transition-all duration-1000 ${
                stage >= 4 ? "opacity-100" : "opacity-0"
              }`}
            >
              {[...Array(9)].map((_, i) => (
                <div
                  key={i}
                  className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400/40 via-pink-400/40 to-purple-400/40 backdrop-blur-xl flex items-center justify-center border-3 border-white/40 shadow-xl"
                  style={{
                    animation: `bounce 2s ease-in-out infinite ${
                      i * 0.1
                    }s, spin 4s linear infinite`,
                    boxShadow: "0 0 20px rgba(255,105,180,0.6)",
                  }}
                >
                  <Sparkles
                    className="w-8 h-8 text-yellow-200"
                    style={{ filter: "drop-shadow(0 0 10px #FFD700)" }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom wish text */}
        <div
          className={`mt-10 transition-all duration-1000 transform ${
            stage >= 4
              ? "translate-y-0 opacity-100 scale-100"
              : "translate-y-10 opacity-0 scale-75"
          }`}
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-pink-400 blur-2xl opacity-50 animate-pulse"></div>
            <p
              className="relative text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 text-center drop-shadow-2xl animate-bounce"
              style={{ textShadow: "0 0 30px rgba(255,215,0,0.8)" }}
            >
              🌟 Make a Wish! 🌟
            </p>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.8;
          }
          90% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-120vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes confettiFall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(110vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes firework {
          0% {
            opacity: 0;
            transform: scale(0);
          }
          50% {
            opacity: 1;
            transform: scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0);
          }
        }

        @keyframes sparkle {
          0%,
          100% {
            opacity: 0;
            transform: scaleY(0);
          }
          50% {
            opacity: 1;
            transform: scaleY(5);
          }
        }

        @keyframes ripple {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(20);
            opacity: 0;
          }
        }

        @keyframes glow {
          0%,
          100% {
            filter: brightness(1);
          }
          50% {
            filter: brightness(1.5);
          }
        }

        @keyframes wave {
          0%,
          100% {
            transform: translateX(0) translateY(0);
          }
          25% {
            transform: translateX(10%) translateY(-5%);
          }
          75% {
            transform: translateX(-10%) translateY(5%);
          }
        }

        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
