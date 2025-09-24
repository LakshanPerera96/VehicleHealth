import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { ArrowLeft, Save, FileText, Upload, X, Image as ImageIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { monthlyReportAPI, vehicleAPI } from '../services/api';

const MonthlyReportForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [isUploading, setIsUploading] = useState(false);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      vehicleId: '',
      odometerReading: '',
      issues: '',
      actionsTaken: '',
      nextServiceDate: '',
      serviceProvider: '',
      totalCost: '',
      completedBy: `${user.firstName} ${user.lastName}`
    }
  });

  useEffect(() => {
    fetchVehicles();
    if (id) {
      fetchMonthlyReport();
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

  const fetchMonthlyReport = async () => {
    try {
      setIsLoading(true);
      const response = await monthlyReportAPI.getById(id);
      const report = response.data;
      
      reset({
        vehicleId: report.vehicleId,
        odometerReading: report.odometerReading || '',
        issues: report.issues || '',
        actionsTaken: report.actionsTaken || '',
        nextServiceDate: report.nextServiceDate ? new Date(report.nextServiceDate).toISOString().split('T')[0] : '',
        serviceProvider: report.serviceProvider || '',
        totalCost: report.totalCost || '',
        completedBy: report.completedBy
      });
    } catch (error) {
      toast.error('Failed to load monthly report');
      navigate('/monthly-reports');
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (files) => {
    setIsUploading(true);
    try {
      const uploadPromises = Array.from(files).map(async (file) => {
        // In a real application, you would upload to a cloud service like AWS S3, Cloudinary, etc.
        // For now, we'll simulate the upload and store the file info
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = (e) => {
            resolve({
              id: Date.now() + Math.random(),
              name: file.name,
              size: file.size,
              type: file.type,
              url: e.target.result,
              file: file
            });
          };
          reader.readAsDataURL(file);
        });
      });

      const uploadedFiles = await Promise.all(uploadPromises);
      setUploadedImages(prev => [...prev, ...uploadedFiles]);
      toast.success(`${files.length} image(s) uploaded successfully`);
    } catch (error) {
      toast.error('Failed to upload images');
    } finally {
      setIsUploading(false);
    }
  };

  const removeImage = (imageId) => {
    setUploadedImages(prev => prev.filter(img => img.id !== imageId));
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const reportData = {
        ...data,
        driverId: user.id,
        odometerReading: data.odometerReading ? parseInt(data.odometerReading) : undefined,
        totalCost: data.totalCost ? parseFloat(data.totalCost) : undefined,
        nextServiceDate: data.nextServiceDate ? new Date(data.nextServiceDate) : undefined,
        attachmentUrl: uploadedImages.length > 0 ? uploadedImages.map(img => img.url).join(',') : undefined,
        images: uploadedImages // Include image data for admin review
      };

      if (id) {
        await monthlyReportAPI.update(id, reportData);
        toast.success('Monthly report updated successfully');
      } else {
        await monthlyReportAPI.create(reportData);
        toast.success('Monthly report created successfully');
        
        // Notify admin about new monthly report with images
        if (uploadedImages.length > 0) {
          toast.success(`Report submitted to admin with ${uploadedImages.length} image(s)`);
        }
      }
      
      navigate('/monthly-reports');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save monthly report');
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
          onClick={() => navigate('/monthly-reports')}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Monthly Reports
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          {id ? 'Edit Monthly Report' : 'New Monthly Report'}
        </h1>
        <p className="text-gray-600">
          Submit monthly vehicle service and maintenance report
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
                <label className="form-label">Odometer Reading</label>
                <input
                  {...register('odometerReading')}
                  type="number"
                  className="form-input"
                  placeholder="Current mileage"
                />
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
                <label className="form-label">Issues Identified</label>
                <textarea
                  {...register('issues')}
                  rows={4}
                  className="form-textarea"
                  placeholder="Describe any issues or problems found during the month..."
                />
              </div>

              <div>
                <label className="form-label">Actions Taken</label>
                <textarea
                  {...register('actionsTaken')}
                  rows={4}
                  className="form-textarea"
                  placeholder="Describe what actions were taken to address the issues..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Service Provider</label>
                  <input
                    {...register('serviceProvider')}
                    type="text"
                    className="form-input"
                    placeholder="Service center or mechanic name"
                  />
                </div>

                <div>
                  <label className="form-label">Total Cost ($)</label>
                  <input
                    {...register('totalCost')}
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input"
                    placeholder="0.00"
                  />
                </div>
              </div>

              <div>
                <label className="form-label">Next Service Date</label>
                <input
                  {...register('nextServiceDate')}
                  type="date"
                  className="form-input"
                />
              </div>

              <div>
                <label className="form-label">Completed By *</label>
                <input
                  {...register('completedBy', { required: 'Completed by is required' })}
                  type="text"
                  className="form-input"
                  placeholder="Driver name"
                />
                {errors.completedBy && (
                  <p className="mt-1 text-sm text-red-600">{errors.completedBy.message}</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Image Upload Section */}
        <div className="card">
          <div className="card-header">
            <h3 className="text-lg font-semibold text-gray-900">Service Images (Send to Admin)</h3>
            <p className="text-sm text-gray-600 mt-1">Upload images of service work, receipts, or any relevant documentation</p>
          </div>
          <div className="card-body">
            <div className="space-y-4">
              {/* Upload Area */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e.target.files)}
                  className="hidden"
                  id="image-upload"
                  disabled={isUploading}
                />
                <label
                  htmlFor="image-upload"
                  className={`cursor-pointer flex flex-col items-center ${isUploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Upload className="h-8 w-8 text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">
                    {isUploading ? 'Uploading...' : 'Click to upload images or drag and drop'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PNG, JPG, GIF up to 10MB each
                  </p>
                </label>
              </div>

              {/* Uploaded Images Preview */}
              {uploadedImages.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-3">
                    Uploaded Images ({uploadedImages.length})
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {uploadedImages.map((image) => (
                      <div key={image.id} className="relative group">
                        <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                          <img
                            src={image.url}
                            alt={image.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => removeImage(image.id)}
                          className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="h-3 w-3" />
                        </button>
                        <p className="text-xs text-gray-500 mt-1 truncate" title={image.name}>
                          {image.name}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Admin Notification */}
              {uploadedImages.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start">
                    <ImageIcon className="h-5 w-5 text-blue-600 mt-0.5 mr-3" />
                    <div>
                      <h4 className="text-sm font-medium text-blue-900">
                        Images will be sent to Admin
                      </h4>
                      <p className="text-sm text-blue-700 mt-1">
                        These images will be included in your monthly report and sent to the admin for review.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={() => navigate('/monthly-reports')}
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
            {id ? 'Update Report' : 'Submit Report'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MonthlyReportForm;
