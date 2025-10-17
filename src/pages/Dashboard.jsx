import React from 'react';

const Dashboard = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 px-2 md:px-0">
      <h1 className="font-bold mb-1 text-2xl md:text-3xl">Welcome to Dashboard</h1>
      <div className="text-gray-700 text-base md:text-lg text-center">Select a module from the sidebar to get started. Manage your students and teachers easily from here!</div>
    </div>
  );
};

export default Dashboard;
