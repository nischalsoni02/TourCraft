import React from 'react';
import { Edit3, Eye, Trash2, Calendar, Layers } from 'lucide-react';
import { Tour } from '../types';

interface TourCardProps {
  tour: Tour;
  onEdit: (tour: Tour) => void;
  onPreview: (tour: Tour) => void;
  onDelete: (id: string) => void;
}

const TourCard: React.FC<TourCardProps> = ({ tour, onEdit, onPreview, onDelete }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden hover:shadow-md transition-all duration-200">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-blue-900 mb-2">{tour.title}</h3>
            <p className="text-blue-600 text-sm mb-3 line-clamp-2">
              {tour.description || 'No description provided'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-blue-600">
            <div className="flex items-center space-x-1">
              <Layers className="w-4 h-4" />
              <span>{tour.steps.length} steps</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(tour.createdAt)}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={() => onPreview(tour)}
            className="flex-1 flex items-center justify-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-100 transition-colors"
          >
            <Eye className="w-4 h-4" />
            <span>Preview</span>
          </button>
          <button
            onClick={() => onEdit(tour)}
            className="flex-1 flex items-center justify-center space-x-2 bg-green-50 text-green-700 px-4 py-2 rounded-lg hover:bg-green-100 transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit</span>
          </button>
          <button
            onClick={() => onDelete(tour.id)}
            className="flex items-center justify-center bg-red-50 text-red-700 px-3 py-2 rounded-lg hover:bg-red-100 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TourCard;