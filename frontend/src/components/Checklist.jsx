import { useState } from 'react';
import { checklistAPI } from '../api/checklist';

const Checklist = ({ requirementId, items: initialItems, onUpdate }) => {
  const [items, setItems] = useState(initialItems || []);
  const [loading, setLoading] = useState(false);

  const toggleItem = async (itemId, currentStatus) => {
    setLoading(true);
    try {
      const updated = await checklistAPI.update(itemId, {
        is_completed: !currentStatus,
      });
      setItems(items.map((item) => (item.id === itemId ? updated : item)));
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Failed to update checklist item:', error);
      alert('Failed to update checklist item');
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (itemId) => {
    if (!window.confirm('Are you sure you want to delete this checklist item?')) {
      return;
    }
    setLoading(true);
    try {
      await checklistAPI.delete(itemId);
      setItems(items.filter((item) => item.id !== itemId));
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error('Failed to delete checklist item:', error);
      alert('Failed to delete checklist item');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-semibold mb-4">Checklist</h3>
      {items.length === 0 ? (
        <p className="text-gray-500">No checklist items yet.</p>
      ) : (
        <ul className="space-y-2">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
            >
              <div className="flex items-center space-x-3 flex-1">
                <input
                  type="checkbox"
                  checked={item.is_completed}
                  onChange={() => toggleItem(item.id, item.is_completed)}
                  disabled={loading}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
                />
                <div className="flex-1">
                  <span
                    className={
                      item.is_completed
                        ? 'line-through text-gray-500'
                        : 'text-gray-900'
                    }
                  >
                    {item.title}
                  </span>
                  {item.description && (
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                  )}
                </div>
              </div>
              <button
                onClick={() => deleteItem(item.id)}
                disabled={loading}
                className="ml-4 text-red-600 hover:text-red-800 disabled:opacity-50"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Checklist;

