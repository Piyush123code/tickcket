import React, { useState, useEffect } from 'react';
import { getNextValidStatuses, canMoveTask } from '../utils/taskValidation';
import { generateTaskId } from '../utils/localStorage';
import { X, Save, AlertTriangle } from 'lucide-react';

const TaskModal = ({ 
  isOpen, 
  task, 
  user, 
  onSave, 
  onClose, 
  isEdit = false 
}) => {
  const [formData, setFormData] = useState({
    id: '',
    title: '',
    description: '',
    owner: user.name,
    status: 'Defined',
    eta: '',
    createdAt: new Date().toISOString()
  });

  const [statusChangeWarning, setStatusChangeWarning] = useState('');

  useEffect(() => {
    if (isOpen) {
      if (task && isEdit) {
        setFormData(task);
      } else {
        setFormData({
          id: generateTaskId(),
          title: '',
          description: '',
          owner: user.name,
          status: 'Defined',
          eta: '',
          createdAt: new Date().toISOString()
        });
      }
      setStatusChangeWarning('');
    }
  }, [isOpen, task, isEdit, user.name]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.title?.trim() || !formData.description?.trim()) {
      return;
    }

    if (isEdit && task && formData.status !== task.status) {
      if (!canMoveTask(task.status, formData.status)) {
        setStatusChangeWarning(`Cannot move task from "${task.status}" to "${formData.status}"`);
        return;
      }
    }

    onSave(formData);
    onClose();
  };

  const handleStatusChange = (newStatus) => {
    setStatusChangeWarning('');
    
    if (isEdit && task && newStatus !== task.status) {
      if (!canMoveTask(task.status, newStatus)) {
        setStatusChangeWarning(`Cannot move task from "${task.status}" to "${newStatus}"`);
        return;
      }
    }
    
    setFormData({ ...formData, status: newStatus });
  };

  const getValidStatuses = () => {
    if (isEdit && task) {
      return ['Defined', 'In Progress', 'Done'].filter(status => 
        status === task.status || canMoveTask(task.status, status)
      );
    }
    return ['Defined'];
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md my-8 max-h-[calc(100vh-4rem)] overflow-y-auto">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
            {isEdit ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors duration-200"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Task ID</label>
            <input
              type="text"
              value={formData.id}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 font-mono text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Enter task title"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
              placeholder="Enter task description"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Owner</label>
            <input
              type="text"
              value={formData.owner}
              onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
              placeholder="Task owner"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            >
              {getValidStatuses().map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
            
            {isEdit && task && (
              <p className="text-xs text-gray-500 mt-1">
                Available transitions from "{task.status}": {getNextValidStatuses(task.status).join(', ') || 'None'}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">ETA</label>
            <input
              type="date"
              value={formData.eta ? formData.eta.split('T')[0] : ''}
              onChange={(e) => setFormData({ ...formData, eta: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
            />
          </div>

          {statusChangeWarning && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
              <AlertTriangle className="h-4 w-4 text-red-600" />
              <p className="text-sm text-red-600">{statusChangeWarning}</p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Save className="h-4 w-4" />
              {isEdit ? 'Update Task' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;