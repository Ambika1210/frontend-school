import React, { useState, useEffect } from 'react';
import { getAllStudent, createStudent, updateStudent, deleteStudent } from '../service/coreService';

const StudentPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    roll: '',
    branch: '',
    year: ''
  });
  const [updateData, setUpdateData] = useState({
    id: '',
    name: '',
    roll: '',
    branch: '',
    year: ''
  });
  const [studentToDelete, setStudentToDelete] = useState(null);
  const [createLoading, setCreateLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [createError, setCreateError] = useState(null);
  const [updateError, setUpdateError] = useState(null);
  const [deleteError, setDeleteError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAllStudent();
      
      if (response.data && Array.isArray(response.data)) {
        setStudents(response.data);
      } else {
        throw new Error('Invalid data format received');
      }
    } catch (err) {
      console.error('Error fetching students:', err);
      setError(err.message || 'Failed to fetch students');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleRefresh = () => {
    fetchStudents();
    setSuccessMessage(null);
    setCreateError(null);
    setUpdateError(null);
    setDeleteError(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdateInputChange = (e) => {
    const { name, value } = e.target;
    setUpdateData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setCreateLoading(true);
    setCreateError(null);
    setSuccessMessage(null);

    try {
      const payload = {
        name: formData.name,
        roll: formData.roll,
        branch: formData.branch,
        year: parseInt(formData.year)
      };

      await createStudent(payload);
      
      setSuccessMessage('Student created successfully!');
      setFormData({
        name: '',
        roll: '',
        branch: '',
        year: ''
      });
      setShowModal(false);
      fetchStudents();
    } catch (err) {
      console.error('Error creating student:', err);
      setCreateError(err.message || 'Failed to create student');
    } finally {
      setCreateLoading(false);
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    setUpdateError(null);
    setSuccessMessage(null);

    try {
      const payload = {
        name: updateData.name,
        roll: updateData.roll,
        branch: updateData.branch,
        year: parseInt(updateData.year)
      };

      await updateStudent(updateData.id, payload);
      
      setSuccessMessage('Student updated successfully!');
      setShowUpdateModal(false);
      fetchStudents();
    } catch (err) {
      console.error('Error updating student:', err);
      setUpdateError(err.message || 'Failed to update student');
    } finally {
      setUpdateLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!studentToDelete) return;
    
    setDeleteLoading(true);
    setDeleteError(null);
    setSuccessMessage(null);

    try {
      await deleteStudent(studentToDelete._id);
      
      setSuccessMessage('Student deleted successfully!');
      setShowDeleteModal(false);
      setStudentToDelete(null);
      fetchStudents();
    } catch (err) {
      console.error('Error deleting student:', err);
      setDeleteError(err.message || 'Failed to delete student');
    } finally {
      setDeleteLoading(false);
    }
  };

  const openModal = () => {
    setShowModal(true);
    setCreateError(null);
    setSuccessMessage(null);
  };

  const openUpdateModal = (student) => {
    setUpdateData({
      id: student._id,
      name: student.name,
      roll: student.roll,
      branch: student.branch,
      year: student.year.toString()
    });
    setShowUpdateModal(true);
    setUpdateError(null);
    setSuccessMessage(null);
  };

  const openDeleteModal = (student) => {
    setStudentToDelete(student);
    setShowDeleteModal(true);
    setDeleteError(null);
    setSuccessMessage(null);
  };

  const closeModal = () => {
    setShowModal(false);
    setFormData({
      name: '',
      roll: '',
      branch: '',
      year: ''
    });
    setCreateError(null);
  };

  const closeUpdateModal = () => {
    setShowUpdateModal(false);
    setUpdateData({
      id: '',
      name: '',
      roll: '',
      branch: '',
      year: ''
    });
    setUpdateError(null);
  };

  const closeDeleteModal = () => {
    setShowDeleteModal(false);
    setStudentToDelete(null);
    setDeleteError(null);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="text-xl">Loading students...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <div className="text-red-500 text-xl mb-4">Error: {error}</div>
        <button
          onClick={handleRefresh}
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-2 md:px-4 py-4 md:py-8">
      {/* Success Message */}
      {successMessage && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 text-sm md:text-base">
          {successMessage}
        </div>
      )}

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2 mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Student Management</h1>
        <div className="flex flex-col sm:flex-row gap-2 md:gap-4">
          <button onClick={openModal} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-full sm:w-auto">Add New Student</button>
          <button onClick={handleRefresh} className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded w-full sm:w-auto">Refresh</button>
        </div>
      </div>

      {/* Student Table */}
      <div className="bg-white shadow-md rounded-lg overflow-x-auto">
        <table className="min-w-full table-auto text-xs md:text-sm">
            <thead className="bg-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Roll Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Branch
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Year
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Created At
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                    No students found
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {student.name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-700">{student.roll}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-700">{student.branch}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                        Year {student.year}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <button
                          onClick={() => openUpdateModal(student)}
                          className="text-indigo-600 hover:text-indigo-900 bg-indigo-100 hover:bg-indigo-200 px-3 py-1 rounded-md text-xs font-medium"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => openDeleteModal(student)}
                          className="text-red-600 hover:text-red-900 bg-red-100 hover:bg-red-200 px-3 py-1 rounded-md text-xs font-medium"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      <div className="mt-4 text-xs md:text-sm text-gray-600">
        Total Students: {students.length}
      </div>

      {/* Add Student Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center p-3 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[70vh] overflow-y-auto">
            <div className="flex justify-between items-center p-4 md:p-6 border-b">
              <h2 className="text-lg md:text-xl font-semibold text-gray-800">Add New Student</h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-4 md:p-6">
              {createError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                  {createError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input type="text" name="name" value={formData.name} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter student name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number *</label>
                  <input type="text" name="roll" value={formData.roll} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter roll number" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Branch *</label>
                  <input type="text" name="branch" value={formData.branch} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter branch" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
                  <input type="number" name="year" value={formData.year} onChange={handleInputChange} required min="1" max="5" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter year (1-5)" />
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:justify-end gap-2 mt-6">
                <button type="button" onClick={closeModal} className="w-full md:w-auto px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50" disabled={createLoading}>Cancel</button>
                <button type="submit" disabled={createLoading} className="w-full md:w-auto px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50">{createLoading ? 'Creating...' : 'Create Student'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Update Student Modal */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center p-3 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[70vh] overflow-y-auto">
            <div className="flex justify-between items-center p-4 md:p-6 border-b">
              <h2 className="text-lg md:text-xl font-semibold text-gray-800">Update Student</h2>
              <button onClick={closeUpdateModal} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleUpdateSubmit} className="p-4 md:p-6">
              {updateError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{updateError}</div>
              )}

              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
                  <input type="text" name="name" value={updateData.name} onChange={handleUpdateInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter student name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Roll Number *</label>
                  <input type="text" name="roll" value={updateData.roll} onChange={handleUpdateInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter roll number" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Branch *</label>
                  <input type="text" name="branch" value={updateData.branch} onChange={handleUpdateInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter branch" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
                  <input type="number" name="year" value={updateData.year} onChange={handleUpdateInputChange} required min="1" max="5" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter year (1-5)" />
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:justify-end gap-2 mt-6">
                <button type="button" onClick={closeUpdateModal} className="w-full md:w-auto px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50" disabled={updateLoading}>Cancel</button>
                <button type="submit" disabled={updateLoading} className="w-full md:w-auto px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50">{updateLoading ? 'Updating...' : 'Update Student'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && studentToDelete && (
        <div className="fixed inset-0 bg-white/40 backdrop-blur-sm flex items-center justify-center p-3 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="flex justify-between items-center p-4 md:p-6 border-b">
              <h2 className="text-lg md:text-xl font-semibold text-gray-800">Delete Student</h2>
              <button onClick={closeDeleteModal} className="text-gray-400 hover:text-gray-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-4 md:p-6">
              {deleteError && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">{deleteError}</div>
              )}

              <div className="text-gray-700 mb-4">
                <p>Are you sure you want to delete this student?</p>
                <div className="mt-3 p-3 bg-gray-50 rounded-md text-sm">
                  <p><strong>Name:</strong> {studentToDelete.name}</p>
                  <p><strong>Roll Number:</strong> {studentToDelete.roll}</p>
                  <p><strong>Branch:</strong> {studentToDelete.branch}</p>
                  <p><strong>Year:</strong> {studentToDelete.year}</p>
                </div>
                <p className="mt-3 text-red-600 font-medium text-sm">This action cannot be undone.</p>
              </div>

              <div className="flex flex-col md:flex-row md:justify-end gap-2">
                <button onClick={closeDeleteModal} className="w-full md:w-auto px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50" disabled={deleteLoading}>Cancel</button>
                <button onClick={handleDelete} disabled={deleteLoading} className="w-full md:w-auto px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 disabled:opacity-50">{deleteLoading ? 'Deleting...' : 'Delete Student'}</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentPage;