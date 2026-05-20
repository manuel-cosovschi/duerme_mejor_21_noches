import { useState, useCallback } from 'react';

const AUTH_KEY = 'dmn_auth';
const USER_KEY = 'dmn_user';

const DEMO_USER = {
  id: 'demo',
  name: 'Usuario Demo',
  email: 'demo@duermemejor.com',
  avatar: null,
  joinedAt: new Date().toISOString(),
  isDemo: true,
};

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem(AUTH_KEY) === 'true';
  });

  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const login = useCallback(({ email, password, demo = false } = {}) => {
    if (demo) {
      localStorage.setItem(AUTH_KEY, 'true');
      localStorage.setItem(USER_KEY, JSON.stringify(DEMO_USER));
      setIsAuthenticated(true);
      setUser(DEMO_USER);
      return { success: true };
    }

    if (!email || !password) {
      return { success: false, error: 'Email y contraseña son requeridos.' };
    }

    if (password.length < 6) {
      return { success: false, error: 'Contraseña incorrecta. Inténtalo de nuevo.' };
    }

    const newUser = {
      id: Date.now().toString(),
      name: email.split('@')[0],
      email,
      avatar: null,
      joinedAt: new Date().toISOString(),
      isDemo: false,
    };

    localStorage.setItem(AUTH_KEY, 'true');
    localStorage.setItem(USER_KEY, JSON.stringify(newUser));
    setIsAuthenticated(true);
    setUser(newUser);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(USER_KEY);
    setIsAuthenticated(false);
    setUser(null);
  }, []);

  const updateUser = useCallback((updates) => {
    setUser((prev) => {
      const updated = { ...prev, ...updates };
      localStorage.setItem(USER_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  return { user, isAuthenticated, login, logout, updateUser };
}
