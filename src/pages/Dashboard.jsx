import React from 'react';
import SidebarLayout from '../layouts/SidebarLayout';

const Dashboard = () => {
  return (
    <SidebarLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h1 className="text-3xl font-bold mb-3">Welcome to Dashboard</h1>
        <div className="text-gray-700 text-lg">Select a module from the sidebar to get started.</div>
      </div>
    </SidebarLayout>
  );
};

export default Dashboard;
