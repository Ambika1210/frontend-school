import React from 'react';
import { useNavigate } from 'react-router-dom';

const SidebarLayout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.clear();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-800 text-white p-6">
        <div className="text-2xl font-bold mb-8">Dashboard</div>
        <nav>
          <ul>
            <li className="mb-4"><a href="/dashboard" className="hover:text-blue-300">Home</a></li>
            <li className="mb-4"><a href="/manage-student" className="hover:text-blue-300">Students</a></li>     
            <li className="mb-4"> <a href='/manage-teacher' className="hover:text-blue-300">Teachers</a> </li>




            <li className="mb-4"><a href="/profile" className="hover:text-blue-300">Profile</a></li>
            <li><a href="#" className="hover:text-red-400" onClick={handleLogout}>Logout</a></li>
          </ul>
        </nav>
      </aside>
      <main className="flex-1 bg-gray-50 p-10">{children}</main>
    </div>
  );
};

export default SidebarLayout;
