import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Eye, 
  Edit, 
  Trash2, 
  CheckCircle, 
  AlertTriangle, 
  Wrench,
  Calendar
} from 'lucide-react';
import { dailyCheckAPI } from '../services/api';
import toast from 'react-hot-toast';

const DailyCheckList = () => {
  const [dailyChecks, setDailyChecks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetchDailyChecks();
  }, [currentPage, searchTerm, statusFilter]);

  const fetchDailyChecks = async () => {
    try {
      setIsLoading(true);
      const params = {
        page: currentPage,
        limit: 10,
        ...(searchTerm && { search: searchTerm }),
        ...(statusFilter && { finalDecision: statusFilter })
      };

      const response = await dailyCheckAPI.getAll(params);
      setDailyChecks(response.data.dailyChecks || []);
      setTotalPages(response.data.totalPages || 1);
      setTotal(response.data.total || 0);
    } catch (error) {
      toast.error('Failed to load daily checks');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this daily check?')) {
      try {
        await dailyCheckAPI.delete(id);
        toast.success('Daily check deleted successfully');
        fetchDailyChecks();
      } catch (error) {
        toast.error('Failed to delete daily check');
      }
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Ready': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'Not Ready': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case 'Needs Service': return <Wrench className="h-4 w-4 text-yellow-600" />;
      case 'Unsafe': return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return <AlertTriangle className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Ready': return 'status-ready';
      case 'Not Ready': return 'status-not-ready';
      case 'Needs Service': return 'status-needs-service';
      case 'Unsafe': return 'status-unsafe';
      default: return 'status-not-ready';
    }
  };

  const getCheckedCount = (checklist) => {
    return Object.values(checklist).filter(Boolean).length;
  };

  const getTotalChecklistItems = (checklist) => {
    return Object.keys(checklist).length;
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
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Daily Checks</h1>
          <p className="text-gray-600">Manage vehicle daily safety checks</p>
        </div>
        <Link
          to="/daily-checks/new"
          className="btn btn-primary flex items-center mt-4 sm:mt-0"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Daily Check
        </Link>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="card-body">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by vehicle ID or driver..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="form-input pl-10"
                />
              </div>
            </div>
            <div className="sm:w-48">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="form-select"
              >
                <option value="">All Status</option>
                <option value="Ready">Ready</option>
                <option value="Not Ready">Not Ready</option>
                <option value="Needs Service">Needs Service</option>
                <option value="Unsafe">Unsafe</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="card">
        <div className="card-header">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Daily Checks ({total})
            </h3>
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="h-4 w-4 mr-1" />
              Page {currentPage} of {totalPages}
            </div>
          </div>
        </div>
        <div className="card-body p-0">
          {dailyChecks.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Vehicle ID</th>
                    <th>Driver</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Checklist</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {dailyChecks.map((check) => (
                    <tr key={check._id}>
                      <td className="font-medium">{check.vehicleId}</td>
                      <td>{check.completedBy}</td>
                      <td>{new Date(check.date).toLocaleDateString()}</td>
                      <td>{check.time}</td>
                      <td>
                        <div className="text-sm">
                          {getCheckedCount(check.checklist)}/{getTotalChecklistItems(check.checklist)} items
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(check.finalDecision)}
                          <span className={`status-badge ${getStatusBadge(check.finalDecision)}`}>
                            {check.finalDecision}
                          </span>
                        </div>
                      </td>
                      <td>
                        <div className="flex items-center space-x-2">
                          <Link
                            to={`/daily-checks/${check._id}/edit`}
                            className="p-1 text-gray-600 hover:text-blue-600"
                            title="Edit"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                          <button
                            onClick={() => handleDelete(check._id)}
                            className="p-1 text-gray-600 hover:text-red-600"
                            title="Delete"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No daily checks found</h3>
              <p className="text-gray-500 mb-4">
                {searchTerm || statusFilter
                  ? 'Try adjusting your search criteria'
                  : 'Get started by creating your first daily check'
                }
              </p>
              {!searchTerm && !statusFilter && (
                <Link to="/daily-checks/new" className="btn btn-primary">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Daily Check
                </Link>
              )}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="card-footer">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-700">
                Showing {((currentPage - 1) * 10) + 1} to {Math.min(currentPage * 10, total)} of {total} results
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="btn btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DailyCheckList;
