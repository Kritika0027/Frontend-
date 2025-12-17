import { useState } from 'react';
import { subRequirementsAPI } from '../api/subRequirements';

const SubRequirements = ({ requirementId, items: initialItems, onUpdate }) => {
  const [items, setItems] = useState(initialItems || []);
  const [loading, setLoading] = useState(false);

  const deleteItem = async (subRequirementId) => {
    if (!window.confirm('Are you sure you want to delete this sub-requirement?')) {
      return;
    }
    setLoading(true);
    try {
      await subRequirementsAPI.delete(subRequirementId);
      setItems(items.filter((item) => item.id !== subRequirementId));
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Failed to delete sub-requirement:', error);
      alert('Failed to delete sub-requirement');
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'HIGH':
        return 'bg-red-100 text-red-800';
      case 'MEDIUM':
        return 'bg-yellow-100 text-yellow-800';
      case 'LOW':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-4">Sub-Requirements</h3>
      {items.length === 0 ? (
        <p className="text-gray-500">No sub-requirements yet.</p>
      ) : (
        <ul className="space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h4 className="font-semibold text-gray-900">{item.title}</h4>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                        item.priority
                      )}`}
                    >
                      {item.priority}
                    </span>
                  </div>
                  {item.description && (
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  )}
                  <div className="mt-2 text-xs text-gray-500">
                    Status: {item.status}
                  </div>
                </div>
                <button
                  onClick={() => deleteItem(item.id)}
                  disabled={loading}
                  className="ml-4 text-red-600 hover:text-red-800 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SubRequirements;

