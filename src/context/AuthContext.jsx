import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Mock user data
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

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [userType, setUserType] = useState(null); // 'employee' or 'client'
    const [isLoading, setIsLoading] = useState(true);
    const [registeredClients, setRegisteredClients] = useState([]);

    useEffect(() => {
        // Load registered clients
        const savedClients = localStorage.getItem('matrixRegisteredClients');
        if (savedClients) {
            setRegisteredClients(JSON.parse(savedClients));
        }

        // Check for existing session
        const savedUser = localStorage.getItem('matrixUser') || sessionStorage.getItem('matrixUser');
        const savedUserType = localStorage.getItem('matrixUserType') || sessionStorage.getItem('matrixUserType');

        if (savedUser && savedUserType) {
            setUser(JSON.parse(savedUser));
            setUserType(savedUserType);
        }
        setIsLoading(false);
    }, []);

    const loginEmployee = (email, password, remember = false) => {
        const employee = mockUsers.employees.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (employee) {
            const userData = { ...employee, password: undefined };
            setUser(userData);
            setUserType('employee');

            const storage = remember ? localStorage : sessionStorage;
            storage.setItem('matrixUser', JSON.stringify(userData));
            storage.setItem('matrixUserType', 'employee');

            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const loginClient = (email, password, remember = false) => {
        // Combine mock clients and dynamically registered clients
        const allClients = [...mockUsers.clients, ...registeredClients];
        const client = allClients.find(
            u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
        );

        if (client) {
            const userData = { ...client, password: undefined };
            setUser(userData);
            setUserType('client');

            const storage = remember ? localStorage : sessionStorage;
            storage.setItem('matrixUser', JSON.stringify(userData));
            storage.setItem('matrixUserType', 'client');

            return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
    };

    const signupClient = (userData) => {
        // Check if user already exists
        const allClients = [...mockUsers.clients, ...registeredClients];
        if (allClients.find(u => u.email.toLowerCase() === userData.email.toLowerCase())) {
            return { success: false, error: 'Email already registered' };
        }

        const newUser = {
            ...userData,
            id: Date.now(),
            avatar: userData.name.split(' ').map(n => n[0]).join('').toUpperCase()
        };

        const updatedClients = [...registeredClients, newUser];
        setRegisteredClients(updatedClients);
        localStorage.setItem('matrixRegisteredClients', JSON.stringify(updatedClients));

        return { success: true };
    };

    const logout = () => {
        setUser(null);
        setUserType(null);
        localStorage.removeItem('matrixUser');
        localStorage.removeItem('matrixUserType');
        sessionStorage.removeItem('matrixUser');
        sessionStorage.removeItem('matrixUserType');
    };

    const value = {
        user,
        userType,
        isLoading,
        isAuthenticated: !!user,
        isEmployee: userType === 'employee',
        isClient: userType === 'client',
        loginEmployee,
        loginClient,
        signupClient,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
