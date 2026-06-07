import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, GraduationCap, Lock } from "lucide-react";
import { LoginSekolahPage } from "../../routes/router";

export const PublicHeader: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: "Utama", path: "/" },
    { label: "Panduan", path: "/panduan" },
    { label: "Dokumen", path: "/dokumen" },
    { label: "Borang", path: "/borang" },
    { label: "Soalan Lazim", path: "/faq" },
  ];

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="bg-blue-600 text-white p-2 rounded-xl">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-slate-900 tracking-tight leading-none text-base">
                  Portal PIBG
                </span>
                <span className="text-[10px] text-slate-500 font-medium">
                  Gua Musang
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex space-x-1 items-center">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  isActive(item.path)
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pl-4 border-l border-slate-200 ml-4">
              <Link
                to="/login"
                id="header-log-masuk-sekolah"
                onMouseEnter={() => LoginSekolahPage.preload()}
                onFocus={() => LoginSekolahPage.preload()}
                onTouchStart={() => LoginSekolahPage.preload()}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-all shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-[0.98] tracking-wider"
              >
                <Lock className="h-3.5 w-3.5" />
                LOG MASUK SEKOLAH
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg cursor-pointer transition-colors"
              aria-label="Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium ${
                  isActive(item.path)
                    ? "text-blue-600 bg-blue-50 font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 pb-2 border-t border-slate-100 px-3 mt-3">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                onMouseEnter={() => LoginSekolahPage.preload()}
                onFocus={() => LoginSekolahPage.preload()}
                onTouchStart={() => LoginSekolahPage.preload()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-base font-bold shadow-sm cursor-pointer tracking-wider"
              >
                <Lock className="h-4.5 w-4.5" />
                LOG MASUK SEKOLAH
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
