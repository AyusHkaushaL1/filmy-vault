import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setLoggedInUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const users = JSON.parse(localStorage.getItem("users"));
    if (!users) {
      const defaultUsers = [
        { id: 1, username: "ayush", password: "1234", watchList: [] },
        { id: 2, username: "sakshi", password: "1111", watchList: [] },
        { id: 3, username: "ananya", password: "2222", watchList: [] },
        { id: 4, username: "raj", password: "3333", watchList: [] },
        { id: 5, username: "tina", password: "4444", watchList: [] },
      ];
      localStorage.setItem("users", JSON.stringify(defaultUsers));
    }
  }, []);

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      setLoggedInUser(user);
      navigate("/");
    } else {
      alert("❌ Invalid username or password!");
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-b from-[#180000] via-[#320000] to-[#0a0000] text-white overflow-hidden">
      {/* Background Stars */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full animate-twinkle"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Login Box */}
      <div className="relative z-10 text-center">
        <h1 className="text-6xl font-[cursive] text-white mb-4 drop-shadow-[0_0_25px_#ff3b3b]">
          MyCineVerse
        </h1>
        <p className="text-lg font-semibold mb-2 text-red-200">
          Manage your CineVerse account, security & more
        </p>
        <p className="text-sm text-gray-300 mb-8">
          Access your movies, favorites, and watchlist securely.
        </p>

        <div className="flex flex-col items-center space-y-4">
          <input
            className="w-64 p-3 rounded-full bg-[#330000] border border-red-500 text-center placeholder-red-300 text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <input
            className="w-64 p-3 rounded-full bg-[#330000] border border-red-500 text-center placeholder-red-300 text-white focus:outline-none focus:ring-2 focus:ring-red-500 transition"
            placeholder="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            onClick={handleLogin}
            className="w-64 py-3 rounded-full bg-gradient-to-r from-red-600 to-red-800 hover:scale-105 hover:shadow-[0_0_20px_#ff4c4c] transition-all font-semibold tracking-wide"
          >
            Log In
          </button>
        </div>
      </div>

      {/* Animation for stars */}
      <style>{`
        @keyframes twinkle {
          0%, 100% { opacity: 0.2; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        .animate-twinkle {
          animation: twinkle 4s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
}

export default Login;
