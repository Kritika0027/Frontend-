import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { requirementsAPI } from '../api/requirements';
import RequirementCard from '../components/RequirementCard';

const Dashboard = () => {
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadRequirements();
  }, []);

  const loadRequirements = async () => {
    try {
      setLoading(true);
      const data = await requirementsAPI.getAll();
      setRequirements(data);
    } catch (err) {
      setError('Failed to load requirements');
      console.error(err);
    } finally {
      setLoading(false);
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Requirements Dashboard</h1>
          <Link
            to="/requirements/new"
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Create New Requirement
          </Link>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {requirements.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-500 mb-4">No requirements found.</p>
            <Link
              to="/requirements/new"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Create your first requirement
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {requirements.map((requirement) => (
              <RequirementCard key={requirement.id} requirement={requirement} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

