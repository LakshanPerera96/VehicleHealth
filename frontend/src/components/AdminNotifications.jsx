import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  CheckCircle, 
  AlertTriangle, 
  Clock, 
  Eye,
  X,
  FileText,
  Image as ImageIcon
} from 'lucide-react';
import { dailyCheckAPI, monthlyReportAPI } from '../services/api';
import toast from 'react-hot-toast';

const AdminNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      setIsLoading(true);
      // Fetch daily checks and monthly reports that need admin attention
      const [dailyChecksResponse, monthlyReportsResponse] = await Promise.all([
        dailyCheckAPI.getAll({ adminStatus: 'pending', limit: 10 }),
        monthlyReportAPI.getAll({ adminStatus: 'pending', limit: 10 })
      ]);

      const dailyChecks = dailyChecksResponse.data.dailyChecks || [];
      const monthlyReports = monthlyReportsResponse.data.monthlyReports || [];

      // Combine and format notifications
      const allNotifications = [
        ...dailyChecks.map(check => ({
          id: `daily-${check._id}`,
          type: 'daily_check',
          title: 'Daily Check Submitted',
          message: `Vehicle ${check.vehicleId} - Status: ${check.finalDecision}`,
          driver: check.completedBy,
          date: check.date,
          priority: check.finalDecision !== 'Ready' ? 'high' : 'medium',
          requiresAttention: check.finalDecision !== 'Ready',
          data: check
        })),
        ...monthlyReports.map(report => ({
          id: `monthly-${report._id}`,
          type: 'monthly_report',
          title: 'Monthly Report Submitted',
          message: `Vehicle ${report.vehicleId} - ${report.month}/${report.year}`,
          driver: report.completedBy,
          date: report.date,
          priority: 'medium',
          hasImages: report.images && report.images.length > 0,
          data: report
        }))
      ];

      // Sort by date (newest first)
      allNotifications.sort((a, b) => new Date(b.date) - new Date(a.date));
      setNotifications(allNotifications);
    } catch (error) {
      toast.error('Failed to load notifications');
    } finally {
      setIsLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'daily_check': return <CheckCircle className="h-4 w-4" />;
      case 'monthly_report': return <FileText className="h-4 w-4" />;
      default: return <Bell className="h-4 w-4" />;
    }
  };

  const handleMarkAsRead = (notificationId) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
    toast.success('Notification marked as read');
  };

  const handleViewDetails = (notification) => {
    // In a real app, this would navigate to detailed view
    toast.info(`Viewing details for ${notification.title}`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Notification Bell */}
      <button
        onClick={() => setShowNotifications(!showNotifications)}
        className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md"
      >
        <Bell className="h-5 w-5" />
        {notifications.length > 0 && (
          <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            {notifications.length}
          </span>
        )}
      </button>

      {/* Notifications Dropdown */}
      {showNotifications && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setShowNotifications(false)}
          />
          <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 z-20 max-h-96 overflow-y-auto">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Admin Notifications
                </h3>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-2">
              {notifications.length === 0 ? (
                <div className="text-center py-8">
                  <Bell className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">No new notifications</p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                    onClick={() => handleViewDetails(notification)}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-1 rounded-full ${getPriorityColor(notification.priority)}`}>
                        {getTypeIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-medium text-gray-900">
                            {notification.title}
                          </h4>
                          <span className="text-xs text-gray-500">
                            {new Date(notification.date).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">
                          {notification.message}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center space-x-2">
                            <span className="text-xs text-gray-500">
                              By: {notification.driver}
                            </span>
                            {notification.requiresAttention && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                <AlertTriangle className="h-3 w-3 mr-1" />
                                Attention Required
                              </span>
                            )}
                            {notification.hasImages && (
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                                <ImageIcon className="h-3 w-3 mr-1" />
                                Has Images
                              </span>
                            )}
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleMarkAsRead(notification.id);
                            }}
                            className="text-gray-400 hover:text-gray-600"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {notifications.length > 0 && (
              <div className="p-3 border-t border-gray-200">
                <button
                  onClick={() => {
                    setNotifications([]);
                    toast.success('All notifications marked as read');
                  }}
                  className="w-full text-sm text-blue-600 hover:text-blue-800"
                >
                  Mark all as read
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AdminNotifications;
