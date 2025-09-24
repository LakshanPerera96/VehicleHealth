import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, Wrench } from 'lucide-react';
import toast from 'react-hot-toast';
import { maintenanceAPI } from '../services/api';
import VehicleSelector from './VehicleSelector';

const MaintenanceForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    reset
  } = useForm({
    defaultValues: {
      vehicleId: '',
      serviceType: '',
      description: '',
      scheduledDate: '',
      estimatedCost: '',
      priority: 'Medium',
      status: 'Planned',
      actualCost: '',
      mechanicDetails: '',
      remarks: '',
      completedBy: ''
    }
  });

  useEffect(() => {
    fetchVehicles();
    if (id) {
      fetchMaintenanceLog();
    }
  }, [id]);

  const fetchVehicles = async () => {
    try {
      const response = await vehicleAPI.getAll();
      setVehicles(response.data.vehicles || []);
    } catch (error) {
      toast.error('Failed to load vehicles');
    }
  };

  const fetchMaintenanceLog = async () => {
    try {
      setIsLoading(true);
      const response = await maintenanceAPI.getById(id);
      const log = response.data;
      
      reset({
        vehicleId: log.vehicleId,
        serviceType: log.serviceType,
        description: log.description,
        scheduledDate: log.scheduledDate ? new Date(log.scheduledDate).toISOString().split('T')[0] : '',
        estimatedCost: log.estimatedCost || '',
        priority: log.priority,
        status: log.status,
        actualCost: log.actualCost || '',
        mechanicDetails: log.mechanicDetails || '',
        remarks: log.remarks || '',
        completedBy: log.completedBy || ''
      });
    } catch (error) {
      toast.error('Failed to load maintenance log');
      navigate('/maintenance');
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const maintenanceData = {
        ...data,
        driverId: user.id,
        estimatedCost: data.estimatedCost ? parseFloat(data.estimatedCost) : undefined,
        actualCost: data.actualCost ? parseFloat(data.actualCost) : undefined,
        scheduledDate: data.scheduledDate ? new Date(data.scheduledDate) : undefined
      };

      if (id) {
        await maintenanceAPI.update(id, maintenanceData);
        toast.success('Maintenance log updated successfully');
      } else {
        await maintenanceAPI.create(maintenanceData);
        toast.success('Maintenance log created successfully');
      }
      
      navigate('/maintenance');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save maintenance log');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <button
          onClick={() => navigate('/maintenance')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Maintenance
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {id ? 'Edit Maintenance Log' : 'New Maintenance Log'}
        </h1>
        <p className="text-gray-600">
          Record vehicle maintenance tasks and service details
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">Vehicle Information</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Select Vehicle *</label>
                <select
                  {...register('vehicleId', { required: 'Vehicle selection is required' })}
                  className="form-select"
                >
                  <option value="">Choose a vehicle</option>
                  {vehicles.map((vehicle) => (
                    <option key={vehicle.vehicleId} value={vehicle.vehicleId}>
                      {vehicle.vehicleId} - {vehicle.model} ({vehicle.licensePlate})
                    </option>
                  ))}
                </select>
                {errors.vehicleId && (
                  <p className="mt-1 text-sm text-red-600">{errors.vehicleId.message}</p>
                )}
              </div>

              <div>
                <label className="form-label">Service Type *</label>
                <select
                  {...register('serviceType', { required: 'Service type is required' })}
                  className="form-select"
                >
                  <option value="">Select service type</option>
                  <option value="Routine Maintenance">Routine Maintenance</option>
                  <option value="Repair">Repair</option>
                  <option value="Inspection">Inspection</option>
                  <option value="Emergency">Emergency</option>
                  <option value="Replacement">Replacement</option>
                  <option value="Other">Other</option>
                </select>
                {errors.serviceType && (
                  <p className="mt-1 text-sm text-red-600">{errors.serviceType.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">Service Details</h3>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              <div>
                <label className="form-label">Description *</label>
                <textarea
                  {...register('description', { required: 'Description is required' })}
                  rows={4}
                  className="form-textarea"
                  placeholder="Describe the maintenance task or issue..."
                />
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Scheduled Date</label>
                  <input
                    {...register('scheduledDate')}
                    type="date"
                    className="form-input"
                  />
                </div>

                <div>
                  <label className="form-label">Priority *</label>
                  <select
                    {...register('priority', { required: 'Priority is required' })}
                    className="form-select"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                  {errors.priority && (
                    <p className="mt-1 text-sm text-red-600">{errors.priority.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="form-label">Status *</label>
                <select
                  {...register('status', { required: 'Status is required' })}
                  className="form-select"
                >
                  <option value="Planned">Planned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                {errors.status && (
                  <p className="mt-1 text-sm text-red-600">{errors.status.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">Cost & Service Provider</h3>
          </div>
          <div className="card-body">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Estimated Cost ($)</label>
                <input
                  {...register('estimatedCost')}
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-input"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="form-label">Actual Cost ($)</label>
                <input
                  {...register('actualCost')}
                  type="number"
                  step="0.01"
                  min="0"
                  className="form-input"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="form-label">Mechanic Details</label>
                <input
                  {...register('mechanicDetails')}
                  type="text"
                  className="form-input"
                  placeholder="Mechanic name and contact info"
                />
              </div>

              <div>
                <label className="form-label">Completed By</label>
                <input
                  {...register('completedBy')}
                  type="text"
                  className="form-input"
                  placeholder="Person who completed the work"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="form-label">Additional Remarks</label>
              <textarea
                {...register('remarks')}
                rows={3}
                className="form-textarea"
                placeholder="Any additional notes or observations..."
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/maintenance')}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn btn-primary flex items-center"
          >
            {isSubmitting ? (
              <div className="spinner mr-2"></div>
            ) : (
              <Save className="h-4 w-4 mr-2" />
            )}
            {id ? 'Update Log' : 'Create Log'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MaintenanceForm;
