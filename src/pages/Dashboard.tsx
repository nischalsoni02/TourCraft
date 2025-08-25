import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, Filter } from 'lucide-react';
import axios from 'axios';
import { Tour } from '../types';
import TourCard from '../components/TourCard';
import TourPreview from '../components/TourPreview';

const Dashboard: React.FC = () => {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [previewTour, setPreviewTour] = useState<Tour | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTours();
  }, []);

  const fetchTours = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/tours');
      setTours(response.data.tours);
    } catch (error) {
      console.error('Failed to fetch tours:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (tour: Tour) => {
    navigate(`/editor/${tour.id}`);
  };

  const handlePreview = (tour: Tour) => {
    setPreviewTour(tour);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this tour?')) return;

    try {
      await axios.delete(`http://localhost:5000/api/tours/${id}`);
      setTours(tours.filter(tour => tour.id !== id));
    } catch (error) {
      console.error('Failed to delete tour:', error);
    }
  };

  const filteredTours = tours.filter(tour =>
    tour.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tour.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 mb-2">My Tours</h1>
            <p className="text-blue-700">Manage and create interactive product tours</p>
          </div>
          <button
            onClick={() => navigate('/editor')}
            className="mt-4 md:mt-0 flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
          >
            <Plus className="w-5 h-5" />
            <span>Create New Tour</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-blue-400" />
              <input
                type="text"
                placeholder="Search tours..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-6 py-3 border border-blue-200 rounded-lg hover:bg-blue-50 transition-colors">
              <Filter className="w-5 h-5 text-blue-600" />
              <span className="text-blue-700">Filter</span>
            </button>
          </div>
        </div>

        {/* Tours Grid */}
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTours.map((tour) => (
              <TourCard
                key={tour.id}
                tour={tour}
                onEdit={handleEdit}
                onPreview={handlePreview}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : tours.length === 0 ? (
          /* Empty State */
          <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-12 text-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Plus className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-2xl font-semibold text-blue-900 mb-4">No Tours Yet</h3>
            <p className="text-blue-700 mb-8 max-w-md mx-auto">
              Get started by creating your first interactive product tour. Guide users through your app with beautiful, engaging experiences.
            </p>
            <button
              onClick={() => navigate('/editor')}
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              <Plus className="w-5 h-5" />
              <span>Create Your First Tour</span>
            </button>
          </div>
        ) : (
          /* No Search Results */
          <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-12 text-center">
            <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-12 h-12 text-blue-600" />
            </div>
            <h3 className="text-2xl font-semibold text-blue-900 mb-4">No Tours Found</h3>
            <p className="text-blue-700 mb-8">
              No tours match your search criteria. Try adjusting your search terms.
            </p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>

      {/* Preview Modal */}
      {previewTour && (
        <TourPreview
          tour={previewTour}
          onClose={() => setPreviewTour(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;