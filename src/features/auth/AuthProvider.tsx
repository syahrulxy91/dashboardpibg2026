import React, { createContext, useContext, useEffect, useState } from "react";
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  signOut,
  IdTokenResult,
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, CustomClaims, handleFirestoreError, OperationType } from "../../lib/firebase";

export interface AuthContextType {
  user: User | null;
  claims: CustomClaims | null;
  loading: boolean;
  error: string | null;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshTokenClaims: () => Promise<CustomClaims | null>;
  setDemoClaims: (mockClaims: CustomClaims) => void; // Provided for sandbox testing
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [claims, setClaims] = useState<CustomClaims | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Helper to extract custom claims from user's ID token
  const getClaimsFromToken = async (currentUser: User): Promise<CustomClaims | null> => {
    try {
      const tokenResult: IdTokenResult = await currentUser.getIdTokenResult(true);
      const customClaims = tokenResult.claims as unknown as CustomClaims;

      // Ensure some default structure
      const parsedClaims: CustomClaims = {
        schoolIds: customClaims.schoolIds || [],
        roles: customClaims.roles || {},
        defaultSchoolId: customClaims.defaultSchoolId || "",
        isAdmin: !!customClaims.isAdmin,
      };

      // If user is brand-new or claims are unpopulated (sandbox check), we look up
      // if there's an associated Firestore user document to act as a fallback.
      // This ensures developers can test without requiring custom claims deployed immediately.
      if (parsedClaims.schoolIds && parsedClaims.schoolIds.length === 0) {
        const userDocRef = doc(db, "users", currentUser.uid);
        let userDocSnap;
        try {
          userDocSnap = await getDoc(userDocRef);
          if (userDocSnap?.exists()) {
            const data = userDocSnap.data();
            if (data && data.schoolIds) {
              parsedClaims.schoolIds = data.schoolIds;
              parsedClaims.roles = data.roles || {};
              parsedClaims.defaultSchoolId = data.defaultSchoolId || data.schoolIds[0] || "";
              parsedClaims.isAdmin = !!data.isAdmin;
            }
          } else {
            // Fallback for new empty accounts
            parsedClaims.schoolIds = ["WBA0021"];
            parsedClaims.roles = { "WBA0021": "admin" };
            parsedClaims.defaultSchoolId = "WBA0021";
            parsedClaims.isAdmin = false;
          }
        } catch (error) {
          console.warn("Firestore offline or inaccessible. Using fallback sandbox claims.", error);
          // Set standard sandbox claims as a safe fallback for offline mode
          parsedClaims.schoolIds = ["WBA0021"];
          parsedClaims.roles = { "WBA0021": "admin" };
          parsedClaims.defaultSchoolId = "WBA0021";
          parsedClaims.isAdmin = false;
        }
      }

      return parsedClaims;
    } catch (err) {
      console.error("Gagal mendapatkan token claims:", err);
      return null;
    }
  };

  // Helper to refresh token claims manually after critical API login
  const refreshTokenClaims = async (): Promise<CustomClaims | null> => {
    if (!auth.currentUser) return null;
    const freshClaims = await getClaimsFromToken(auth.currentUser);
    if (freshClaims) {
      setClaims(freshClaims);
    }
    return freshClaims;
  };

  // Allow setting dynamic sandbox/demo claims in frontend for easier debugging
  const setDemoClaims = (mockClaims: CustomClaims) => {
    setClaims((prev) => ({
      ...prev,
      ...mockClaims,
    }));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setLoading(true);
      setError(null);

      if (currentUser) {
        setUser(currentUser);
        // Ensure user document exists inside Firestore "users" collection
        const userDocRef = doc(db, "users", currentUser.uid);
        try {
          const userDocSnap = await getDoc(userDocRef);
          if (!userDocSnap.exists()) {
            // Set the brand-new user with sandbox/default accessibility
            await setDoc(userDocRef, {
              email: currentUser.email,
              displayName: currentUser.displayName || "Cikgu Baru",
              schoolIds: ["WBA0021"], // Default to demo school ID: SK Taman Melati
              roles: {
                WBA0021: "admin", // Default role in demo school
              },
              defaultSchoolId: "WBA0021",
              createdAt: serverTimestamp(),
            });
          }
        } catch (err) {
          console.warn("Ralat semakan profil pengguna Firestore. Menggunakan sandboxed fallback.", err);
        }

        // Retrieve claims
        const userClaims = await getClaimsFromToken(currentUser);
        setClaims(userClaims);
      } else {
        setUser(null);
        setClaims(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      setError(err?.message || "Daftar masuk Google gagal.");
      setLoading(false);
      throw err;
    }
  };

  const loginWithEmail = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err: any) {
      let friendlyMsg = "Daftar masuk gagal.";
      if (err?.code === "auth/user-not-found" || err?.code === "auth/wrong-password" || err?.code === "auth/invalid-credential") {
        friendlyMsg = "E-mel atau kata laluan salah.";
      }
      setError(friendlyMsg);
      setLoading(false);
      throw new Error(friendlyMsg);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOut(auth);
    } catch (err: any) {
      console.error("Gagal log keluar:", err);
    } finally {
      setUser(null);
      setClaims(null);
      setLoading(false);
    }
  };

  const val: AuthContextType = {
    user,
    claims,
    loading,
    error,
    loginWithGoogle,
    loginWithEmail,
    logout,
    refreshTokenClaims,
    setDemoClaims,
  };

  return <AuthContext.Provider value={val}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth mesti digunakan di dalam AuthProvider");
  }
  return context;
};
