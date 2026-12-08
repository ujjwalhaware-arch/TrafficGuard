import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { VALID_CREDENTIALS, USER_PROFILES, ROLE_CONFIGS } from '../types/authTypes';
const AuthContext = createContext(undefined);
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    // Restore session on mount
    useEffect(() => {
        try {
            const savedUser = sessionStorage.getItem('trafficAI_user');
            if (savedUser) {
                const parsed = JSON.parse(savedUser);
                if (parsed && parsed.role && USER_PROFILES[parsed.role]) {
                    setUser(parsed);
                }
            }
        }
        catch {
            sessionStorage.removeItem('trafficAI_user');
        }
    }, []);
    const login = useCallback((username, password, role) => {
        const credential = VALID_CREDENTIALS.find((c) => c.username === username && c.password === password && c.role === role);
        if (!credential) {
            return { success: false, error: 'Invalid credentials. Please check your username and password.' };
        }
        const profile = USER_PROFILES[role];
        setUser(profile);
        sessionStorage.setItem('trafficAI_user', JSON.stringify(profile));
        return { success: true };
    }, []);
    const quickLogin = useCallback((role) => {
        const profile = USER_PROFILES[role] || USER_PROFILES['commissioner'];
        setUser(profile);
        sessionStorage.setItem('trafficAI_user', JSON.stringify(profile));
        return { success: true };
    }, []);
    const logout = useCallback(() => {
        setUser(null);
        sessionStorage.removeItem('trafficAI_user');
    }, []);
    const roleConfig = user ? ROLE_CONFIGS[user.role] : null;
    const hasPermission = useCallback((permission) => {
        if (!roleConfig)
            return false;
        return roleConfig.permissions[permission];
    }, [roleConfig]);
    const isTabAllowed = useCallback((tab) => {
        if (!roleConfig)
            return false;
        return roleConfig.allowedTabs.includes(tab);
    }, [roleConfig]);
    return (<AuthContext.Provider value={{
            user,
            role: user?.role ?? null,
            isAuthenticated: !!user,
            roleConfig,
            login,
            quickLogin,
            logout,
            hasPermission,
            isTabAllowed,
        }}>
      {children}
    </AuthContext.Provider>);
};
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
