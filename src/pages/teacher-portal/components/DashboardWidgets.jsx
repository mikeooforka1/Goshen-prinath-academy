import React from 'react';

const DashboardWidgets = ({ teacherData }) => {
  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Profile Card */}
      <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl shadow-lg p-6 flex items-center space-x-6">
        <div className="flex-shrink-0">
          {teacherData.photo ? (
            <img src={teacherData.photo} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2 border-primary" />
          ) : (
            <span className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-2xl font-bold text-muted-foreground border-2 border-border">?</span>
          )}
        </div>
        <div className="flex-1">
          <h2 className="font-heading text-xl font-bold text-primary mb-1">{teacherData.name || teacherData.fullName}</h2>
          <div className="text-sm text-muted-foreground mb-2">{teacherData.email}</div>
          <div className="flex flex-wrap gap-2 mb-2">
            <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-mono">Phone: {teacherData.phoneNumber || teacherData.phonePrimary || 'N/A'}</span>
            <span className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-mono">Address: {teacherData.address || teacherData.address?.main || 'N/A'}</span>
          </div>
        </div>
      </div>

      {/* Classes & Subjects Card */}
      <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl shadow-lg p-6">
        <h2 className="font-heading text-xl font-bold text-secondary mb-4 flex items-center">
          <span className="mr-2">Classes & Subjects</span>
          <span className="inline-block px-2 py-1 rounded bg-secondary text-white text-xs font-mono">{teacherData.classes?.length || 0} Classes</span>
        </h2>
        <div className="mb-4">
          <div className="font-semibold text-sm mb-1 text-muted-foreground">Classes:</div>
          <div className="flex flex-wrap gap-2">
            {teacherData.classes && teacherData.classes.length > 0 ? (
              teacherData.classes.map((cls, idx) => (
                <span key={idx} className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-semibold border border-primary/20">{cls}</span>
              ))
            ) : (
              <span className="text-muted-foreground text-xs">None</span>
            )}
          </div>
        </div>
        <div>
          <div className="font-semibold text-sm mb-1 text-muted-foreground">Subjects:</div>
          <div className="flex flex-wrap gap-2">
            {teacherData.subjects && teacherData.subjects.length > 0 ? (
              teacherData.subjects.map((subj, idx) => (
                <span key={idx} className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-mono font-semibold border border-secondary/20">{subj}</span>
              ))
            ) : (
              <span className="text-muted-foreground text-xs">None</span>
            )}
          </div>
        </div>
      </div>
      {/* Add more widgets as needed */}
    </div>
  );
};

export default DashboardWidgets;