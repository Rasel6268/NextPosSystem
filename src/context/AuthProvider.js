"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const res = await fetch("/api/auth/me");

      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    } catch (error) {
      console.error("Auth check failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      credentials: "include",
    });

    const data = await res.json();
    console.log(data);

    if (!res.ok) {
      throw new Error(data.error);
    }

    setUser(data.user);

    // Redirect based on role
    if (data.role === "admin") {
      router.push("/admin/dashboard");
    } else if (data.role === "manager") {
      router.push("/manager/dashboard");
    } else {
      router.push("/dashboard");
    }
  };

  const register = async (name, email, password, role) => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error);
    }

    // Auto login after registration
    await login(email, password);
  };

  const logout = async () => {
    await fetch("/api/auth/logout", {
    method: "POST",
    credentials: "include",
  });
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext value={{ user, loading, login, register,logout }}>
      {children}
    </AuthContext>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};
