import React from "react";
import { Link, useNavigate } from "react-router-dom";

function NbBar() {
  const navigate = useNavigate();
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    navigate("/login");
  };

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#1a0000] via-[#330000] to-[#4b0000] text-white shadow-lg border-b border-red-800">

      <div className="flex items-center space-x-3">
        <img
          className="w-10 h-10 rounded-md shadow-md"
          src="https://png.pngtree.com/element_our/png/20181113/clapperboard-film-logo-icon-design-template-vector-isolated-png_236642.jpg"
          alt="logo"
        />
        {loggedInUser && (
          <span className="text-lg font-semibold text-red-400 drop-shadow-[0_0_6px_#ff3333]">
            {loggedInUser.username.toUpperCase()}
          </span>
        )}
      </div>

      <div className="flex items-center space-x-8">
        <Link
          to="/"
          className="text-2xl font-bold text-red-400 hover:text-white transition-all duration-300"
        >
          Movies
        </Link>
        <Link
          to="/watchList"
          className="text-xl font-semibold text-white hover:text-red-400 transition-all duration-300"
        >
          Watchlist
        </Link>
      </div>

      {loggedInUser && (
        <button
          onClick={handleLogout}
          className="bg-gradient-to-r from-red-600 to-red-800 px-5 py-2 rounded-full hover:scale-105 hover:shadow-[0_0_15px_#ff4c4c] transition-all font-semibold"
        >
          Logout
        </button>
      )}
    </div>
  );
}

export default NbBar;
