import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Tour } from '../types';
import previewImage from "./previewimage.png";

interface TourPreviewProps {
  tour: Tour;
  onClose: () => void;
}

const TourPreview: React.FC<TourPreviewProps> = ({ tour, onClose }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < tour.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const goToStep = (index: number) => {
    setCurrentStep(index);
  };

  if (!tour.steps.length) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
        <div className="bg-white rounded-xl p-8 max-w-md mx-4">
          <h3 className="text-lg font-semibold text-blue-900 mb-4">No Steps Available</h3>
          <p className="text-blue-700 mb-4">This tour doesn't have any steps to preview yet.</p>
          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  const step = tour.steps[currentStep];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
      <div className="relative w-full h-full">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Tour title */}
        <div className="absolute top-4 left-4 z-10 bg-white rounded-lg px-4 py-2 shadow-lg">
          <h2 className="text-lg font-semibold text-blue-900">{tour.title}</h2>
        </div>

        {/* Step indicator */}
        <div className="absolute top-20 left-4 z-10 bg-white rounded-lg px-4 py-2 shadow-lg">
          <div className="flex items-center space-x-2">
            {tour.steps.map((_, index) => (
              <button
                key={index}
                onClick={() => goToStep(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentStep
                    ? 'bg-blue-600'
                    : index < currentStep
                    ? 'bg-green-500'
                    : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-blue-700 mt-1">
            Step {currentStep + 1} of {tour.steps.length}
          </p>
        </div>

        
        {/* <div className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
          <div className="text-center text-blue-400">
            <p className="text-lg">Interactive Tour Preview Area</p>
            <p className="text-sm">In production, this would show your app interface</p>
          </div>
        </div> */}
        {/* Main content area */}
<div className="w-full h-full bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
  <img 
    src={previewImage} 
    alt="Tour Preview" 
    className="w-4/5 h-4/5 object-contain rounded-2xl shadow-lg"
  />
</div>




        

        {/* Step tooltip */}
        <div
          className="absolute z-20 bg-white rounded-lg shadow-xl border border-blue-200 max-w-sm"
          style={{
            left: `${step.position.x}%`,
            top: `${step.position.y}%`,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <div className="p-4">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">{step.title}</h3>
            <p className="text-blue-700 mb-4">{step.description}</p>
            <div className="flex items-center justify-between">
              <button
                onClick={prevStep}
                disabled={currentStep === 0}
                className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 disabled:text-blue-300"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <span className="text-sm text-blue-500">
                {currentStep + 1} / {tour.steps.length}
              </span>
              <button
                onClick={nextStep}
                disabled={currentStep === tour.steps.length - 1}
                className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 disabled:text-blue-300"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourPreview;