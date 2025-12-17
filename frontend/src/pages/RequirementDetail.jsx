import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { requirementsAPI } from '../api/requirements';
import { subRequirementsAPI } from '../api/subRequirements';
import { checklistAPI } from '../api/checklist';
import { analyticsAPI } from '../api/analytics';
import Checklist from '../components/Checklist';
import SubRequirements from '../components/SubRequirements';

const RequirementDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [requirement, setRequirement] = useState(null);
  const [subRequirements, setSubRequirements] = useState([]);
  const [checklistItems, setChecklistItems] = useState([]);
  const [suggestions, setSuggestions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddSubReq, setShowAddSubReq] = useState(false);
  const [showAddChecklist, setShowAddChecklist] = useState(false);
  const [newSubReq, setNewSubReq] = useState({ title: '', description: '', priority: 'MEDIUM', order: 0 });
  const [newChecklistItem, setNewChecklistItem] = useState({ title: '', description: '', order: 0 });

  useEffect(() => {
    loadRequirement();
  }, [id]);

  const loadRequirement = async () => {
    try {
      setLoading(true);
      const req = await requirementsAPI.getById(id);
      setRequirement(req);
      
      const subReqs = await subRequirementsAPI.getByRequirementId(id);
      setSubRequirements(subReqs);
      
      const checklist = await checklistAPI.getByRequirementId(id);
      setChecklistItems(checklist);
      
      // Load analytics suggestions
      try {
        const analytics = await analyticsAPI.getSuggestions(id);
        setSuggestions(analytics);
      } catch (err) {
        console.error('Failed to load suggestions:', err);
      }
    } catch (err) {
      setError('Failed to load requirement');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSubRequirement = async (e) => {
    e.preventDefault();
    try {
      await subRequirementsAPI.create(id, newSubReq);
      setNewSubReq({ title: '', description: '', priority: 'MEDIUM', order: 0 });
      setShowAddSubReq(false);
      loadRequirement();
    } catch (err) {
      alert('Failed to create sub-requirement');
    }
  };

  const handleAddChecklistItem = async (e) => {
    e.preventDefault();
    try {
      await checklistAPI.create(id, newChecklistItem);
      setNewChecklistItem({ title: '', description: '', order: 0 });
      setShowAddChecklist(false);
      loadRequirement();
    } catch (err) {
      alert('Failed to create checklist item');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this requirement?')) {
      return;
    }
    try {
      await requirementsAPI.delete(id);
      navigate('/dashboard');
    } catch (err) {
      alert('Failed to delete requirement');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    );
  }

  if (error || !requirement) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {error || 'Requirement not found'}
          </div>
          <Link to="/dashboard" className="mt-4 text-blue-600 hover:text-blue-800">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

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
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-4">
          <Link to="/dashboard" className="text-blue-600 hover:text-blue-800">
            ← Back to Dashboard
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{requirement.title}</h1>
              <div className="flex space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(requirement.priority)}`}>
                  {requirement.priority}
                </span>
                <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-800">
                  {requirement.status}
                </span>
                {requirement.quality_score !== null && (
                  <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-200 text-blue-800">
                    Quality: {requirement.quality_score}/100
                  </span>
                )}
              </div>
            </div>
            <button
              onClick={handleDelete}
              className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            >
              Delete
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 text-sm">
            <div>
              <span className="font-medium">Project:</span> {requirement.project_name}
            </div>
            <div>
              <span className="font-medium">Business Owner:</span> {requirement.business_owner}
            </div>
            {requirement.business_unit && (
              <div>
                <span className="font-medium">Business Unit:</span> {requirement.business_unit}
              </div>
            )}
            {requirement.desired_deadline && (
              <div>
                <span className="font-medium">Deadline:</span>{' '}
                {new Date(requirement.desired_deadline).toLocaleDateString()}
              </div>
            )}
          </div>

          <div className="mb-4">
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{requirement.description}</p>
          </div>

          {requirement.expected_outcome && (
            <div className="mb-4">
              <h3 className="font-semibold mb-2">Expected Outcome</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{requirement.expected_outcome}</p>
            </div>
          )}

          {requirement.success_criteria && (
            <div className="mb-4">
              <h3 className="font-semibold mb-2">Success Criteria</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{requirement.success_criteria}</p>
            </div>
          )}

          {requirement.constraints && (
            <div className="mb-4">
              <h3 className="font-semibold mb-2">Constraints</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{requirement.constraints}</p>
            </div>
          )}

          {requirement.dependencies && (
            <div className="mb-4">
              <h3 className="font-semibold mb-2">Dependencies</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{requirement.dependencies}</p>
            </div>
          )}
        </div>

        {suggestions && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-semibold mb-4">Analytics & Suggestions</h2>
            <div className="space-y-2">
              <div>
                <span className="font-medium">Quality Score:</span> {suggestions.quality_score}/100
              </div>
              {suggestions.warnings && suggestions.warnings.length > 0 && (
                <div>
                  <span className="font-medium text-yellow-800">Warnings:</span>
                  <ul className="list-disc list-inside ml-4 text-yellow-700">
                    {suggestions.warnings.map((warning, idx) => (
                      <li key={idx}>{warning}</li>
                    ))}
                  </ul>
                </div>
              )}
              {suggestions.suggestions && suggestions.suggestions.length > 0 && (
                <div>
                  <span className="font-medium text-blue-800">Suggestions:</span>
                  <ul className="list-disc list-inside ml-4 text-blue-700">
                    {suggestions.suggestions.map((suggestion, idx) => (
                      <li key={idx}>{suggestion}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Sub-Requirements</h2>
              <button
                onClick={() => setShowAddSubReq(!showAddSubReq)}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                {showAddSubReq ? 'Cancel' : 'Add'}
              </button>
            </div>
            {showAddSubReq && (
              <form onSubmit={handleAddSubRequirement} className="bg-gray-50 p-4 rounded-lg mb-4">
                <input
                  type="text"
                  placeholder="Title"
                  required
                  value={newSubReq.title}
                  onChange={(e) => setNewSubReq({ ...newSubReq, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                />
                <textarea
                  placeholder="Description"
                  value={newSubReq.description}
                  onChange={(e) => setNewSubReq({ ...newSubReq, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                  rows="2"
                />
                <select
                  value={newSubReq.priority}
                  onChange={(e) => setNewSubReq({ ...newSubReq, priority: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Sub-Requirement
                </button>
              </form>
            )}
            <SubRequirements
              requirementId={id}
              items={subRequirements}
              onUpdate={loadRequirement}
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold">Checklist</h2>
              <button
                onClick={() => setShowAddChecklist(!showAddChecklist)}
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                {showAddChecklist ? 'Cancel' : 'Add'}
              </button>
            </div>
            {showAddChecklist && (
              <form onSubmit={handleAddChecklistItem} className="bg-gray-50 p-4 rounded-lg mb-4">
                <input
                  type="text"
                  placeholder="Title"
                  required
                  value={newChecklistItem.title}
                  onChange={(e) => setNewChecklistItem({ ...newChecklistItem, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                />
                <textarea
                  placeholder="Description"
                  value={newChecklistItem.description}
                  onChange={(e) => setNewChecklistItem({ ...newChecklistItem, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                  rows="2"
                />
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Add Checklist Item
                </button>
              </form>
            )}
            <Checklist
              requirementId={id}
              items={checklistItems}
              onUpdate={loadRequirement}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequirementDetail;

