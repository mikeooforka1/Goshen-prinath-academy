import React from 'react';

const WelcomeBanner = ({ teacherName, onLogout }) => (
  <div className="flex flex-wrap items-center gap-4 bg-gradient-to-r from-primary to-accent text-white p-6 rounded-2xl mb-6 shadow-lg">
    <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mr-4 border-4 border-primary text-primary text-3xl font-bold shadow">
      {teacherName ? teacherName.charAt(0).toUpperCase() : "T"}
    </div>
    <div className="min-w-0 flex-1">
      <h1 className="text-2xl md:text-3xl font-bold mb-1">Welcome, {teacherName}!</h1>
      <p className="text-base md:text-lg opacity-90">
        This is your teacher dashboard.<br />
        Manage your classes and connect with your students here.
      </p>
    </div>
    <button
      type="button"
      onClick={onLogout}
      className="rounded-lg border border-white/70 px-4 py-2 font-semibold text-white transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary"
    >
      Log out
    </button>
  </div>
);

export default WelcomeBanner;