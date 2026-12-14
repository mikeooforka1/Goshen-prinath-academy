import React, { useState, useEffect } from 'react';
import RoleBasedHeader from '../../components/ui/RoleBasedHeader';
import ContextualBreadcrumbs from '../../components/ui/ContextualBreadcrumbs';
// import GradeTrendChart from './components/GradeTrendChart'; // REMOVED
import ResultsTable from './components/ResultsTable';
import ExamBreakdownModal from './components/ExamBreakdownModal';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import html2canvas from 'html2canvas';

// Report-sheet definitions shared with the teacher Result Portal.
const KINDERGARTEN_SUBJECTS = [
  'ENGLISH GRAMMAR',
  'ENGLISH COMPOSITION/CREATIVE WRITING',
  'ENGLISH COMPREHENSION',
  'ENGLISH PHONICS/DICTION',
  'ENGLISH LITERATURE/POETRY',
  'VERBAL/NON-VERBAL REASONING',
  'MATHEMATICS',
  'QUANTITATIVE REASONING',
  'SOCIAL STUDIES',
  'HISTORY/CURRENT AFFAIRS',
  'BASIC SCIENCE AND TECHNOLOGY',
  'RELIGIOUS AND NATIONAL VALUES',
  'VOCATIONAL APTITUDE',
  'LANGUAGE: IGBO',
  'LANGUAGE: FRENCH',
  'CULTURAL AND CREATIVE ARTS',
  'HANDWRITING',
  'PREVOCATIONAL STUDIES'
];

const KINDERGARTEN_DEVELOPMENT = [
  'Delight',
  'Fluency',
  'Respectful',
  'Resourcefulness/Organization of school and personal belongings',
  'Attentiveness during lessons',
  'Staff relation',
  'Pupil relation-plays and works well',
  'Self-control',
  'Willingness',
  'Accepts responsibility for action',
  'Speed in completion of work given',
  'Follows and Adheres to class/rules and Procedures',
  'Work cooperatively with others',
  'Does his/her best work',
  'Shows self-control',
  'Completes homework/project',
  'Treats others with respect'
];

const KINDERGARTEN_LEARNING = [
  'Visual-Spatial Learner',
  'Auditory (hearing) Learner',
  'Bodily Kinesthetic Learner',
  'Logical (Mathematical) Learner',
  'Inter-personal (dependent-on)',
  'Intra-personal (Individualistic) Learner',
  'Musical Learner',
  'Naturalistic Learner'
];

const PRE_FOUNDATION_GROUPS = [
  { title: 'NUMBER WORK', items: ['Can count', 'Can Write', 'Can Trace'] },
  { title: 'READING READINESS (Phonics & Literacy)', items: ['Can Identify Sounds', 'Identify Trace and Write Alphabet'] },
  { title: 'BASIC CONCEPT', items: ['Recognizes and Draw Geometric Shapes', 'Recognizes Colours', 'Arts and Creativity'] },
  { title: 'GENERAL KNOWLEDGE', items: ['Practical life activity', 'World around me (science)', 'Where we live (social studies)', 'God loves me (C.R.S)', 'Health talk', 'Etiquette (minding my manners)', 'Story and rhyme s/story and reading'] },
  { title: 'OVERALL ACADEMIC PERFORMANCE', items: ['Overall Academic Performance'] },
  { title: 'SOCIAL DEVELOPMENT', items: ['Focuses and participates in Group/circle time', 'Completes a given task', 'Uses his/her manners'] }
];

const FOUNDATION_GROUPS = [
  {
    title: 'NUMBER WORK',
    items: ['Can count', 'Can recognize numbers', 'Can write numbers', 'Can compute (add, subtract)']
  },
  {
    title: 'READING READINESS (Phonics & Literacy)',
    items: [
      'Name recognition',
      'Writing',
      'Can identify sound',
      'Recognize initial sounds',
      'Recognize final sounds',
      'Identify and write letters Aa - Zz',
      'Blending of sounds to make words',
      'Comprehensive: recalls stories, poems, rhymes, etc.',
      'Accuracy and sequencing'
    ]
  },
  {
    title: 'BASIC CONCEPT',
    items: ['Recognizes and draws geometric shapes', 'Recognizes colours', 'Arts and creativity']
  },
  {
    title: 'GENERAL KNOWLEDGE',
    items: [
      'Practical life activity',
      'World around me (science)',
      'Where we live (social studies)',
      'God loves me (C.R.S)',
      'Health talk',
      'Etiquette (minding my manners)',
      'Story and rhyme/story and reading',
      'Language (Handwriting)'
    ]
  },
  { title: 'OVERALL ACADEMIC PERFORMANCE', items: ['Overall Academic Performance'] }
];

const getStudentReportType = (className, storedType) => {
  if (['foundation', 'pre-foundation', 'kindergarten', 'grade'].includes(storedType)) return storedType;
  const normalized = String(className || '').toLowerCase().replace(/[_-]+/g, ' ').replace(/\\s+/g, ' ').trim();
  if (/pre\\s*foundation|prefoundation/.test(normalized)) return 'pre-foundation';
  if (/kindergarten|\\bkg\\b/.test(normalized)) return 'kindergarten';
  if (/\\bgrade\\s*\\d+/.test(normalized)) return 'grade';
  if (/\\bfoundation\\b/.test(normalized)) return 'foundation';
  return 'secondary';
};


const ResultsAnalyticsPortal = () => {
  const [userRole] = useState('student');
  const [selectedExam, setSelectedExam] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showNoResultsModal, setShowNoResultsModal] = useState(false);
  const [filters] = useState({
    subject: '',
    examType: '',
    performance: '',
    dateFrom: '',
    dateTo: '',
    dateRange: ''
  });

  // Get user name and student data from localStorage
  const [userName, setUserName] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [currentTerm, setCurrentTerm] = useState('');
  const [selectedTerm, setSelectedTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('');
  const [subjects, setSubjects] = useState([]);
  const [examTypes, setExamTypes] = useState([]);

  useEffect(() => {
    const storedData = localStorage.getItem('studentData');
    if (storedData) {
      const student = JSON.parse(storedData);
      setStudentData(student);
      setUserName(student.name || `${student.firstName || student.personal?.firstName || ''} ${student.lastName || student.personal?.lastName || ''}`.trim());
      setCurrentTerm(student.term || student.currentTerm || '');
      setSelectedTerm(student.term || student.currentTerm || '');
      setSelectedClass(student.className || '');
      // Check for valid _id before proceeding
      if (!student._id) {
        alert('Session expired or invalid. Please log in again.');
        window.location.replace('/login-authentication');
      }
    } else {
      setUserName('John Doe');
    }
  }, []);

  const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

  // Classes are loaded exclusively from the backend. The request is cancellable
  // so an unmounted page never receives stale state updates.
  const [classOptions, setClassOptions] = useState([]);
  const [isLoadingClasses, setIsLoadingClasses] = useState(true);
  const [classesError, setClassesError] = useState('');
  const [classesReloadKey, setClassesReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchClasses = async () => {
      setIsLoadingClasses(true);
      setClassesError('');

      try {
        if (!API_BASE_URL) {
          throw new Error('The API base URL is not configured.');
        }

        const response = await fetch(`${API_BASE_URL}/api/user/classes/all`, {
          method: 'GET',
          headers: { Accept: 'application/json' },
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error(`Unable to load classes (${response.status}).`);
        }

        const payload = await response.json();
        const records = Array.isArray(payload)
          ? payload
          : Array.isArray(payload?.classes)
            ? payload.classes
            : Array.isArray(payload?.data)
              ? payload.data
              : Array.isArray(payload?.data?.classes)
                ? payload.data.classes
                : [];

        if (!Array.isArray(records)) {
          throw new Error('The classes response has an unsupported format.');
        }

        // Deduplicate case-insensitively while preserving the backend's
        // original class value for the existing results API request.
        const uniqueClasses = new Map();

        records.forEach(record => {
          const rawClass = typeof record === 'string'
            ? record
            : record?.className || record?.id || record?.value || record?.name || '';

          const classValue = String(rawClass).trim();
          if (!classValue) return;

          const normalizedKey = classValue.toLocaleLowerCase();
          if (!uniqueClasses.has(normalizedKey)) {
            uniqueClasses.set(normalizedKey, classValue);
          }
        });

        const sortedClasses = Array.from(uniqueClasses.values()).sort((a, b) =>
          a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
        );

        if (!sortedClasses.length) {
          throw new Error('No classes were returned by the backend.');
        }

        setClassOptions(sortedClasses);

        // Match the saved student's class to the backend's canonical spelling.
        setSelectedClass(currentClass => {
          if (!currentClass) return currentClass;
          return sortedClasses.find(
            className => className.toLocaleLowerCase() === String(currentClass).trim().toLocaleLowerCase()
          ) || currentClass;
        });
      } catch (error) {
        if (error.name !== 'AbortError') {
          setClassOptions([]);
          setClassesError(error.message || 'Unable to load classes from the backend.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingClasses(false);
        }
      }
    };

    fetchClasses();
    return () => controller.abort();
  }, [API_BASE_URL, classesReloadKey]);

  // Fetch real subjects and exam types from backend
  
  // Fetch results pushed by teacher for this student and term
  const [examResults, setExamResults] = useState([]);
  const [isLoadingResults, setIsLoadingResults] = useState(false);
  const [resultsError, setResultsError] = useState('');

  const [hasSelected, setHasSelected] = useState(false);
  const [isCheckingResults, setIsCheckingResults] = useState(false);

  useEffect(() => {
    if (
      studentData?._id &&
      selectedTerm &&
      selectedClass &&
      hasSelected // <-- Only fetch after selection
    ) {
      setIsLoadingResults(true);
      setIsCheckingResults(true); // <-- Start checking    
      setResultsError('');
      // REMOVE THIS BLOCK:
      // const subjectsParam = subjects.join(',');
      // fetch(`/api/results/student/${studentData._id}/${selectedTerm}/${selectedClass}?subjects=${subjectsParam}`)
      // REPLACE WITH:
      fetch(`${API_BASE_URL}/api/results/student/${studentData._id}/${selectedTerm}/${selectedClass}`)
        .then(res => {
          if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);
          return res.json();
        })
        .then(data => {
          console.log('Raw fetched results:', data); // <--- Add this
          const formattedResults = data.map((result, idx) => ({
            ...result,
            id: idx + 1,
            date: result.date ? new Date(result.date).toISOString().slice(0, 10) : '',
            subject: result.subject,
            subjectIcon: 'BookOpen',
            examType: '',
            score: result.score,
            totalMarks: 100,
            percentage: result.score,
            duration: '',
            // Use both remark and remarks for compatibility
            remarks: result.remark || result.remarks || '',
            grade: result.grade || '',
            projectScore: result.projectScore,
            firstCatScore: result.firstCatScore,
            secondCatScore: result.secondCatScore,
            examScore: result.examScore,
            totalScore: result.totalScore,
            maxScore: result.maxScore,
            minScore: result.minScore,
            term: result.term,
            className: result.className
          }));
          console.log('Formatted results:', formattedResults); // <--- Add this

          const totalScore = formattedResults.reduce((sum, r) => sum + (r.score || 0), 0);
          const totalMarks = formattedResults.reduce((sum, r) => sum + (r.totalMarks || 0), 0);
          const overallPercentage = totalMarks > 0 ? Math.round((totalScore / totalMarks) * 100) : 0;

          formattedResults.push({
            subject: 'Overall',
            score: overallPercentage,
            remarks: `Position: ${data[0]?.position || 'N/A'}`
          });

          setExamResults(formattedResults);

          // --- ADD THIS LINE ---
          const subjectsList = [...new Set(formattedResults.filter(r => r.subject && r.subject !== 'Overall').map(r => r.subject))];
          setSubjects(subjectsList);

          setIsLoadingResults(false);
          setIsCheckingResults(false); // <-- Done checking
        })
        .catch(err => {
          setExamResults([]);
          setIsLoadingResults(false);
          setIsCheckingResults(false); // <-- Done checking
          setResultsError('Could not fetch results. Please check your network or try again later.');
          console.error('Error fetching results:', err);
        });
    }
  }, [studentData, selectedTerm, selectedClass, API_BASE_URL, hasSelected]);

  // Fetch achievements if you have a backend endpoint for them

  // Fetch detailed exam data if you have a backend endpoint for it
  const [detailedExamData, setDetailedExamData] = useState({});
  const handleExamDetails = (examId) => {
    setSelectedExam(detailedExamData?.[examId]);
    setIsModalOpen(true);
  };

  // Handler to open published exam modal (to be called from "My Exams" tab)
  const [publishedExamModalOpen, setPublishedExamModalOpen] = useState(false);
  const [publishedExamQuestions, setPublishedExamQuestions] = useState(null);
  const handleViewPublishedExam = async (examId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/exams/${examId}`);
      const exam = await res.json();
      setPublishedExamQuestions(exam);
      setPublishedExamModalOpen(true);
    } catch (err) {
      setPublishedExamQuestions(null);
      setPublishedExamModalOpen(false);
    }
  };

  const breadcrumbItems = [
    { label: 'Results & Analytics', path: '/results-analytics-portal' }
  ];

  // REMOVE gradeTrendData state and related useEffect
  // const [gradeTrendData, setGradeTrendData] = useState([]);
  // useEffect(() => { ... }, [examResults]);

  const [filteredResults, setFilteredResults] = useState([]);

  useEffect(() => {
    let filtered = [...examResults];

    // Subject filter
    if (filters.subject) {
      filtered = filtered.filter(r => r.subject === filters.subject);
    }

    // Exam type filter
    if (filters.examType) {
      filtered = filtered.filter(r => r.examType === filters.examType);
    }

    // Performance filter
    if (filters.performance) {
      filtered = filtered.filter(r => {
        const score = r.percentage || r.score;
        switch (filters.performance) {
          case 'excellent': return score >= 90;
          case 'very-good': return score >= 80 && score < 90;
          case 'good': return score >= 70 && score < 80;
          case 'satisfactory': return score >= 60 && score < 70;
          case 'needs-improvement': return score < 60;
          default: return true;
        }
      });
    }

    // Date range filter
    if (filters.dateFrom) {
      filtered = filtered.filter(r => r.date >= filters.dateFrom);
    }
    if (filters.dateTo) {
      filtered = filtered.filter(r => r.date <= filters.dateTo);
    }

    // Quick date range filter
    if (filters.dateRange) {
      const now = new Date();
      let from, to;
      if (filters.dateRange === 'thisMonth') {
        from = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().slice(0, 10);
        to = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().slice(0, 10);
      } else if (filters.dateRange === 'lastMonth') {
        from = new Date(now.getFullYear(), now.getMonth() - 1, 1).toISOString().slice(0, 10);
        to = new Date(now.getFullYear(), now.getMonth(), 0).toISOString().slice(0, 10);
      } else if (filters.dateRange === 'thisSemester') {
        // Example: Jan-Jun or Jul-Dec
        const semesterStart = now.getMonth() < 6 ? 0 : 6;
        from = new Date(now.getFullYear(), semesterStart, 1).toISOString().slice(0, 10);
        to = new Date(now.getFullYear(), semesterStart + 5, 30).toISOString().slice(0, 10);
      }
      filtered = filtered.filter(r => r.date >= from && r.date <= to);
    }

    setFilteredResults(filtered);

    // --- Add this block ---
    // Ensure "Overall" result is always present
    const overallResult = examResults.find(r => r.subject === 'Overall');
    if (overallResult && !filtered.some(r => r.subject === 'Overall')) {
      setFilteredResults([...filtered, overallResult]);
    }
  }, [examResults, filters]);

  // Find the lowest-performing subject
  let lowestSubject = '';
  let lowestAvg = null;
  if (subjects.length > 0 && examResults.length > 0) {
    subjects.forEach(subject => {
      const subjectResults = examResults.filter(r => r.subject === subject);
      const avgScore = subjectResults.length > 0
        ? subjectResults.reduce((sum, r) => sum + (r.score || 0), 0) / subjectResults.length
        : null;
      if (avgScore !== null && (lowestAvg === null || avgScore < lowestAvg)) {
        lowestAvg = avgScore;
        lowestSubject = subject;
      }
    });
  }

  // Find the best-performing subject and check if it's in the top 10%
  let bestSubject = '';
  let bestAvg = null;
  let isTopTenPercent = false;
  if (subjects.length > 0 && examResults.length > 0) {
    subjects.forEach(subject => {
      const subjectResults = examResults.filter(r => r.subject === subject);
      const avgScore = subjectResults.length > 0
        ? subjectResults.reduce((sum, r) => sum + (r.score || 0), 0) / subjectResults.length
        : null;
      if (avgScore !== null && (bestAvg === null || avgScore > bestAvg)) {
        bestAvg = avgScore;
        bestSubject = subject;
      }
    });
    // Check if bestAvg is in top 10% (>= 90)
    isTopTenPercent = bestAvg !== null && bestAvg >= 90;
  }

  // Calculate current average and points to goal
  const currentAvg = examResults.length > 0
    ? examResults.reduce((sum, r) => sum + (r.score || 0), 0) / examResults.length
    : 0;
  const goalAvg = 90;
  const pointsToGoal = Math.max(0, Math.round(goalAvg - currentAvg));

  useEffect(() => {
    // Only hide modal if there are real results (excluding "Overall" row)
    const realResults = examResults.filter(r => r.subject && r.subject !== 'Overall');
    const hasPublishedReportData = examResults.some(r =>
      r.subject === 'Overall' &&
      r.pushed === true &&
      r.reportType &&
      r.reportData &&
      Object.keys(r.reportData).length > 0
    );
    if (realResults.length > 0 || hasPublishedReportData) {
      setShowNoResultsModal(false);
    } else if (!isCheckingResults && hasSelected) {
      setShowNoResultsModal(true);
    }
  }, [examResults, isCheckingResults, hasSelected]);

  // --- ADD THIS LINE RIGHT BEFORE RETURN ---
  const overallResult = filteredResults.find(r => r.subject === 'Overall');
  const studentReportType = getStudentReportType(selectedClass, overallResult?.reportType);
  const isEarlyYearsStudentReport = studentReportType !== 'secondary';
  const studentReportData = overallResult?.reportData || {};


  const handlePrintResult = async () => {
    const printSection = document.getElementById('result-print-section');
    if (!printSection) return;

    // Ensure the results table and all its cells are fully visible
    const tableContainer = printSection.querySelector('.results-table-responsive');
    if (tableContainer) {
      tableContainer.style.overflow = 'visible';
      tableContainer.style.width = '100%';
      tableContainer.style.background = '#fff';
      tableContainer.style.opacity = '1';
    }
    const table = printSection.querySelector('table');
    if (table) {
      table.style.background = '#fff';
      table.style.opacity = '1';
      table.style.color = '#222';
    }
    // Make all table cells fully opaque and white background
    const ths = printSection.querySelectorAll('.results-table-responsive th');
    const tds = printSection.querySelectorAll('.results-table-responsive td');
    ths.forEach(th => {
      th.style.background = '#fff';
      th.style.opacity = '1';
      th.style.color = '#222';
    });
    tds.forEach(td => {
      td.style.background = '#fff';
      td.style.opacity = '1';
      td.style.color = '#222';
    });

    // Use html2canvas to capture the section as an image
    const canvas = await html2canvas(printSection, {
      backgroundColor: '#fff',
      scale: 2,
      useCORS: true,
      logging: false,
    });

    // Create a PNG download
    const link = document.createElement('a');
    link.download = `result-${userName.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // Reset results/loading when class/term changes before "Continue"
  useEffect(() => {
    if (!hasSelected) {
      setExamResults([]);
      setResultsError('');
      setIsLoadingResults(false);
    }
  }, [selectedClass, selectedTerm, hasSelected]);

  // Detect mobile device
  const [showMobilePrintWarning, setShowMobilePrintWarning] = useState(false);
  useEffect(() => {
    const isMobile = /android|iphone|ipad|ipod|opera mini|iemobile|mobile/i.test(navigator.userAgent);
    if (isMobile) setShowMobilePrintWarning(true);
  }, []);

  // Render selection screen if not selected
  if (!hasSelected) {
    return (
      <main className="pt-24 pb-20 lg:pb-8 transition-all duration-300" style={{ minHeight: '100vh' }}>
        <div
          className="flex items-center justify-center"
          style={{ minHeight: '80vh', width: '100%' }}
        >
          <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 flex flex-col items-center">
            <h1 className="font-heading text-3xl font-bold text-foreground mb-6 text-center">Select Class and Term</h1>
            <div className="flex flex-wrap gap-4 mb-4 justify-center w-full">
              <div>
                <label className="block text-sm font-medium mb-1">Term</label>
                <select
                  value={selectedTerm}
                  onChange={e => setSelectedTerm(e.target.value)}
                  className="border rounded px-3 py-2"
                >
                  <option value="">Select Term</option>
                  <option value="first">First Term</option>
                  <option value="second">Second Term</option>
                  <option value="third">Third Term</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Class</label>
                <select
                  value={selectedClass}
                  onChange={e => setSelectedClass(e.target.value)}
                  className="border rounded px-3 py-2"
                  disabled={isLoadingClasses || classOptions.length === 0}
                >
                  <option value="">
                    {isLoadingClasses ? 'Loading classes...' : 'Select Class'}
                  </option>
                  {classOptions.map(cls => (
                    <option key={cls.toLocaleLowerCase()} value={cls}>{cls}</option>
                  ))}
                </select>
                {classesError && (
                  <div className="mt-2 text-sm text-red-600" role="alert">
                    <span>{classesError}</span>
                    <button
                      type="button"
                      className="ml-2 underline font-medium"
                      onClick={() => setClassesReloadKey(key => key + 1)}
                    >
                      Retry
                    </button>
                  </div>
                )}
              </div>
            </div>
            <Button
              variant="default"
              onClick={() => {
                if (selectedTerm && selectedClass && classOptions.some(
                  cls => cls.toLocaleLowerCase() === String(selectedClass).trim().toLocaleLowerCase()
                )) {
                  setHasSelected(true);
                } else if (!classOptions.length) {
                  alert('Classes are not available yet. Please retry loading classes.');
                } else {
                  alert('Please select a valid class and term.');
                }
              }}
              className="w-full"
            >
              Continue
            </Button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <>
    <style>
{`
  #result-print-section .results-table,
  #result-print-section .results-table-responsive,
  #result-print-section table,
  #result-print-section th,
  #result-print-section td {
    background: #fff !important;
    opacity: 1 !important;
    color: #222 !important;
  }
`}
</style>
      <RoleBasedHeader
        userRole={userRole}
        userName={userName}
        notifications={3}
      />

      <main className="pt-24 pb-20 lg:pb-8 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8 py-8" style={{ width: '100%' }}>
          <ContextualBreadcrumbs items={breadcrumbItems} className="mb-6 print-hide" />
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8 print-hide">
            <div className="flex items-center space-x-3 mt-4 lg:mt-0">
              <Button variant="default" onClick={handlePrintResult}>
                <Icon name="Printer" size={16} className="mr-2" />
                Print Results
              </Button>
            </div>
          </div>
          {/* PRINTABLE AREA */}
          <div
            id="result-print-section"
            style={{
              pageBreakInside: 'avoid',
              breakInside: 'avoid',
              position: 'relative',
              background: 'none',
              backgroundImage: 'url("/assets/images/school_logo-1754996036714.jpg")',
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center center',
              backgroundSize: '60%',
              opacity: 1,
              minHeight: '100vh',
              maxWidth: '1100px',
              width: '100%',
              boxSizing: 'border-box',
              margin: '0 auto',
            }}
          >
            {/* Watermark overlay */}
            <div className="watermark-overlay" style={{
              position: 'absolute',
              inset: 0,
              zIndex: 0,
              pointerEvents: 'none',
              background: 'rgba(255,255,255,0.72)', // <-- Increased opacity from 0.7 to 0.72
            }} />

            {/* HEADER */}
            <header
              className="print-area-header"
              style={{
                position: 'relative',
                zIndex: 1,
                marginBottom: '24px',
                padding: '16px 0',
                borderBottom: '2px solid #e5e7eb',
                background: '#fff',
                flexWrap: 'wrap',
              }}
            >
              <div className="flex flex-col items-center w-full">
                <img
                  src="/assets/images/school_logo-1754996036714.jpg"
                  alt="School Logo"
                  style={{
                    width: 100,
                    borderRadius: '50%',
                    marginBottom: 12,
                    border: '4px solid #2563eb', // Professional blue outline
                    boxShadow: '0 0 0 2px #e0e7ef' // subtle outer shadow for extra polish
                  }}
                />
                <h1
                  className="font-extrabold text-3xl md:text-4xl text-gray-900 tracking-wide mb-1 text-center"
                  style={{ letterSpacing: '2px' }}
                >
                  GOSHEN PRINATH ACADEMY
                </h1>
                <div className="font-semibold text-lg text-gray-700 mb-1 text-center">
                  RAISING LIFE LONG LEARNERS
                </div>
                <div className="text-sm text-gray-600 mb-1 text-center">
                  22/23 Ugorji Street Off Comprehensive Road Okpu-Umuobo
                </div>
                <div className="text-sm text-gray-600 mb-1 text-center">
                  Website: <a href="https://goshenacademy.site" className="text-blue-600 underline">www.goshenacademy.site</a> &nbsp;|&nbsp;
                  Email: <a href="mailto:goshenprinathacademy@gmail.com" className="text-blue-600 underline">goshenprinathacademy@gmail.com</a>
                </div>
              </div>
              <div className="flex flex-wrap justify-between items-center mt-4 text-sm text-gray-700 gap-2 px-2 w-full">
                <div>
                  Name: <span className="font-extrabold text-2xl text-primary" style={{ fontWeight: 900, letterSpacing: '1px' }}>
                    {userName || 'N/A'}
                  </span>
                </div>
                {/* Removed Gender */}
                <div>Class: <span className="font-bold">{selectedClass || 'N/A'}</span></div>
                <div>Term: <span className="font-bold">{selectedTerm || 'N/A'}</span></div>
              </div>
              <div className="flex flex-wrap justify-between items-center mt-2 text-sm text-gray-700 gap-2 px-2 w-full">
                <div>Academic Session: <span className="font-bold">{overallResult?.academicYear || '____'}</span></div>
                <div>No. of Times School Opened: <span className="font-bold">{overallResult?.schoolOpened || '____'}</span></div>
                <div>No. of Time Present: <span className="font-bold">{overallResult?.present || '____'}</span></div>
                <div>No. of Time Absent: <span className="font-bold">{overallResult?.absent || '____'}</span></div>
                {!isEarlyYearsStudentReport && (
                  <>
                    <div>Total Score: <span className="font-bold">{overallResult?.totalScore || '____'}</span></div>
                    <div>Project Defence: <span className="font-bold">{overallResult?.projectDefence || '____'}</span></div>
                    <div>Over-all Score: <span className="font-bold">{overallResult?.overallScore || '____'}</span></div>
                    <div>Average: <span className="font-bold">{overallResult?.average || '____'}</span></div>
                  </>
                )}
              </div>
              <div className="mt-2 text-sm text-gray-700 px-2 w-full">
                Next Term Begins: <span className="font-bold">{overallResult?.nextTerm || '____'}</span>
              </div>
              <hr style={{ margin: '16px auto', borderTop: '1px solid #ccc' }} />
            </header>

            {isEarlyYearsStudentReport ? (
              <section className="relative z-10 mb-8 space-y-5 rounded-xl border border-gray-200 bg-white p-3 shadow-sm sm:p-5">
                <div className="border-b border-gray-200 pb-3 text-center">
                  <h2 className="text-lg font-extrabold uppercase tracking-wide text-gray-900 sm:text-xl">
                    {studentReportType === 'foundation' ? 'Foundation Termly Academic Report' :
                     studentReportType === 'pre-foundation' ? 'Pre-Foundation Termly Academic Report' :
                     studentReportType === 'kindergarten' ? 'Kindergarten Academic Report' : 'Grade Class Academic Report'}
                  </h2>
                  <p className="mt-1 text-xs text-gray-600 sm:text-sm">Academic and Development Grading</p>
                </div>

                {(studentReportType === 'foundation' || studentReportType === 'pre-foundation') ? (
                  <div className="overflow-x-auto rounded-lg border border-gray-200">
                    <table className="w-full min-w-[520px] border-collapse text-xs sm:text-sm">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="w-2/3 border-b border-gray-300 px-3 py-3 text-left">Academic Performance (Using Answer Key)</th>
                          <th className="border-b border-gray-300 px-3 py-3 text-left">Total Score Using Answer Key</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(studentReportType === 'foundation' ? FOUNDATION_GROUPS : PRE_FOUNDATION_GROUPS).map(group => (
                          <React.Fragment key={group.title}>
                            <tr className="bg-gray-100">
                              <td colSpan="2" className="border-y border-gray-300 px-3 py-2 font-bold uppercase">{group.title}</td>
                            </tr>
                            {group.items.map(item => {
                              const rating = studentReportType === 'foundation'
                                ? studentReportData.foundationPerformance?.[item]
                                : studentReportData.performance?.[item];
                              return (
                                <tr key={item} className="border-b border-gray-200">
                                  <td className="px-3 py-2">{item}</td>
                                  <td className="px-3 py-2 font-semibold">{rating || '—'}</td>
                                </tr>
                              );
                            })}
                          </React.Fragment>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <>
                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                      <table className="w-full min-w-[680px] border-collapse text-xs sm:text-sm">
                        <thead className="bg-gray-100">
                          <tr>
                            <th className="border-b border-gray-300 px-3 py-2 text-left">Subject</th>
                            <th className="border-b border-gray-300 px-2 py-2 text-center">1st CA<br/>(20%)</th>
                            <th className="border-b border-gray-300 px-2 py-2 text-center">2nd CA<br/>(20%)</th>
                            <th className="border-b border-gray-300 px-2 py-2 text-center">Exam<br/>(60%)</th>
                            <th className="border-b border-gray-300 px-2 py-2 text-center">Total</th>
                            <th className="border-b border-gray-300 px-2 py-2 text-center">Grade</th>
                          </tr>
                        </thead>
                        <tbody>
                          {KINDERGARTEN_SUBJECTS.map(subject => {
                            const row = studentReportData.academic?.[subject] || {};
                            const total = Number(row.ca1 || 0) + Number(row.ca2 || 0) + Number(row.exam || 0);
                            const hasScores = ['ca1','ca2','exam','grade'].some(field => row[field] !== undefined && row[field] !== '');
                            return (
                              <tr key={subject} className="border-b border-gray-200">
                                <td className="px-3 py-2 font-medium">{subject}</td>
                                <td className="px-2 py-2 text-center">{row.ca1 ?? '—'}</td>
                                <td className="px-2 py-2 text-center">{row.ca2 ?? '—'}</td>
                                <td className="px-2 py-2 text-center">{row.exam ?? '—'}</td>
                                <td className="px-2 py-2 text-center font-bold">{hasScores ? total : '—'}</td>
                                <td className="px-2 py-2 text-center font-semibold">{row.grade || '—'}</td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-xs text-gray-600">Grading key: E+ 90–100 Exceptional · E 80–89 Excellent · V.G 70–79 Very Good · S 60–69 Satisfactory · P 50–59 Poor · F below 50 Failing.</p>

                    <section className="rounded-lg border border-gray-200 p-3 sm:p-4">
                      <h3 className="mb-3 text-center font-bold uppercase tracking-wide">Remarks</h3>
                      <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 lg:grid-cols-4 sm:text-sm">
                        {[
                          { key: 'classAverage', label: 'Class Average' },
                          { key: 'pupilAverage', label: "Pupil’s Average" },
                          { key: 'pupilCumulativeAverage', label: "Pupil’s Cumulative Average" },
                          { key: 'scoreKey', label: 'Score Key' }
                        ].map(field => (
                          <div key={field.key} className="min-w-0 border-b border-gray-200 pb-2">
                            <div className="font-semibold text-gray-700">{field.label}</div>
                            <div className="mt-1 min-h-5 break-words font-medium text-gray-900">
                              {studentReportData.summary?.[field.key] || '—'}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    <div className="overflow-x-auto rounded-lg border border-gray-200">
                      <table className="w-full min-w-[420px] border-collapse text-xs sm:text-sm">
                        <thead className="bg-gray-100">
                          <tr><th className="border-b border-gray-300 px-3 py-2 text-left">Non-Academic Report — Classroom / Behavioral Traits</th><th className="border-b border-gray-300 px-3 py-2 text-center">Total Score</th></tr>
                        </thead>
                        <tbody>
                          {KINDERGARTEN_DEVELOPMENT.map(item => (
                            <tr key={item} className="border-b border-gray-200">
                              <td className="px-3 py-2">{item}</td>
                              <td className="px-3 py-2 text-center font-semibold">{studentReportData.development?.[item] || '—'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="rounded-lg border border-gray-200 p-3">
                      <h3 className="mb-2 font-bold">Learning Performance</h3>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {KINDERGARTEN_LEARNING.map(item => (
                          <div key={item} className="flex items-start justify-between gap-3 border-b border-gray-100 py-2 text-xs sm:text-sm">
                            <span>{item}</span>
                            <strong>{studentReportData.learning?.[item] || '—'}</strong>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 border-t border-gray-200 pt-3 text-sm">
                        <strong>Overall Performance:</strong> {studentReportData.summary?.overallPerformance || '—'}
                      </div>
                    </div>
                  </>
                )}

                <div className="rounded-lg border border-gray-200 p-3">
                  <h3 className="mb-2 text-center font-bold uppercase">Key to Show Child's Performance</h3>
                  <div className="grid grid-cols-2 gap-2 text-xs sm:grid-cols-4 sm:text-sm">
                    <div className="rounded bg-gray-50 p-2"><strong>A</strong></div>
                    <div className="rounded bg-gray-50 p-2"><strong>B</strong></div>
                    <div className="rounded bg-gray-50 p-2"><strong>C</strong> — Good</div>
                    <div className="rounded bg-gray-50 p-2"><strong>D</strong> — Can Do Better</div>
                  </div>
                </div>
              </section>
            ) : (
              <>
                {/* Secondary-school result table remains unchanged. */}
                <section style={{ marginBottom: '24px', textAlign: 'center' }}>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    COGNITIVE DOMAIN [PERFORMANCE IN SUBJECTS]
                  </h2>
                </section>
                <div className="results-table mb-8 overflow-x-auto" style={{ position: 'relative', zIndex: 1 }}>
                  {isLoadingResults ? (
                    <div className="flex items-center justify-center py-8">
                      <Icon name="Loader" size={32} className="animate-spin text-primary mr-2" />
                      <span>Loading results...</span>
                    </div>
                  ) : resultsError ? (
                    <div className="py-8 text-red-600">{resultsError}</div>
                  ) : (
                    <ResultsTable results={filteredResults} />
                  )}
                </div>
              </>
            )}

                        {!isEarlyYearsStudentReport && (
              <>
            {/* KEY RATING SECTION */}
            <div className="key-rating-section" style={{ position: 'relative', zIndex: 1 }}>
              <h3 className="font-bold text-lg mb-2 text-center">Key Rating</h3>
              <div className="flex flex-wrap justify-center gap-2 text-sm mb-4">
                <span>5-EXCELLENT</span>
                <span>4-VERY GOOD</span>
                <span>3-SATISFACTORY</span>
                <span>2-POOR</span>
                <span>1-VERY POOR</span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-300 rounded-lg mb-4">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="px-2 py-1">Handwriting</th>
                      <th className="px-2 py-1">Punctuality</th>
                      <th className="px-2 py-1">Initiative</th>
                      <th className="px-2 py-1">Obedience</th>
                      <th className="px-2 py-1">Honesty</th>
                      <th className="px-2 py-1">Neatness</th>
                      <th className="px-2 py-1">Attentiveness</th>
                      <th className="px-2 py-1">Respect</th>
                      <th className="px-2 py-1">Attitude</th>
                      <th className="px-2 py-1">Creativity</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      {([
                        'handwriting', 'punctuality', 'initiative', 'obedience', 'honesty',
                        'neatness', 'attentiveness', 'respect', 'attitude', 'creativity'
                      ]).map(key => {
                        const value = overallResult?.[key];
                        let label = '';
                        if (value === 5) label = 'Excellent';
                        else if (value === 4) label = 'Very Good';
                        else if (value === 3) label = 'Satisfactory';
                        else if (value === 2) label = 'Poor';
                        else if (value === 1) label = 'Very Poor';
                        return (
                          <td className="px-2 py-1 text-center" key={key}>
                            {value
                              ? <span className="font-bold">{value} - {label}</span>
                              : <span className="text-gray-400">Not marked</span>
                            }
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
              </>
            )}

            {isEarlyYearsStudentReport ? (
              <div className="relative z-10 mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-gray-300 p-3">
                  <label className="font-semibold">Class Teacher's Comment:</label>
                  <div className="mt-1 min-h-[52px] whitespace-pre-wrap">{overallResult?.teacherComment || '—'}</div>
                </div>
                <div className="rounded-lg border border-gray-300 p-3">
                  <label className="font-semibold">Head Teacher's Comment:</label>
                  <div className="mt-1 min-h-[52px] whitespace-pre-wrap">{overallResult?.headTeacherRemark || '—'}</div>
                </div>
                <div className="rounded-lg border border-gray-300 p-3">
                  <label className="font-semibold">Signature / Date:</label>
                  <div className="mt-1 min-h-[32px]">{overallResult?.signatureDate || '—'}</div>
                </div>
                <div className="rounded-lg border border-gray-300 p-3">
                  <label className="font-semibold">Resumption Date:</label>
                  <div className="mt-1 min-h-[32px]">{overallResult?.nextTerm || '—'}</div>
                </div>
              </div>
            ) : (
              <>
            {/* COMMENTS SECTION */}
            <div className="comments-section flex flex-col md:flex-row gap-4 justify-between mt-4" style={{ position: 'relative', zIndex: 1 }}>
              <div className="flex-1">
                <label className="font-semibold">Form Teacher's Comment:</label>
                <div className="border rounded px-2 py-1 min-h-[32px]">{overallResult?.teacherComment || '_________________________'}</div>
              </div>
              <div className="flex-1">
                <label className="font-semibold">Signature & Date:</label>
                <div className="border rounded px-2 py-1 min-h-[32px]">{overallResult?.signatureDate || '_________________________'}</div>
              </div>
              <div className="flex-1 mt-4 md:mt-0">
                <label className="font-semibold">Head Teacher's Remark:</label>
                <div className="border rounded px-2 py-1 min-h-[32px]">{overallResult?.headTeacherRemark || '_________________________'}</div>
              </div>
            </div>
              </>
            )}
          </div>
          {/* END PRINTABLE AREA */}

          {/* The rest of your page (charts, recommendations, etc.) */}
          {/* REMOVED: Grade Trend Chart and Study Recommendations card */}
        </div>
      </main>
      <ExamBreakdownModal
        exam={selectedExam}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedExam(null);
        }}
      />

      {showNoResultsModal && !isCheckingResults && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-sm w-full text-center">
            <Icon name="Info" size={32} color="#2563eb" className="mb-4" />
            <h2 className="font-heading text-xl font-bold mb-2 text-primary">Result Not Available</h2>
            <p className="font-body text-sm text-muted-foreground mb-6">
              Your result for this term has not been published by your teacher yet. Please check back later.
            </p>
            <div className="flex justify-center gap-4">
              <Button
                variant="default"
                onClick={() => setShowNoResultsModal(false)}
              >
                OK
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowNoResultsModal(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {isCheckingResults && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-sm w-full text-center">
            <Icon name="Loader" size={32} className="animate-spin text-primary mb-4" />
            <h2 className="font-heading text-xl font-bold mb-2 text-primary">Checking for Results...</h2>
            <p className="font-body text-sm text-muted-foreground mb-6">
              Please wait while we check if your results have been published.
            </p>
          </div>
        </div>
      )}

      {/* Mobile Print Warning */}
      {showMobilePrintWarning && (
        <div
          className="fixed left-0 w-full flex items-center justify-center bg-yellow-100 border-b border-yellow-400 py-2 px-4"
          style={{
            top: '4rem', // adjust to your header's height
            zIndex: 1050
          }}
        >
          <span className="text-yellow-800 font-semibold text-sm">
            For best results, please print or save your result PDF from a desktop browser.
          </span>
          <button
            className="ml-4 px-2 py-1 text-yellow-700 hover:text-yellow-900 text-xs border border-yellow-400 rounded"
            onClick={() => setShowMobilePrintWarning(false)}
          >
            Dismiss
          </button>
        </div>
      )}
    </>
  );
};

export default ResultsAnalyticsPortal;