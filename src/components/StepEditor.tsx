import React, { useState } from 'react';
import { Plus, X, Edit3, Move } from 'lucide-react';
import { TourStep } from '../types';

interface StepEditorProps {
  steps: TourStep[];
  onStepsChange: (steps: TourStep[]) => void;
}

const StepEditor: React.FC<StepEditorProps> = ({ steps, onStepsChange }) => {
  const [editingStep, setEditingStep] = useState<string | null>(null);

  const addStep = () => {
    const newStep: TourStep = {
      id: Date.now().toString(),
      title: 'New Step',
      description: 'Enter step description...',
      position: { x: 50, y: 50 }
    };
    onStepsChange([...steps, newStep]);
    setEditingStep(newStep.id);
  };

  const updateStep = (id: string, updates: Partial<TourStep>) => {
    const updatedSteps = steps.map(step =>
      step.id === id ? { ...step, ...updates } : step
    );
    onStepsChange(updatedSteps);
  };

  const deleteStep = (id: string) => {
    onStepsChange(steps.filter(step => step.id !== id));
  };

  const moveStep = (id: string, direction: 'up' | 'down') => {
    const index = steps.findIndex(step => step.id === id);
    if (
      (direction === 'up' && index > 0) ||
      (direction === 'down' && index < steps.length - 1)
    ) {
      const newSteps = [...steps];
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      [newSteps[index], newSteps[targetIndex]] = [newSteps[targetIndex], newSteps[index]];
      onStepsChange(newSteps);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-blue-900">Tour Steps</h3>
        <button
          onClick={addStep}
          className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Step</span>
        </button>
      </div>

      <div className="space-y-3">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="bg-blue-50 rounded-lg border border-blue-200 overflow-hidden"
          >
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="bg-blue-600 text-white text-sm font-medium px-2 py-1 rounded">
                    Step {index + 1}
                  </span>
                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => moveStep(step.id, 'up')}
                      disabled={index === 0}
                      className="text-blue-600 hover:text-blue-800 disabled:text-blue-300"
                    >
                      <Move className="w-4 h-4 rotate-180" />
                    </button>
                    <button
                      onClick={() => moveStep(step.id, 'down')}
                      disabled={index === steps.length - 1}
                      className="text-blue-600 hover:text-blue-800 disabled:text-blue-300"
                    >
                      <Move className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setEditingStep(editingStep === step.id ? null : step.id)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteStep(step.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {editingStep === step.id ? (
                <div className="space-y-3">
                  <input
                    type="text"
                    value={step.title}
                    onChange={(e) => updateStep(step.id, { title: e.target.value })}
                    className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Step title"
                  />
                  <textarea
                    value={step.description}
                    onChange={(e) => updateStep(step.id, { description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Step description"
                  />
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <label className="text-sm font-medium text-blue-700">X Position:</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={step.position.x}
                        onChange={(e) => updateStep(step.id, {
                          position: { ...step.position, x: parseInt(e.target.value) }
                        })}
                        className="w-20"
                      />
                      <span className="text-sm text-blue-600">{step.position.x}%</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <label className="text-sm font-medium text-blue-700">Y Position:</label>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={step.position.y}
                        onChange={(e) => updateStep(step.id, {
                          position: { ...step.position, y: parseInt(e.target.value) }
                        })}
                        className="w-20"
                      />
                      <span className="text-sm text-blue-600">{step.position.y}%</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <h4 className="font-medium text-blue-900 mb-1">{step.title}</h4>
                  <p className="text-blue-700 text-sm mb-2">{step.description}</p>
                  <p className="text-xs text-blue-500">
                    Position: {step.position.x}%, {step.position.y}%
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {steps.length === 0 && (
        <div className="text-center py-8 text-blue-500">
          <p>No steps added yet. Click "Add Step" to get started!</p>
        </div>
      )}
    </div>
  );
};

export default StepEditor;