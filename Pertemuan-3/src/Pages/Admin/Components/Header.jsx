import React, { useState } from "react";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmLogout } from "@/Utils/Helpers/SwalHelpers";
import { useLocation, Link } from "react-router-dom";

const Header = () => {
  const { user, setUser } = useAuthStateContext();
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes("/dashboard")) return "Dashboard";
    if (path.includes("/mahasiswa")) return "Data Mahasiswa";
    if (path.includes("/dosen")) return "Data Dosen";
    if (path.includes("/matakuliah")) return "Mata Kuliah";
    if (path.includes("/users")) return "Manajemen User";
    return "Halaman Admin";
  };

  const handleLogout = () => {
    confirmLogout(() => {
      setUser(null);
      window.location.href = "/";
    });
  };

  return (
    <header className="bg-white shadow px-6 py-4 flex justify-between items-center relative">
      <h1 className="text-xl font-semibold text-gray-800 capitalize">
        {getPageTitle()}
      </h1>
      <div className="relative">
        <button 
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="flex items-center space-x-2 focus:outline-none"
        >
          <span className="text-sm text-gray-700 font-medium hidden md:block">
            {user?.name || "User"}
          </span>
          <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0 hover:ring-2 hover:ring-blue-500 transition-all"></div>
        </button>

        {isDropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-lg z-50 overflow-hidden">
            <div className="px-4 py-3 border-b bg-gray-50">
              <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
            
            <Link 
              to="#" 
              onClick={() => setIsDropdownOpen(false)}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 transition-colors"
            >
              Profil
            </Link>
            
            <button 
              onClick={handleLogout} 
              className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;