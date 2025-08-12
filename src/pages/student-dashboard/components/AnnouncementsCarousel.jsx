import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnnouncementsCarousel = ({ className = '' }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const announcements = [
    {
      id: 1,
      title: 'Mid-Term Examinations Schedule Released',
      content: `The mid-term examination schedule for all grades has been published. Students are advised to check their individual timetables and prepare accordingly. All exams will be conducted through our CBT platform.`,
      type: 'important',
      date: '2025-01-10',
      author: 'Academic Office',
      priority: 'high'
    },
    {
      id: 2,
      title: 'New Digital Library Resources Available',
      content: `We have added over 500 new e-books and research materials to our digital library. Students can now access these resources through the student portal for enhanced learning.`,
      type: 'info',
      date: '2025-01-08',
      author: 'Library Department',
      priority: 'medium'
    },
    {
      id: 3,
      title: 'Science Fair Registration Open',
      content: `Registration for the annual GOSHEN Science Fair is now open. Students interested in participating should submit their project proposals by January 25th, 2025.`,
      type: 'event',
      date: '2025-01-05',
      author: 'Science Department',
      priority: 'medium'
    },
    {
      id: 4,
      title: 'Parent-Teacher Conference Scheduled',
      content: `Parent-teacher conferences will be held on January 30th, 2025. Parents can book their slots through the parent portal or contact the school office directly.`,
      type: 'meeting',
      date: '2025-01-03',
      author: 'Administration',
      priority: 'high'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === announcements?.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, announcements?.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? announcements?.length - 1 : currentIndex - 1);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === announcements?.length - 1 ? 0 : currentIndex + 1);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const getTypeIcon = (type) => {
    const iconMap = {
      'important': 'AlertCircle',
      'info': 'Info',
      'event': 'Calendar',
      'meeting': 'Users'
    };
    return iconMap?.[type] || 'Bell';
  };

  const getTypeColor = (type) => {
    const colorMap = {
      'important': 'text-error bg-error/10',
      'info': 'text-primary bg-primary/10',
      'event': 'text-secondary bg-secondary/10',
      'meeting': 'text-accent bg-accent/10'
    };
    return colorMap?.[type] || 'text-muted-foreground bg-muted';
  };

  const getPriorityIndicator = (priority) => {
    if (priority === 'high') {
      return <div className="w-2 h-2 bg-error rounded-full animate-pulse" />;
    }
    return null;
  };

  const currentAnnouncement = announcements?.[currentIndex];

  return (
    <div className={`bg-card border border-border rounded-lg p-6 ${className}`}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
            <Icon name="Megaphone" size={20} color="white" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-semibold text-foreground">Announcements</h2>
            <p className="text-sm font-body text-muted-foreground">Latest school updates</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon" onClick={goToPrevious}>
            <Icon name="ChevronLeft" size={16} />
          </Button>
          <Button variant="ghost" size="icon" onClick={goToNext}>
            <Icon name="ChevronRight" size={16} />
          </Button>
        </div>
      </div>
      {/* Current Announcement */}
      <div className="relative min-h-[200px]">
        <div className="border border-border rounded-lg p-4 bg-muted/20">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className={`p-2 rounded-full ${getTypeColor(currentAnnouncement?.type)}`}>
                <Icon name={getTypeIcon(currentAnnouncement?.type)} size={16} />
              </div>
              <div>
                <h3 className="font-body font-semibold text-foreground flex items-center space-x-2">
                  <span>{currentAnnouncement?.title}</span>
                  {getPriorityIndicator(currentAnnouncement?.priority)}
                </h3>
                <div className="flex items-center space-x-3 text-xs font-caption text-muted-foreground mt-1">
                  <span>{currentAnnouncement?.date}</span>
                  <span>•</span>
                  <span>{currentAnnouncement?.author}</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm font-body text-foreground leading-relaxed mb-4">
            {currentAnnouncement?.content}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 rounded text-xs font-caption capitalize ${getTypeColor(currentAnnouncement?.type)}`}>
                {currentAnnouncement?.type}
              </span>
              {currentAnnouncement?.priority === 'high' && (
                <span className="px-2 py-1 bg-error/10 text-error rounded text-xs font-caption">
                  High Priority
                </span>
              )}
            </div>
            <Button variant="ghost" size="sm">
              <Icon name="ExternalLink" size={14} className="mr-1" />
              Read More
            </Button>
          </div>
        </div>
      </div>
      {/* Carousel Indicators */}
      <div className="flex items-center justify-center space-x-2 mt-4">
        {announcements?.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-2 h-2 rounded-full transition-all duration-200 ${
              index === currentIndex 
                ? 'bg-primary w-6' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
          />
        ))}
      </div>
      {/* Auto-play indicator */}
      <div className="flex items-center justify-center mt-2">
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="flex items-center space-x-1 text-xs font-caption text-muted-foreground hover:text-foreground transition-colors"
        >
          <Icon name={isAutoPlaying ? "Pause" : "Play"} size={12} />
          <span>{isAutoPlaying ? 'Auto-playing' : 'Paused'}</span>
        </button>
      </div>
    </div>
  );
};

export default AnnouncementsCarousel;