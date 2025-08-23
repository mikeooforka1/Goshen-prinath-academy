import React, { useEffect, useState } from 'react';
import WelcomeBanner from './components/WelcomeBanner';
import DashboardWidgets from './components/DashboardWidgets';
import { useNavigate } from 'react-router-dom';

const TeacherPortal = () => {
  const [teacherData, setTeacherData] = useState(null);
  const navigate = useNavigate();
  const [showStudentsModal, setShowStudentsModal] = useState(false);
  const [studentsList, setStudentsList] = useState([]);

  useEffect(() => {
    const storedData = localStorage.getItem('teacherData');
    if (storedData) {
      setTeacherData(JSON.parse(storedData));
    }
  }, []);

  useEffect(() => {
    if (teacherData?.classes?.length) {
      const params = teacherData.classes.map(cls => `class=${encodeURIComponent(cls)}`).join('&');
      fetch(`/api/studentRegistration/by-class?${params}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setStudentsList(data.data.map(student => ({
              id: student._id,
              name: `${student.personal.firstName} ${student.personal.lastName}`,
              class: student.academic.intendedClass,
              photo: student.personal.photo || '',
            })));
          }
        });
    }
  }, [teacherData]);

  if (!teacherData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <span className="text-lg font-semibold">Loading teacher details...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <WelcomeBanner
        teacherName={teacherData.name || teacherData.fullName || 'Teacher'}
        teacherPhoto={teacherData.photo || ''}
      />
      <DashboardWidgets teacherData={teacherData} />
      <div className="flex flex-col items-center mt-8 space-y-4">
        <button
          className="px-6 py-2 bg-primary text-white rounded shadow hover:bg-primary/80 transition"
          onClick={() => navigate('/exam-creation-management')}
        >
          Go to Exam Creation & Management
        </button>
        <button
          className="px-6 py-2 bg-secondary text-white rounded shadow hover:bg-secondary/80 transition"
          onClick={() => setShowStudentsModal(true)}
        >
          View My Students ({studentsList.length})
        </button>
      </div>

      {/* Students Modal */}
      {showStudentsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-2xl shadow-xl p-8 w-full max-w-3xl max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-heading text-2xl font-bold text-primary">My Students <span className="text-base text-muted-foreground">({studentsList.length})</span></h3>
              <button className="text-2xl font-bold text-destructive hover:text-destructive/80" onClick={() => setShowStudentsModal(false)}>&times;</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {studentsList.map(student => (
                <div key={student.id} className="flex items-center bg-background border border-border rounded-lg p-4 shadow-sm hover:shadow-md transition">
                  <div className="flex-shrink-0 mr-4">
                    {student.photo ? (
                      <img src={student.photo} alt={student.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary" />
                    ) : (
                      <span className="w-14 h-14 rounded-full bg-muted flex items-center justify-center text-xl font-bold text-muted-foreground border-2 border-border">?</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-heading font-semibold text-lg text-foreground mb-1">{student.name}</div>
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-semibold">Class: {student.class}</span>
                      {/* You can add subject badges here if available */}
                    </div>
                    <button
                      className="px-4 py-1 bg-primary text-white rounded-full font-body text-sm shadow hover:bg-primary/80 transition"
                      onClick={() => navigate(`/profile/${student.id}`)}
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {studentsList.length === 0 && (
              <div className="text-center text-muted-foreground py-8">No students found for your classes.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherPortal;