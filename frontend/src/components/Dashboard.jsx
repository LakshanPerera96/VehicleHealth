import React, { useState, useEffect } from 'react';
import { 
  CheckSquare, 
  Wrench, 
  FileText, 
  Truck, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock
} from 'lucide-react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { dailyCheckAPI, maintenanceAPI, monthlyReportAPI, vehicleAPI } from '../services/api';
import toast from 'react-hot-toast';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement);

const Dashboard = () => {
  const [stats, setStats] = useState({
    dailyChecks: {},
    maintenance: {},
    monthlyReports: {},
    vehicles: {}
  });
  const [recentChecks, setRecentChecks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setIsLoading(true);
      const [dailyStats, maintenanceStats, monthlyStats, vehicleStats, recentChecksData] = await Promise.all([
        dailyCheckAPI.getStats(),
        maintenanceAPI.getStats(),
        monthlyReportAPI.getStats(),
        vehicleAPI.getStats(),
        dailyCheckAPI.getAll({ limit: 5 })
      ]);

      setStats({
        dailyChecks: dailyStats.data,
        maintenance: maintenanceStats.data,
        monthlyReports: monthlyStats.data,
        vehicles: vehicleStats.data
      });

      setRecentChecks(recentChecksData.data.dailyChecks || []);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      console.error('Dashboard error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Ready': return 'text-green-600';
      case 'Not Ready': return 'text-red-600';
      case 'Needs Service': return 'text-yellow-600';
      case 'Unsafe': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Ready': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Not Ready': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'Needs Service': return <Wrench className="h-4 w-4 text-yellow-600" />;
      case 'Unsafe': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return <Clock className="h-4 w-4 text-gray-600" />;
    }
  };

  // Chart data
  const dailyCheckChartData = {
    labels: ['Ready', 'Not Ready', 'Needs Service', 'Unsafe'],
    datasets: [
      {
        label: 'Daily Checks',
        data: [
          stats.dailyChecks.readyChecks || 0,
          stats.dailyChecks.notReadyChecks || 0,
          stats.dailyChecks.needsServiceChecks || 0,
          stats.dailyChecks.unsafeChecks || 0
        ],
        backgroundColor: [
          '#10B981',
          '#EF4444',
          '#F59E0B',
          '#DC2626'
        ],
        borderWidth: 0
      }
    ]
  };

  const maintenanceChartData = {
    labels: ['Planned', 'In Progress', 'Completed'],
    datasets: [
      {
        label: 'Maintenance Status',
        data: [
          stats.maintenance.plannedLogs || 0,
          stats.maintenance.inProgressLogs || 0,
          stats.maintenance.completedLogs || 0
        ],
        backgroundColor: [
          '#3B82F6',
          '#F59E0B',
          '#10B981'
        ],
        borderWidth: 0
      }
    ]
  };

  const vehicleChartData = {
    labels: ['Active', 'Inactive', 'Maintenance'],
    datasets: [
      {
        label: 'Vehicle Status',
        data: [
          stats.vehicles.activeVehicles || 0,
          stats.vehicles.inactiveVehicles || 0,
          stats.vehicles.maintenanceVehicles || 0
        ],
        backgroundColor: [
          '#10B981',
          '#6B7280',
          '#F59E0B'
        ],
        borderWidth: 0
      }
    ]
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Overview of your vehicle health monitoring system</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <CheckSquare className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Daily Checks</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.dailyChecks.totalChecks || 0}
                </p>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-green-600">
                {stats.dailyChecks.readyPercentage || 0}% Ready
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <Wrench className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Maintenance Logs</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.maintenance.totalLogs || 0}
                </p>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-blue-600">
                {stats.maintenance.completionRate || 0}% Completed
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <FileText className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Monthly Reports</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.monthlyReports.totalReports || 0}
                </p>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-gray-600">
                Total Cost: ${stats.monthlyReports.totalCost || 0}
              </span>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Truck className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Vehicles</p>
                <p className="text-2xl font-bold text-gray-900">
                  {stats.vehicles.totalVehicles || 0}
                </p>
              </div>
            </div>
            <div className="mt-2">
              <span className="text-sm text-green-600">
                {stats.vehicles.activeVehicles || 0} Active
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Daily Check Status</h3>
          <Doughnut 
            data={dailyCheckChartData} 
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom',
                },
              },
            }}
          />
        </div>

        <div className="chart-container">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Status</h3>
          <Doughnut 
            data={maintenanceChartData} 
            options={{
              responsive: true,
              plugins: {
                legend: {
                  position: 'bottom',
                },
              },
            }}
          />
        </div>
      </div>

      {/* Recent Daily Checks */}
      <div className="card">
        <div className="card-header">
          <h3 className="text-lg font-semibold text-gray-900">Recent Daily Checks</h3>
        </div>
        <div className="card-body">
          {recentChecks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Vehicle ID</th>
                    <th>Driver</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Decision</th>
                  </tr>
                </thead>
                <tbody>
                  {recentChecks.map((check) => (
                    <tr key={check._id}>
                      <td className="font-medium">{check.vehicleId}</td>
                      <td>{check.completedBy}</td>
                      <td>{new Date(check.date).toLocaleDateString()}</td>
                      <td>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(check.finalDecision)}
                          <span className={getStatusColor(check.finalDecision)}>
                            {check.finalDecision}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className={`status-badge ${
                          check.finalDecision === 'Ready' ? 'status-ready' : 
                          check.finalDecision === 'Not Ready' ? 'status-not-ready' :
                          check.finalDecision === 'Needs Service' ? 'status-needs-service' :
                          'status-unsafe'
                        }`}>
                          {check.finalDecision}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8">
              <CheckSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No recent daily checks found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
