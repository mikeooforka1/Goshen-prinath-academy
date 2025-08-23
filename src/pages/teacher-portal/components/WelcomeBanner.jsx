import React from 'react';

const WelcomeBanner = ({ teacherName, teacherPhoto }) => (
  <div className="flex items-center bg-primary text-white p-6 rounded mb-6 shadow">
    <img
      src={teacherPhoto || '/default-teacher.png'}
      alt="Teacher"
      className="w-16 h-16 rounded-full mr-4 object-cover border-2 border-white"
    />
    <div>
      <h1 className="text-2xl font-bold">Welcome, {teacherName}!</h1>
      <p className="text-sm mt-1">This is your teacher dashboard. Manage your classes and subjects here.</p>
    </div>
  </div>
);

export default WelcomeBanner;