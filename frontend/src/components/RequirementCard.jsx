import { Link } from 'react-router-dom';

const RequirementCard = ({ requirement }) => {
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'DRAFT':
        return 'bg-gray-200 text-gray-800';
      case 'IN_PROGRESS':
        return 'bg-blue-200 text-blue-800';
      case 'COMPLETED':
        return 'bg-green-200 text-green-800';
      case 'CANCELLED':
        return 'bg-red-200 text-red-800';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };

  return (
    <Link
      to={`/requirements/${requirement.id}`}
      className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 mb-4"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-semibold text-gray-900">{requirement.title}</h3>
        <div className="flex space-x-2">
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
              requirement.priority
            )}`}
          >
            {requirement.priority}
          </span>
          <span
            className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
              requirement.status
            )}`}
          >
            {requirement.status}
          </span>
        </div>
      </div>
      <p className="text-gray-600 mb-4 line-clamp-2">{requirement.description}</p>
      <div className="flex justify-between items-center text-sm text-gray-500">
        <div>
          <span className="font-medium">Project:</span> {requirement.project_name}
        </div>
        <div>
          <span className="font-medium">Owner:</span> {requirement.business_owner}
        </div>
        {requirement.quality_score !== null && (
          <div>
            <span className="font-medium">Quality Score:</span> {requirement.quality_score}/100
          </div>
        )}
      </div>
      {requirement.desired_deadline && (
        <div className="mt-2 text-sm text-gray-500">
          <span className="font-medium">Deadline:</span>{' '}
          {new Date(requirement.desired_deadline).toLocaleDateString()}
        </div>
      )}
    </Link>
  );
};

export default RequirementCard;

