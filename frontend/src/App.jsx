import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import PracticeAreas from './pages/PracticeAreas';
import Team from './pages/Team';
import Contact from './pages/Contact';
import Blog from './pages/Blog';
import Judgements from './pages/Judgements';
import LegalPage from './pages/LegalPage';
import NotFound from './pages/NotFound';

// Auth Pages
import EmployeeLogin from './pages/auth/EmployeeLogin';
import ClientLogin from './pages/auth/ClientLogin';
import Signup from './pages/auth/Signup';
import ForgotPassword from './pages/ForgotPassword';

// Dashboard Layouts
import EmployeeLayout from './layouts/EmployeeLayout';
import ClientLayout from './layouts/ClientLayout';

// Employee Dashboard Pages
import EmployeeDashboard from './pages/employee/Dashboard';
import EmployeeCases from './pages/employee/MyCases';
import EmployeeCalendar from './pages/employee/Calendar';
import EmployeeDocuments from './pages/employee/Documents';
import EmployeeClients from './pages/employee/Clients';
import EmployeeTasks from './pages/employee/Tasks';
import EmployeeTimeTracking from './pages/employee/TimeTracking';
import EmployeeMessages from './pages/employee/Messages';
import EmployeeReports from './pages/employee/Reports';
import EmployeeSettings from './pages/employee/Settings';

// Client Dashboard Pages
import ClientDashboard from './pages/client/Dashboard';
import ClientCases from './pages/client/MyCases';
import ClientDocuments from './pages/client/Documents';
import ClientBilling from './pages/client/Billing';
import ClientMessages from './pages/client/Messages';
import ClientProfile from './pages/client/Profile';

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

function App() {
    return (
        <AuthProvider>
            <div className="app-container">
                <ScrollToTop />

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
            </div>
        </AuthProvider>
    );
}

export default App;
