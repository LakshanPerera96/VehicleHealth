import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import DailyCheckForm from './components/DailyCheckForm';
import DailyCheckList from './components/DailyCheckList';
import MaintenanceForm from './components/MaintenanceForm';
import MaintenanceList from './components/MaintenanceList';
import MonthlyReportForm from './components/MonthlyReportForm';
import MonthlyReportList from './components/MonthlyReportList';
import VehicleManagement from './components/VehicleManagement';
import UserManagement from './components/UserManagement';
import Reports from './components/Reports';
import AdminDashboard from './components/AdminDashboard';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" />;
};

// Public Route Component (redirect if logged in)
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return !token ? children : <Navigate to="/dashboard" />;
};

function App() {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <Router>
      <div className="App">
        <Toaster position="top-right" />
        
        {/* Public Routes */}
        <Routes>
          <Route 
            path="/login" 
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } 
          />
          <Route 
            path="/register" 
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } 
          />
        </Routes>

        {/* Protected Routes */}
        <Routes>
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <div className="flex h-screen bg-gray-100">
                  <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
                  <div className="flex-1 flex flex-col overflow-hidden">
                    <Navbar onMenuClick={() => setSidebarOpen(true)} />
                    <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
                      <Routes>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/daily-checks" element={<DailyCheckList />} />
                        <Route path="/daily-checks/new" element={<DailyCheckForm />} />
                        <Route path="/daily-checks/:id/edit" element={<DailyCheckForm />} />
                        <Route path="/maintenance" element={<MaintenanceList />} />
                        <Route path="/maintenance/new" element={<MaintenanceForm />} />
                        <Route path="/maintenance/:id/edit" element={<MaintenanceForm />} />
                        <Route path="/monthly-reports" element={<MonthlyReportList />} />
                        <Route path="/monthly-reports/new" element={<MonthlyReportForm />} />
                        <Route path="/monthly-reports/:id/edit" element={<MonthlyReportForm />} />
                        <Route path="/vehicles" element={<VehicleManagement />} />
                        <Route path="/users" element={<UserManagement />} />
                        <Route path="/reports" element={<Reports />} />
                        <Route path="/admin" element={<AdminDashboard />} />
                        <Route path="/" element={<Navigate to="/dashboard" />} />
                      </Routes>
                    </main>
                  </div>
                </div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
