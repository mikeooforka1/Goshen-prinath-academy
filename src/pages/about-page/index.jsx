import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../components/AppImage';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AboutPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedMilestone, setSelectedMilestone] = useState(0);

  const coreValues = [
    {
      icon: 'BookOpen',
      title: 'Excellence in Education',
      description: 'We strive for the highest standards in academic achievement and intellectual development.'
    },
    {
      icon: 'Heart',
      title: 'Character Development',
      description: 'Building strong moral foundations and ethical leadership in every student.'
    },
    {
      icon: 'Users',
      title: 'Community Spirit',
      description: 'Fostering a supportive and inclusive environment where everyone thrives.'
    },
    {
      icon: 'Lightbulb',
      title: 'Innovation & Creativity',
      description: 'Encouraging creative thinking and innovative problem-solving approaches.'
    },
    {
      icon: 'Target',
      title: 'Personal Growth',
      description: 'Supporting individual potential and personal development journeys.'
    },
    {
      icon: 'Globe',
      title: 'Global Perspective',
      description: 'Preparing students for success in an interconnected global society.'
    }
  ];

  const facultyMembers = [
    {
      name: 'Dr. Margaret Wilson',
      position: 'Principal',
      qualification: 'Ph.D. in Educational Leadership',
      experience: '15 Years',
      photo: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Prof. James Anderson',
      position: 'Vice Principal',
      qualification: 'M.Ed. in Curriculum Development',
      experience: '12 Years',
      photo: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Ms. Sarah Johnson',
      position: 'Head of Sciences',
      qualification: 'M.Sc. in Chemistry',
      experience: '10 Years',
      photo: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Mr. David Chen',
      position: 'Head of Mathematics',
      qualification: 'M.A. in Mathematics',
      experience: '8 Years',
      photo: 'https://images.pexels.com/photos/3184341/pexels-photo-3184341.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const facilities = [
    {
      name: 'Smart Classrooms',
      description: 'Interactive whiteboards and digital learning tools',
      icon: 'Monitor'
    },
    {
      name: 'Science Laboratories',
      description: 'Well-equipped chemistry, physics, and biology labs',
      icon: 'Flask'
    },
    {
      name: 'Digital Library',
      description: 'Extensive collection of books and digital resources',
      icon: 'BookOpen'
    },
    {
      name: 'Sports Complex',
      description: 'Indoor and outdoor sports facilities',
      icon: 'Trophy'
    },
    {
      name: 'Computer Lab',
      description: 'Modern computers with high-speed internet',
      icon: 'Computer'
    },
    {
      name: 'Art & Music Studio',
      description: 'Creative spaces for artistic expression',
      icon: 'Palette'
    }
  ];

  const milestones = [
    {
      year: '2010',
      title: 'Foundation',
      description: 'GOSHEN PRINATH ACADEMY was established with a vision to provide quality education.',
      logo: true
    },
    {
      year: '2015',
      title: 'Expansion',
      description: 'Added new facilities including science labs and sports complex.',
      logo: false
    },
    {
      year: '2018',
      title: 'Digital Integration',
      description: 'Introduced smart classrooms and digital learning platforms.',
      logo: false
    },
    {
      year: '2020',
      title: 'Recognition',
      description: 'Received national recognition for academic excellence.',
      logo: true
    },
    {
      year: '2024',
      title: 'Innovation Hub',
      description: 'Launched new programs focusing on STEM and entrepreneurship.',
      logo: false
    }
  ];

  const handleNavigation = (path) => {
    window.location.href = path;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 bg-card/95 backdrop-blur-md border-b border-border z-50">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <Image 
                  src="/assets/images/school_logo-1754996036714.jpg"
                  alt="GOSHEN PRINATH ACADEMY Logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="font-heading font-bold text-lg text-foreground">GOSHEN PRINATH ACADEMY</h1>
                <p className="font-caption text-xs text-muted-foreground">Raising Life-Long Learners</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => handleNavigation('/landing-page')}
                className="font-body text-sm text-foreground hover:text-primary transition-colors"
              >
                Home
              </button>
              <button className="font-body text-sm text-primary font-semibold">
                About
              </button>
              <button className="font-body text-sm text-foreground hover:text-primary transition-colors">
                Admissions
              </button>
              <button className="font-body text-sm text-foreground hover:text-primary transition-colors">
                Programs
              </button>
              <button className="font-body text-sm text-foreground hover:text-primary transition-colors">
                Contact
              </button>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden md:flex items-center space-x-3">
              <Button 
                variant="outline" 
                onClick={() => handleNavigation('/login-authentication')}
                className="font-body text-sm"
              >
                Student Login
              </Button>
              <Button 
                onClick={() => handleNavigation('/student-registration-portal')}
                className="font-body text-sm"
              >
                Apply Now
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Icon name="Menu" size={20} />
            </Button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden border-t border-border bg-card py-4"
            >
              <nav className="flex flex-col space-y-3">
                <button 
                  onClick={() => handleNavigation('/landing-page')}
                  className="text-left font-body text-sm text-foreground hover:text-primary"
                >
                  Home
                </button>
                <button className="text-left font-body text-sm text-primary font-semibold">
                  About
                </button>
                <button className="text-left font-body text-sm text-foreground hover:text-primary">
                  Admissions
                </button>
                <button className="text-left font-body text-sm text-foreground hover:text-primary">
                  Programs
                </button>
                <button className="text-left font-body text-sm text-foreground hover:text-primary">
                  Contact
                </button>
              </nav>
            </motion.div>
          )}
        </div>
      </header>
      {/* Hero Section */}
      <section className="pt-16 bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 lg:px-6 py-20">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="w-32 h-32 mx-auto mb-8 rounded-full overflow-hidden shadow-xl">
              <Image 
                src="/assets/images/school_logo-1754996036714.jpg"
                alt="GOSHEN PRINATH ACADEMY Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground mb-6">
              About GOSHEN PRINATH ACADEMY
            </h1>
            <p className="text-xl lg:text-2xl font-body text-primary mb-8">
              Raising Life-Long Learners Since 2010
            </p>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Our institution stands as a beacon of educational excellence, committed to nurturing young minds and fostering a culture of continuous learning, character development, and academic achievement.
            </p>
          </motion.div>
        </div>
      </section>
      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-card border border-border rounded-xl p-8 relative overflow-hidden"
            >
              <div 
                className="absolute top-4 right-4 w-16 h-16 opacity-10 rounded-full overflow-hidden"
                style={{
                  backgroundImage: 'url(/assets/images/school_logo-1754996036714.jpg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              ></div>
              <Icon name="Target" size={40} className="text-primary mb-4" />
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Our Mission</h2>
              <p className="text-muted-foreground font-body">
                To provide exceptional educational opportunities that inspire students to achieve their full potential, develop critical thinking skills, and become responsible global citizens who contribute positively to society while maintaining the highest standards of academic excellence and character development.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-card border border-border rounded-xl p-8 relative overflow-hidden"
            >
              <div 
                className="absolute top-4 right-4 w-16 h-16 opacity-10 rounded-full overflow-hidden"
                style={{
                  backgroundImage: 'url(/assets/images/school_logo-1754996036714.jpg)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              ></div>
              <Icon name="Eye" size={40} className="text-primary mb-4" />
              <h2 className="text-2xl font-heading font-bold text-foreground mb-4">Our Vision</h2>
              <p className="text-muted-foreground font-body">
                To be recognized as a leading educational institution that transforms lives through innovative teaching, character building, and holistic development, creating confident, competent, and compassionate individuals who are truly life-long learners prepared for success in an ever-changing world.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      {/* Core Values */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              These fundamental principles guide everything we do at GOSHEN PRINATH ACADEMY, shaping our approach to education and student development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreValues?.map((value, index) => (
              <motion.div
                key={value?.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={value?.icon} size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {value?.title}
                </h3>
                <p className="text-muted-foreground font-body">
                  {value?.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Leadership Team */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              Our Leadership Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Meet the dedicated professionals who lead GOSHEN PRINATH ACADEMY with passion, expertise, and unwavering commitment to educational excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {facultyMembers?.map((member, index) => (
              <motion.div
                key={member?.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow relative overflow-hidden"
              >
                <div 
                  className="absolute top-2 right-2 w-8 h-8 opacity-5 rounded-full"
                  style={{
                    backgroundImage: 'url(/assets/images/school_logo-1754996036714.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                ></div>
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-4 border-primary/10">
                  <Image 
                    src={member?.photo}
                    alt={member?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                  {member?.name}
                </h3>
                <p className="text-primary font-body font-medium text-sm mb-2">
                  {member?.position}
                </p>
                <p className="text-muted-foreground font-body text-sm mb-1">
                  {member?.qualification}
                </p>
                <p className="text-muted-foreground font-body text-xs">
                  {member?.experience} Experience
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Facilities */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              World-Class Facilities
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our state-of-the-art facilities provide students with the resources they need to excel in their academic journey and personal development.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities?.map((facility, index) => (
              <motion.div
                key={facility?.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon name={facility?.icon} size={20} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
                      {facility?.name}
                    </h3>
                    <p className="text-muted-foreground font-body text-sm">
                      {facility?.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              From humble beginnings to becoming a leading educational institution, trace our path of growth and achievement over the years.
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            {milestones?.map((milestone, index) => (
              <motion.div
                key={milestone?.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`flex items-center mb-12 ${index % 2 === 0 ? '' : 'flex-row-reverse'}`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className="bg-card border border-border rounded-xl p-6">
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="text-2xl font-heading font-bold text-primary">
                        {milestone?.year}
                      </span>
                      {milestone?.logo && (
                        <div className="w-8 h-8 rounded-full overflow-hidden">
                          <Image 
                            src="/assets/images/school_logo-1754996036714.jpg"
                            alt="GOSHEN PRINATH ACADEMY Logo"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      {milestone?.title}
                    </h3>
                    <p className="text-muted-foreground font-body">
                      {milestone?.description}
                    </p>
                  </div>
                </div>
                <div className="w-4 h-4 bg-primary rounded-full flex-shrink-0 border-4 border-background shadow-lg"></div>
                <div className="flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-primary-foreground"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary-foreground/20">
              <Image 
                src="/assets/images/school_logo-1754996036714.jpg"
                alt="GOSHEN PRINATH ACADEMY Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4">
              Ready to Join Our Community?
            </h2>
            <p className="text-xl mb-8 text-primary-foreground/80">
              Take the first step towards an exceptional educational journey at GOSHEN PRINATH ACADEMY
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => handleNavigation('/student-registration-portal')}
                className="font-body"
              >
                <Icon name="UserPlus" size={20} className="mr-2" />
                Apply Now
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="font-body border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <Icon name="Calendar" size={20} className="mr-2" />
                Schedule Visit
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* School Info */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <Image 
                    src="/assets/images/school_logo-1754996036714.jpg"
                    alt="GOSHEN PRINATH ACADEMY Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-foreground">GOSHEN PRINATH ACADEMY</h3>
                  <p className="font-caption text-sm text-muted-foreground">Raising Life-Long Learners</p>
                </div>
              </div>
              <p className="text-muted-foreground font-body mb-4">
                Committed to providing exceptional education and fostering the growth of future leaders through innovative teaching methods and character development.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 font-body text-sm">
                <li><button onClick={() => handleNavigation('/landing-page')} className="text-muted-foreground hover:text-primary">Home</button></li>
                <li><button className="text-muted-foreground hover:text-primary">Admissions</button></li>
                <li><button className="text-muted-foreground hover:text-primary">Programs</button></li>
                <li><button className="text-muted-foreground hover:text-primary">Contact</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-4">Contact Info</h4>
              <ul className="space-y-2 font-body text-sm text-muted-foreground">
                <li className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} />
                  <span>123 Education Street, City</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Phone" size={16} />
                  <span>+1 234 567 8900</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} />
                  <span>info@goshenprinath.edu</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm font-body text-muted-foreground">
              © 2024 GOSHEN PRINATH ACADEMY. All rights reserved. | Raising Life-Long Learners
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AboutPage;