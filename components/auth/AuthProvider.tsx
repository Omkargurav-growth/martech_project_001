"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { UserRole, MockUser, getMockUserById } from "@/lib/mockAuth";

interface AuthContextType {
  user: {
    id: string;
    name: string;
    role: UserRole;
    email: string;
    organizationId?: string;
    companyId?: string;
    departmentId?: string;
  } | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ 
  children, 
  initialUser = null 
}: { 
  children: React.ReactNode, 
  initialUser?: AuthContextType["user"] 
}) {
  const [user, setUser] = useState<AuthContextType["user"]>(initialUser);
  const [loading, setLoading] = useState(!initialUser);

  useEffect(() => {
    // If we have an initial user, we don't need to do anything
    if (initialUser) {
      setLoading(false);
      return;
    }
    
    // Fallback: If no initial user, we assume it's unauthenticated or loading
    setLoading(false);
  }, [initialUser]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
