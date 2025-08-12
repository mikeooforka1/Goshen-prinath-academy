import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const WelcomeBanner = ({ 
  studentName = 'John Doe',
  studentPhoto = 'https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg?auto=compress&cs=tinysrgb&w=400',
  currentGrade = 'Grade 11',
  academicYear = '2024/2025',
  overallGPA = 3.8,
  className = ''
}) => {
  const getGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const getGPAColor = (gpa) => {
    if (gpa >= 3.5) return 'text-success';
    if (gpa >= 2.5) return 'text-warning';
    return 'text-error';
  };

  return (
    <div className={`bg-gradient-to-r from-primary to-accent rounded-lg p-6 text-primary-foreground ${className}`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
        {/* Student Photo */}
        <div className="flex-shrink-0">
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-primary-foreground/20">
            <Image 
              src={studentPhoto}
              alt={`${studentName} profile photo`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Welcome Content */}
        <div className="flex-1">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-heading font-bold mb-1">
                {getGreeting()}, {studentName}!
              </h1>
              <p className="text-primary-foreground/80 font-body text-sm mb-2">
                Welcome back to your academic dashboard
              </p>
              <div className="flex flex-wrap items-center gap-4 text-sm font-body">
                <div className="flex items-center space-x-2">
                  <Icon name="GraduationCap" size={16} />
                  <span>{currentGrade}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Calendar" size={16} />
                  <span>{academicYear}</span>
                </div>
              </div>
            </div>

            {/* GPA Display */}
            <div className="mt-4 sm:mt-0 bg-primary-foreground/10 rounded-lg p-4 text-center">
              <p className="text-xs font-caption text-primary-foreground/70 mb-1">Overall GPA</p>
              <p className={`text-2xl font-mono font-bold ${getGPAColor(overallGPA)}`}>
                {overallGPA?.toFixed(1)}
              </p>
              <div className="flex items-center justify-center mt-1">
                <div className="flex space-x-1">
                  {[1, 2, 3, 4]?.map((star) => (
                    <Icon
                      key={star}
                      name="Star"
                      size={12}
                      className={star <= Math.floor(overallGPA) ? 'text-secondary' : 'text-primary-foreground/30'}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBanner;