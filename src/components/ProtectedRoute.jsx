import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedUserType }) => {
    const { isAuthenticated, userType, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return (
            <div className="loading-screen">
                <div className="loading-spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (!isAuthenticated) {
        // Redirect to appropriate login page
        const loginPath = allowedUserType === 'employee' ? '/employee-login' : '/client-login';
        return <Navigate to={loginPath} state={{ from: location }} replace />;
    }

    if (allowedUserType && userType !== allowedUserType) {
        // User is logged in but wrong type - redirect to their dashboard
        const dashboardPath = userType === 'employee' ? '/employee' : '/client';
        return <Navigate to={dashboardPath} replace />;
    }

    return children;
};

export default ProtectedRoute;
