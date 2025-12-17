import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadsAPI } from '../api/uploads';

const Upload = () => {
  const navigate = useNavigate();
  const [uploadType, setUploadType] = useState('document');
  const [file, setFile] = useState(null);
  const [projectName, setProjectName] = useState('');
  const [businessOwner, setBusinessOwner] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file || !projectName || !businessOwner) {
      setError('Please fill in all fields and select a file');
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      let requirement;
      if (uploadType === 'document') {
        requirement = await uploadsAPI.uploadDocument(file, projectName, businessOwner);
      } else {
        requirement = await uploadsAPI.uploadImage(file, projectName, businessOwner);
      }
      setSuccess('File uploaded successfully! Redirecting...');
      setTimeout(() => {
        navigate(`/requirements/${requirement.id}`);
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to upload file');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Upload Document or Image</h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
            {success}
          </div>
        )}

        <div className="bg-white shadow-md rounded-lg p-6">
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Type
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="document"
                  checked={uploadType === 'document'}
                  onChange={(e) => setUploadType(e.target.value)}
                  className="mr-2"
                />
                Document (PDF, DOCX, TXT)
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="image"
                  checked={uploadType === 'image'}
                  onChange={(e) => setUploadType(e.target.value)}
                  className="mr-2"
                />
                Image (OCR)
              </label>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Name *
              </label>
              <input
                type="text"
                required
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Business Owner *
              </label>
              <input
                type="text"
                required
                value={businessOwner}
                onChange={(e) => setBusinessOwner(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                File *
              </label>
              <input
                type="file"
                required
                onChange={handleFileChange}
                accept={uploadType === 'document' ? '.pdf,.docx,.doc,.txt' : 'image/*'}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              />
              {file && (
                <p className="mt-2 text-sm text-gray-600">Selected: {file.name}</p>
              )}
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Uploading...' : 'Upload'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Upload;

