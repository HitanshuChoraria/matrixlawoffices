import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Eager load Home for fast initial LCP on "/"
import Home from './pages/Home';

// Lazy load secondary public pages
const About = lazy(() => import('./pages/About'));
const PracticeAreas = lazy(() => import('./pages/PracticeAreas'));
const Team = lazy(() => import('./pages/Team'));
const Contact = lazy(() => import('./pages/Contact'));
const Blog = lazy(() => import('./pages/Blog'));
const Judgements = lazy(() => import('./pages/Judgements'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Lazy load Auth Pages
const EmployeeLogin = lazy(() => import('./pages/auth/EmployeeLogin'));
const ClientLogin = lazy(() => import('./pages/auth/ClientLogin'));
const Signup = lazy(() => import('./pages/auth/Signup'));
const ForgotPassword = lazy(() => import('./pages/ForgotPassword'));

// Lazy load Dashboard Layouts
const EmployeeLayout = lazy(() => import('./layouts/EmployeeLayout'));
const ClientLayout = lazy(() => import('./layouts/ClientLayout'));

// Lazy load Employee Dashboard Pages
const EmployeeDashboard = lazy(() => import('./pages/employee/Dashboard'));
const EmployeeCases = lazy(() => import('./pages/employee/MyCases'));
const EmployeeCalendar = lazy(() => import('./pages/employee/Calendar'));
const EmployeeDocuments = lazy(() => import('./pages/employee/Documents'));
const EmployeeClients = lazy(() => import('./pages/employee/Clients'));
const EmployeeTasks = lazy(() => import('./pages/employee/Tasks'));
const EmployeeTimeTracking = lazy(() => import('./pages/employee/TimeTracking'));
const EmployeeMessages = lazy(() => import('./pages/employee/Messages'));
const EmployeeReports = lazy(() => import('./pages/employee/Reports'));
const EmployeeSettings = lazy(() => import('./pages/employee/Settings'));

// Lazy load Client Dashboard Pages
const ClientDashboard = lazy(() => import('./pages/client/Dashboard'));
const ClientCases = lazy(() => import('./pages/client/MyCases'));
const ClientDocuments = lazy(() => import('./pages/client/Documents'));
const ClientBilling = lazy(() => import('./pages/client/Billing'));
const ClientMessages = lazy(() => import('./pages/client/Messages'));
const ClientProfile = lazy(() => import('./pages/client/Profile'));

import './styles/layout.css';

// Layout wrapper component for public pages
const PublicLayout = ({ children }) => (
    <>
        <Navbar />
        <main className="main-content">
            {children}
        </main>
        <Footer />
    </>
);

const RouteFallback = () => (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }} aria-label="Loading page" />
);

function App() {
    return (
        <AuthProvider>
            <div className="app-container">
                <ScrollToTop />

                <Suspense fallback={<RouteFallback />}>
                    <Routes>
                        {/* Public Routes with Navbar/Footer */}
                        <Route path="/" element={<PublicLayout><Home /></PublicLayout>} />
                        <Route path="/about" element={<PublicLayout><About /></PublicLayout>} />
                        <Route path="/practice-areas" element={<PublicLayout><PracticeAreas /></PublicLayout>} />
                        <Route path="/team" element={<PublicLayout><Team /></PublicLayout>} />
                        <Route path="/contact" element={<PublicLayout><Contact /></PublicLayout>} />
                        <Route path="/blog" element={<PublicLayout><Blog /></PublicLayout>} />
                        <Route path="/judgements" element={<PublicLayout><Judgements /></PublicLayout>} />
                        <Route path="/terms" element={<PublicLayout><LegalPage type="terms" /></PublicLayout>} />
                        <Route path="/privacy" element={<PublicLayout><LegalPage type="privacy" /></PublicLayout>} />
                        <Route path="/disclaimer" element={<PublicLayout><LegalPage type="disclaimer" /></PublicLayout>} />

                        {/* Auth Routes - No Navbar/Footer */}
                        <Route path="/employee-login" element={<EmployeeLogin />} />
                        <Route path="/client-login" element={<ClientLogin />} />
                        <Route path="/signup" element={<Signup />} />
                        <Route path="/forgot-password" element={<ForgotPassword />} />

                        {/* Employee Dashboard Routes */}
                        <Route path="/employee" element={
                            <ProtectedRoute allowedUserType="employee">
                                <EmployeeLayout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<EmployeeDashboard />} />
                            <Route path="cases" element={<EmployeeCases />} />
                            <Route path="calendar" element={<EmployeeCalendar />} />
                            <Route path="documents" element={<EmployeeDocuments />} />
                            <Route path="clients" element={<EmployeeClients />} />
                            <Route path="tasks" element={<EmployeeTasks />} />
                            <Route path="time-tracking" element={<EmployeeTimeTracking />} />
                            <Route path="messages" element={<EmployeeMessages />} />
                            <Route path="reports" element={<EmployeeReports />} />
                            <Route path="settings" element={<EmployeeSettings />} />
                        </Route>

                        {/* Client Dashboard Routes */}
                        <Route path="/client" element={
                            <ProtectedRoute allowedUserType="client">
                                <ClientLayout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<ClientDashboard />} />
                            <Route path="cases" element={<ClientCases />} />
                            <Route path="documents" element={<ClientDocuments />} />
                            <Route path="billing" element={<ClientBilling />} />
                            <Route path="messages" element={<ClientMessages />} />
                            <Route path="profile" element={<ClientProfile />} />
                        </Route>

                        {/* Catch-all 404 Route */}
                        <Route path="*" element={<PublicLayout><NotFound /></PublicLayout>} />
                    </Routes>
                </Suspense>
            </div>
        </AuthProvider>
    );
}

export default App;
