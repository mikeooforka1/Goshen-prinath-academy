import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Image from '../../components/AppImage';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const LandingPage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const achievements = [
    {
      icon: 'Award',
      title: 'Academic Excellence',
      description: 'Consistently ranked among top educational institutions in the region with outstanding academic performance.',
      stats: '95% Pass Rate'
    },
    {
      icon: 'Building',
      title: 'Modern Facilities',
      description: 'State-of-the-art classrooms, laboratories, library, and sports facilities to enhance learning experience.',
      stats: '20+ Facilities'
    },
    {
      icon: 'Users',
      title: 'Student Success',
      description: 'Dedicated to nurturing life-long learners with personalized attention and comprehensive development.',
      stats: '1000+ Alumni'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Parent',
      content: 'GOSHEN PRINATH ACADEMY has truly transformed my child\'s learning journey. The dedicated teachers and excellent facilities make it outstanding.',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Alumni',
      content: 'The foundation I received here prepared me for university and beyond. The emphasis on life-long learning is remarkable.',
      rating: 5
    },
    {
      name: 'Emily Davis',
      role: 'Current Student',
      content: 'I love the interactive learning environment and the support from teachers. This school truly cares about each student.',
      rating: 5
    }
  ];

  const upcomingEvents = [
    { date: '15 Jan', event: 'New Student Orientation', time: '9:00 AM' },
    { date: '22 Jan', event: 'Parent-Teacher Conference', time: '10:00 AM' },
    { date: '28 Jan', event: 'Science Exhibition', time: '2:00 PM' }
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
                onClick={() => handleNavigation('/about-page')}
                className="font-body text-sm text-foreground hover:text-primary transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => handleNavigation('/admissions')}
                className="font-body text-sm text-foreground hover:text-primary transition-colors"
              >
                Admissions
              </button>
              <button 
                onClick={() => handleNavigation('/contact')}
                className="font-body text-sm text-foreground hover:text-primary transition-colors"
              >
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
              {/* Removed Apply Now button */}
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
                  onClick={() => handleNavigation('/about-page')}
                  className="text-left font-body text-sm text-foreground hover:text-primary"
                >
                  About
                </button>
                <button 
                  onClick={() => handleNavigation('/admissions')}
                  className="text-left font-body text-sm text-foreground hover:text-primary"
                >
                  Admissions
                </button>
                <button 
                  onClick={() => handleNavigation('/contact')}
                  className="text-left font-body text-sm text-foreground hover:text-primary"
                >
                  Contact
                </button>
                <div className="flex flex-col space-y-2 pt-2 border-t border-border">
                  <Button 
                    variant="outline" 
                    onClick={() => handleNavigation('/login-authentication')}
                    className="font-body text-sm justify-start"
                  >
                    Student Login
                  </Button>
                </div>
              </nav>
            </motion.div>
          )}
        </div>
      </header>
      {/* Hero Section */}
      <section className="pt-16 min-h-screen flex items-center bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <div className="mb-8">
                <div className="w-32 h-32 mx-auto lg:mx-0 mb-6 rounded-full overflow-hidden shadow-xl">
                  <Image 
                    src="/assets/images/school_logo-1754996036714.jpg"
                    alt="GOSHEN PRINATH ACADEMY Logo"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h1 className="text-4xl lg:text-6xl font-heading font-bold text-foreground mb-4">
                  GOSHEN PRINATH ACADEMY
                </h1>
                <p className="text-xl lg:text-2xl font-body text-primary mb-6">
                  Raising Life-Long Learners
                </p>
                <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8">
                  Empowering students with excellence in education, fostering critical thinking, and building character for a successful future in an ever-evolving world.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => handleNavigation('/login-authentication')}
                  className="font-body"
                >
                  <Icon name="LogIn" size={20} className="mr-2" />
                  Student Portal
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="flex flex-wrap gap-6 justify-center lg:justify-start mt-12">
                <div className="text-center">
                  <p className="text-2xl font-heading font-bold text-primary">500+</p>
                  <p className="text-sm font-body text-muted-foreground">Students</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-heading font-bold text-primary">50+</p>
                  <p className="text-sm font-body text-muted-foreground">Teachers</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-heading font-bold text-primary">95%</p>
                  <p className="text-sm font-body text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </motion.div>

            {/* Right Content */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden lg:block"
            >
              <div className="relative">
                <div className="w-full h-96 bg-gradient-to-br from-primary to-accent rounded-2xl p-8 flex items-center justify-center">
                  <div className="text-center text-primary-foreground">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary-foreground/20">
                      <Image 
                        src="/assets/images/school_logo-1754996036714.jpg"
                        alt="GOSHEN PRINATH ACADEMY"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-2xl font-heading font-bold mb-4">Virtual Campus Tour</h3>
                    <p className="text-primary-foreground/80 mb-6">
                      Explore our state-of-the-art facilities and vibrant campus life
                    </p>
                    <Button 
                      variant="secondary"
                      onClick={() => handleNavigation('/about-page')}
                    >
                      <Icon name="Play" size={20} className="mr-2" />
                      Start Tour
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      {/* School Promo Image Section */}
      <section className="py-12 bg-muted/10">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center justify-center"
          >
            <div className="w-full max-w-3xl rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/assets/images/student-pic.jpg" // Save your uploaded image as goshen_promo.jpg in public/assets/images
                alt="GOSHEN PRINATH ACADEMY Promo"
                className="w-full h-auto object-cover"
                style={{ maxHeight: '400px' }}
              />
            </div>
          </motion.div>
        </div>
      </section>
      {/* Achievements Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              Why Choose GOSHEN PRINATH ACADEMY?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our commitment to academic excellence and character development sets us apart as a premier educational institution.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements?.map((achievement, index) => (
              <motion.div
                key={achievement?.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={achievement?.icon} size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                  {achievement?.title}
                </h3>
                <p className="text-muted-foreground mb-4 font-body">
                  {achievement?.description}
                </p>
                <div className="text-2xl font-heading font-bold text-primary">
                  {achievement?.stats}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              What Our Community Says
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear from parents, students, and alumni about their GOSHEN PRINATH ACADEMY experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials?.map((testimonial, index) => (
              <motion.div
                key={testimonial?.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="bg-card border border-border rounded-xl p-6"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial?.rating)]?.map((_, i) => (
                    <Icon key={i} name="Star" size={16} className="text-secondary fill-current" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 font-body italic">
                  "{testimonial?.content}"
                </p>
                <div>
                  <p className="font-heading font-semibold text-foreground">{testimonial?.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial?.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Upcoming Events */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-heading font-bold text-foreground mb-4">
              Upcoming Events
            </h2>
            <p className="text-lg text-muted-foreground">
              Stay updated with our latest events and activities.
            </p>
          </motion.div>

          <div className="max-w-2xl mx-auto space-y-4">
            {upcomingEvents?.map((event, index) => (
              <motion.div
                key={event?.event}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="bg-card border border-border rounded-lg p-4 flex items-center space-x-4"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex flex-col items-center justify-center">
                  <span className="text-xs font-caption text-primary">{event?.date}</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-heading font-semibold text-foreground">{event?.event}</h4>
                  <p className="text-sm text-muted-foreground">{event?.time}</p>
                </div>
                <Icon name="Calendar" size={20} className="text-muted-foreground" />
              </motion.div>
            ))}
          </div>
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
              <div className="flex space-x-4">
                <Button variant="ghost" size="icon">
                  <Icon name="Facebook" size={20} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Icon name="Twitter" size={20} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Icon name="Instagram" size={20} />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-4">Quick Links</h4>
              <ul className="space-y-2 font-body text-sm">
                <li><button onClick={() => handleNavigation('/about-page')} className="text-muted-foreground hover:text-primary">About Us</button></li>
                <li><button onClick={() => handleNavigation('/admissions')} className="text-muted-foreground hover:text-primary">Admissions</button></li>
                <li><button className="text-muted-foreground hover:text-primary">Faculty</button></li>
                <li><button onClick={() => handleNavigation('/contact')} className="text-muted-foreground hover:text-primary">Contact</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-semibold text-foreground mb-4">Contact Info</h4>
              <ul className="space-y-2 font-body text-sm text-muted-foreground">
                <li className="flex items-center space-x-2">
                  <Icon name="MapPin" size={16} />
                  <span>Grace Avenue, Off Comprehensive Road Okpu Umuobo, Aba, Abia State</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Phone" size={16} />
                  <span>+2349166930426</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Smartphone" size={16} />
                  <span>+2347045161452</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Briefcase" size={16} />
                  <span>+2348021198613</span>
                </li>
                <li className="flex items-center space-x-2">
                  <Icon name="Mail" size={16} />
                  <span>goshenprinathacademy@gmail.com</span>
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

export default LandingPage;