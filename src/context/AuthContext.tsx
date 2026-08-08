'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';

type User = {
  username: string;
  displayName: string;
  avatar: string;
};

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: true,
  login: () => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>({
    username: 'pouya',
    displayName: 'Pouya N.',
    avatar: 'P',
  });
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem('mapos_auth');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch (e) {}
    }
  }, []);

  const login = (username: string) => {
    const newUser = {
      username: username || 'pouya',
      displayName: (username ? username.charAt(0).toUpperCase() + username.slice(1) : 'Pouya') + ' N.',
      avatar: (username ? username.charAt(0) : 'P').toUpperCase(),
    };
    setUser(newUser);
    localStorage.setItem('mapos_auth', JSON.stringify(newUser));
    router.push('/home');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mapos_auth');
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
