import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../features/auth/AuthProvider";
import { motion } from "motion/react";
import { GraduationCap } from "lucide-react";

export interface ProtectedRouteProps {
  children: React.ReactElement;
}

/**
 * Loading screen with an elegant pulsing logo and spin effect.
 */
export const AuthLoadingScreen: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center space-y-4">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg"
        >
          <GraduationCap className="h-10 w-10" />
        </motion.div>
        
        <div className="flex flex-col items-center">
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">
            Menyemak Sesi Pengguna
          </h3>
          <p className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mt-1">
            Garis Panduan Tata Kelola Dana PIBG
          </p>
        </div>

        {/* Elegant tracking bar spinner */}
        <div className="w-48 h-1 bg-slate-200 rounded-full overflow-hidden mt-2">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full bg-blue-600 w-1/2 rounded-full relative"
          />
        </div>
      </div>
    </div>
  );
};

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <AuthLoadingScreen />;
  }

  if (!user) {
    // Redirect to login page and save previous location for post-login redirect
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};
