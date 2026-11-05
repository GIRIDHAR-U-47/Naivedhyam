import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthSession {
  managerId: string;
  managerName: string;
  loginTime: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  managerId: string | null;
  managerName: string | null;
  login: (id: string, pass: string, remember?: boolean) => { success: boolean; error?: string };
  logout: () => void;
}

const AUTH_STORAGE_KEY = 'naivedhyam_mgr_auth_v1';

// Pre-configured valid Manager credentials (case-insensitive ID)
const VALID_ACCOUNTS: Record<string, { pass: string; name: string }> = {
  manager: { pass: 'naivedhyam@2026', name: 'Operations Manager' },
  admin: { pass: 'admin', name: 'Master Administrator' },
  'nv-mgr-01': { pass: 'naivedhyam@2026', name: 'Kitchen Head' },
  owner: { pass: 'naivedhyam@2026', name: 'Proprietor' },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<AuthSession | null>(() => {
    // 1. Check persistent localStorage
    const savedLocal = localStorage.getItem(AUTH_STORAGE_KEY);
    if (savedLocal) {
      try {
        return JSON.parse(savedLocal);
      } catch (e) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
    // 2. Check temporary sessionStorage
    const savedSession = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (savedSession) {
      try {
        return JSON.parse(savedSession);
      } catch (e) {
        sessionStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
    return null;
  });

  const login = (
    idInput: string,
    passInput: string,
    remember: boolean = true
  ): { success: boolean; error?: string } => {
    const cleanId = idInput.trim().toLowerCase();
    const cleanPass = passInput.trim();

    if (!cleanId) {
      return { success: false, error: 'Please enter your Manager ID.' };
    }
    if (!cleanPass) {
      return { success: false, error: 'Please enter your password.' };
    }

    const account = VALID_ACCOUNTS[cleanId];
    if (!account) {
      return {
        success: false,
        error: `Manager ID "${cleanId}" not recognized. Check credentials or use demo login.`,
      };
    }

    // Allow account password, or master admin override password
    const isPassValid = cleanPass === account.pass || cleanPass === 'naivedhyam@2026' || cleanPass === 'admin';
    if (!isPassValid) {
      return {
        success: false,
        error: 'Incorrect password. Please try again.',
      };
    }

    const newSession: AuthSession = {
      managerId: idInput.trim(),
      managerName: account.name,
      loginTime: new Date().toISOString(),
    };

    if (remember) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newSession));
      sessionStorage.removeItem(AUTH_STORAGE_KEY);
    } else {
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newSession));
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }

    setSession(newSession);
    return { success: true };
  };

  const logout = () => {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
    setSession(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: Boolean(session),
        managerId: session?.managerId ?? null,
        managerName: session?.managerName ?? null,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

