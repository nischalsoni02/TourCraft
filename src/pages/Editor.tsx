import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Eye } from 'lucide-react';
import axios from 'axios';
import { Tour, TourStep } from '../types';
import StepEditor from '../components/StepEditor';
import TourPreview from '../components/TourPreview';

const Editor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [steps, setSteps] = useState<TourStep[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  useEffect(() => {
    if (isEditMode && id) {
      fetchTour(id);
    }
  }, [isEditMode, id]);

  const fetchTour = async (tourId: string) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://localhost:5000/api/tours/${tourId}`);
      const tour = response.data.tour;
      setTitle(tour.title);
      setDescription(tour.description);
      setSteps(tour.steps);
    } catch (error) {
      console.error('Failed to fetch tour:', error);
      navigate('/dashboard');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!title.trim()) {
      alert('Please provide a tour title');
      return;
    }

    setSaving(true);
    try {
      const tourData = {
        title: title.trim(),
        description: description.trim(),
        steps
      };

      if (isEditMode && id) {
        await axios.put(`http://localhost:5000/api/tours/${id}`, tourData);
      } else {
        await axios.post('http://localhost:5000/api/tours', tourData);
      }

      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to save tour:', error);
      alert('Failed to save tour. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handlePreview = () => {
    if (steps.length === 0) {
      alert('Add at least one step to preview the tour');
      return;
    }

    const previewTour: Tour = {
      id: 'preview',
      title,
      description,
      steps,
      userId: 'preview',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setPreviewMode(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Dashboard</span>
              </button>
              <div className="h-6 w-px bg-blue-200"></div>
              <h1 className="text-2xl font-bold text-blue-900">
                {isEditMode ? 'Edit Tour' : 'Create New Tour'}
              </h1>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePreview}
                className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Eye className="w-4 h-4" />
                <span>Preview</span>
              </button>
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? 'Saving...' : 'Save Tour'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Tour Information */}
          <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
            <h2 className="text-xl font-semibold text-blue-900 mb-6">Tour Information</h2>
            <div className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-blue-900 mb-2">
                  Tour Title *
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter tour title"
                />
              </div>
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-blue-900 mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Describe what this tour covers"
                />
              </div>
            </div>
          </div>

          {/* Tour Statistics */}
          <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
            <h2 className="text-xl font-semibold text-blue-900 mb-6">Tour Statistics</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">{steps.length}</div>
                <div className="text-blue-700">Total Steps</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">
                  {steps.filter(s => s.title && s.description).length}
                </div>
                <div className="text-blue-700">Complete Steps</div>
              </div>
            </div>
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-medium text-blue-900 mb-2">Tips for Great Tours:</h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Keep steps concise and actionable</li>
                <li>• Use clear, descriptive titles</li>
                <li>• Position elements strategically</li>
                <li>• Test your tour before publishing</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step Editor */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-blue-100 p-6">
          <StepEditor steps={steps} onStepsChange={setSteps} />
        </div>
      </div>

      {/* Preview Modal */}
      {previewMode && (
        <TourPreview
          tour={{
            id: 'preview',
            title,
            description,
            steps,
            userId: 'preview',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          }}
          onClose={() => setPreviewMode(false)}
        />
      )}
    </div>
  );
};

export default Editor;