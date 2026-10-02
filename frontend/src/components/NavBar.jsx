import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { IoIosMenu } from "react-icons/io";
import { RxCross2 } from "react-icons/rx";
import { useStoreContext } from "../contextApi/contextApi";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken } = useStoreContext();
  const path = useLocation().pathname;
  const [navbarOpen, setNavbarOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onLogOutHandler = () => {
    setToken(null);
    localStorage.removeItem("JWT_TOKEN");
    navigate("/");
  };

  return (
    <nav
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100"
          : "bg-white border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-btnColor flex items-center justify-center shadow-sm">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
              </svg>
            </div>
            <span className="font-bold text-xl text-slate-800 tracking-tight">
              LinkSnap
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors ${
                path === "/" ? "text-btnColor" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors ${
                path === "/about" ? "text-btnColor" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              About
            </Link>

            {token && (
              <Link
                to="/dashboard"
                className={`text-sm font-medium transition-colors ${
                  path === "/dashboard" ? "text-btnColor" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Dashboard
              </Link>
            )}

            <div className="flex items-center space-x-4 ml-4 border-l pl-4 border-gray-200">
              {!token ? (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/register"
                    className="text-sm font-medium bg-btnColor text-white px-4 py-2 rounded-lg hover:bg-btnHover transition-colors shadow-sm"
                  >
                    Sign up
                  </Link>
                </>
              ) : (
                <button
                  onClick={onLogOutHandler}
                  className="text-sm font-medium text-slate-600 hover:text-red-600 transition-colors px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  Log out
                </button>
              )}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setNavbarOpen(!navbarOpen)}
              className="text-slate-600 hover:text-slate-900 p-2"
            >
              {navbarOpen ? (
                <RxCross2 className="w-6 h-6" />
              ) : (
                <IoIosMenu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden absolute top-16 left-0 right-0 bg-white border-b border-gray-100 transition-all duration-300 ease-in-out ${
          navbarOpen ? "opacity-100 visible" : "opacity-0 invisible h-0"
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-4 shadow-lg bg-white">
          <Link
            to="/"
            onClick={() => setNavbarOpen(false)}
            className="block text-base font-medium text-slate-800 hover:text-btnColor"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setNavbarOpen(false)}
            className="block text-base font-medium text-slate-800 hover:text-btnColor"
          >
            About
          </Link>

          {token && (
            <Link
              to="/dashboard"
              onClick={() => setNavbarOpen(false)}
              className="block text-base font-medium text-slate-800 hover:text-btnColor"
            >
              Dashboard
            </Link>
          )}

          <div className="pt-4 border-t border-gray-100 flex flex-col space-y-3">
            {!token ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setNavbarOpen(false)}
                  className="block w-full text-center text-base font-medium text-slate-600 hover:text-slate-900 py-2 border border-slate-200 rounded-lg"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setNavbarOpen(false)}
                  className="block w-full text-center text-base font-medium bg-btnColor text-white px-4 py-2 rounded-lg hover:bg-btnHover"
                >
                  Sign up
                </Link>
              </>
            ) : (
              <button
                onClick={() => {
                  onLogOutHandler();
                  setNavbarOpen(false);
                }}
                className="block w-full text-center text-base font-medium text-red-600 hover:bg-red-50 py-2 rounded-lg border border-red-200"
              >
                Log out
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
