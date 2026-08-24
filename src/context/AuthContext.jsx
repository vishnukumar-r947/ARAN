import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

// Industrial safety robot avatar SVG — friendly ARAN guardian character
export const OWNER_ROBOT_AVATAR = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="50" fill="#0f172a"/>
  <rect x="32" y="16" width="36" height="34" rx="9" fill="#0284c7"/>
  <rect x="38" y="24" width="24" height="16" rx="5" fill="#0b1929"/>
  <rect x="40" y="26" width="20" height="12" rx="4" fill="#38bdf8" opacity="0.95"/>
  <circle cx="45" cy="32" r="3.5" fill="#ffffff"/>
  <circle cx="55" cy="32" r="3.5" fill="#ffffff"/>
  <circle cx="45" cy="32" r="1.8" fill="#0284c7"/>
  <circle cx="55" cy="32" r="1.8" fill="#0284c7"/>
  <rect x="44" y="37" width="12" height="2.5" rx="1.25" fill="#38bdf8" opacity="0.8"/>
  <rect x="47" y="6" width="6" height="12" rx="3" fill="#1d4ed8"/>
  <circle cx="50" cy="5" r="5" fill="#10b981"/>
  <circle cx="50" cy="5" r="2.5" fill="#ecfdf5"/>
  <rect x="28" y="52" width="44" height="32" rx="9" fill="#1e293b"/>
  <rect x="28" y="62" width="44" height="9" fill="#f59e0b"/>
  <path d="M44,67 L50,62 L56,67 L56,74 Q50,78 44,74 Z" fill="#0284c7"/>
  <circle cx="50" cy="70" r="2" fill="#38bdf8"/>
  <rect x="38" y="75" width="10" height="6" rx="3" fill="#334155"/>
  <rect x="52" y="75" width="10" height="6" rx="3" fill="#334155"/>
  <rect x="16" y="52" width="12" height="22" rx="6" fill="#334155"/>
  <rect x="72" y="52" width="12" height="22" rx="6" fill="#334155"/>
  <rect x="12" y="68" width="11" height="11" rx="5.5" fill="#475569"/>
  <rect x="77" y="68" width="11" height="11" rx="5.5" fill="#475569"/>
  <rect x="30" y="84" width="10" height="10" rx="5" fill="#334155"/>
  <rect x="60" y="84" width="10" height="10" rx="5" fill="#334155"/>
</svg>`)}`;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sentinel_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.role === 'owner') {
          parsed.avatar = OWNER_ROBOT_AVATAR;
          if (!parsed.name || parsed.name === 'Vishnukumar' || parsed.name === 'Arunachalam Murugan') {
            parsed.name = 'Vishnu Kumar';
          }
          parsed.roleTitle = 'Plant Owner / Owner';
        }
        return parsed;
      }
      return null;
    } catch {
      return null;
    }
  });

  const [hasCompletedIntro, setHasCompletedIntro] = useState(() => {
    try {
      return sessionStorage.getItem('sentinel_intro_done') === 'true';
    } catch {
      return false;
    }
  });

  const login = (role = 'owner', email = 'owner@srilakshmiprecision.in', rememberMe = true) => {
    const isOwner = role === 'owner';
    const newUser = {
      id: isOwner ? 'USR-OWNER-01' : 'USR-MGR-02',
      name: isOwner ? 'Vishnu Kumar' : 'Dhanasekaran Ganesan',
      email: email || (isOwner ? 'owner@srilakshmiprecision.in' : 'supervisor@srilakshmiprecision.in'),
      phone: isOwner ? '+91 98400 12345' : '+91 97890 56789',
      role: role, // 'owner' or 'manager'
      roleTitle: isOwner ? 'Plant Owner / Owner' : 'Shop Floor Production Supervisor',
      organization: 'Sri Lakshmi Precision Engineering (MSME Unit)',
      plantLocation: 'Ambattur Industrial Estate, Chennai, TN',
      avatar: isOwner
        ? OWNER_ROBOT_AVATAR
        : 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      lastLogin: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setUser(newUser);
    if (rememberMe) {
      localStorage.setItem('sentinel_user', JSON.stringify(newUser));
    }
    return newUser;
  };

  /** Update visible profile fields without a full re-login */
  const updateUser = (fields) => {
    setUser(prev => {
      if (!prev) return prev;
      const updated = { ...prev, ...fields };
      try {
        localStorage.setItem('sentinel_user', JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
      return updated;
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sentinel_user');
  };

  const completeIntro = () => {
    setHasCompletedIntro(true);
    try {
      sessionStorage.setItem('sentinel_intro_done', 'true');
    } catch (e) {
      console.warn(e);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isOwner: user?.role === 'owner',
      isManager: user?.role === 'manager',
      login,
      updateUser,
      logout,
      hasCompletedIntro,
      completeIntro
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
