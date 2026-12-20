import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Demo mock accounts for local portal preview
const mockUsers = {
    employees: [
        { id: 1, email: 'employee@matrix.com', password: 'password123', name: 'John Smith', role: 'Senior Partner', avatar: 'JS' },
        { id: 2, email: 'lawyer@matrix.com', password: 'password123', name: 'Sarah Johnson', role: 'Associate', avatar: 'SJ' },
    ],
    clients: [
        { id: 1, email: 'client@matrix.com', password: 'password123', name: 'Robert Williams', company: 'Tech Corp', avatar: 'RW' },
        { id: 2, email: 'user@example.com', password: 'password123', name: 'Emily Davis', company: 'Davis Industries', avatar: 'ED' },
    ]
};

function safeParseJSON(value, fallback = null) {
    if (!value) return fallback;
    try {
        return JSON.parse(value);
    } catch {
        return fallback;
    }
}

function getInitials(name = '') {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'U';
    return parts.slice(0, 2).map((p) => p[0]).join('').toUpperCase();
}

function clearSessionStorage() {
    localStorage.removeItem('matrixUser');
    localStorage.removeItem('matrixUserType');
    sessionStorage.removeItem('matrixUser');
    sessionStorage.removeItem('matrixUserType');
}

function persistSession(userData, type, remember) {
    // Always clear both storages first so stale sessions cannot shadow current login
    clearSessionStorage();
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem('matrixUser', JSON.stringify(userData));
    storage.setItem('matrixUserType', type);
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [userType, setUserType] = useState(null); // 'employee' or 'client'
    const [isLoading, setIsLoading] = useState(true);
    const [registeredClients, setRegisteredClients] = useState([]);

    useEffect(() => {
        try {
            const savedClients = safeParseJSON(localStorage.getItem('matrixRegisteredClients'), []);
            if (Array.isArray(savedClients)) {
                setRegisteredClients(savedClients);
            } else {
                localStorage.removeItem('matrixRegisteredClients');
            }

            const savedUser = safeParseJSON(
                localStorage.getItem('matrixUser') || sessionStorage.getItem('matrixUser'),
                null
            );
            const savedUserType =
                localStorage.getItem('matrixUserType') || sessionStorage.getItem('matrixUserType');

            if (savedUser && (savedUserType === 'employee' || savedUserType === 'client')) {
                setUser(savedUser);
                setUserType(savedUserType);
            } else if (savedUser || savedUserType) {
                clearSessionStorage();
            }
        } catch {
            clearSessionStorage();
        } finally {
            setIsLoading(false);
        }
    }, []);

    const loginEmployee = (email, password, remember = false) => {
        const normalizedEmail = (email || '').trim().toLowerCase();
        const employee = mockUsers.employees.find(
            (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
        );

        if (employee) {
            const { password: _removed, ...userData } = employee;
            setUser(userData);
            setUserType('employee');
            persistSession(userData, 'employee', remember);
            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const loginClient = (email, password, remember = false) => {
        const normalizedEmail = (email || '').trim().toLowerCase();
        const allClients = [...mockUsers.clients, ...registeredClients];
        const client = allClients.find(
            (u) => u.email.toLowerCase() === normalizedEmail && u.password === password
        );

        if (client) {
            const { password: _removed, ...userData } = client;
            setUser(userData);
            setUserType('client');
            persistSession(userData, 'client', remember);
            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const signupClient = (userData) => {
        const normalizedEmail = (userData.email || '').trim().toLowerCase();
        const trimmedName = (userData.name || '').trim();

        if (!trimmedName || !normalizedEmail || !userData.password) {
            return { success: false, error: 'Name, email, and password are required.' };
        }

        const allClients = [...mockUsers.clients, ...registeredClients];
        if (allClients.find((u) => u.email.toLowerCase() === normalizedEmail)) {
            return { success: false, error: 'Email already registered' };
        }

        const newUser = {
            ...userData,
            name: trimmedName,
            email: normalizedEmail,
            id: Date.now(),
            avatar: getInitials(trimmedName),
        };

        const updatedClients = [...registeredClients, newUser];
        setRegisteredClients(updatedClients);
        try {
            localStorage.setItem('matrixRegisteredClients', JSON.stringify(updatedClients));
        } catch {
            return { success: false, error: 'Unable to save account in browser storage.' };
        }

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        setUserType(null);
        clearSessionStorage();
    };

    const value = {
        user,
        userType,
        isLoading,
        isAuthenticated: Boolean(user),
        isEmployee: userType === 'employee',
        isClient: userType === 'client',
        loginEmployee,
        loginClient,
        signupClient,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
