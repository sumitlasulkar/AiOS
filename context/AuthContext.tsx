"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase"; 

interface AuthContextType {
  user: User | null;
  role: "user" | "admin" | null;
  username: string | null;
  job: string | null;   // NAYA FIELD
  age: string | null;   // NAYA FIELD
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  username: null,
  job: null,
  age: null,
  loading: true,
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<"user" | "admin" | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [job, setJob] = useState<string | null>(null);
  const [age, setAge] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setRole(data.role === "admin" ? "admin" : "user");
            setUsername(data.username || currentUser.email?.split('@')[0] || "Operator");
            setJob(data.job || "Cyber Operator"); // Default fallback
            setAge(data.age || "Classified");      // Default fallback
          } else {
            setRole("user");
            setUsername(currentUser.email?.split('@')[0] || "Operator");
            setJob("Cyber Operator");
            setAge("Classified");
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        setRole(null);
        setUsername(null);
        setJob(null);
        setAge(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user, role, username, job, age, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);