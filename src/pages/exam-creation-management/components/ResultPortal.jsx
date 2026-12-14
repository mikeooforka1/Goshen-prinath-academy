import React, { useState, useEffect, useRef } from 'react';
import { TbFidgetSpinner } from "react-icons/tb";
import RoleBasedHeader from '../../../components/ui/RoleBasedHeader';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const terms = [
    { value: 'first', label: 'First Term' },
    { value: 'second', label: 'Second Term' },
    { value: 'third', label: 'Third Term' }
];

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL; // Use deployed backend URL
const mergeResultData = (base = {}, override = {}) => {
  const merged = { ...base };
  Object.entries(override || {}).forEach(([key, value]) => {
    const baseValue = merged[key];
    if (
      value && typeof value === 'object' && !Array.isArray(value) &&
      baseValue && typeof baseValue === 'object' && !Array.isArray(baseValue)
    ) {
      merged[key] = mergeResultData(baseValue, value);
    } else {
      merged[key] = value;
    }
  });
  return merged;
};

const DEFAULT_SUBJECTS = ['Mathematics', 'English', 'Biology', 'Physics', 'Chemistry'];
const SUBJECTS_KEY = (teacherData, selectedTerm) =>
  `resultPortal_subjects_${teacherData?.className || ''}_${selectedTerm || ''}`;

const getDefaultSubjects = (className) => {
  if (/pre\s*foundation|prefoundation|\bfoundation\b|kindergarten|\bkg\b|\bgrade\s*\d+/i.test(Array.isArray(className) ? className.join(' ') : (className || ''))) return [];
  if (/jss1|jss2|jss3/i.test(className || '')) {
    return ['Mathematics', 'English'];
  }
  return ['Mathematics', 'English', 'Biology', 'Physics', 'Chemistry'];
};

// Early-years report formats are based on the school's supplied report sheets.
// Grade classes use the supplied Kindergarten academic/development layout until
// a separate Grade report sheet is provided.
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

// Foundation Termly Academic Report — transcribed from the supplied two-page sheet.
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

const getClassReportType = (className) => {
  const value = Array.isArray(className) ? className.join(' ') : String(className || '');
  const normalized = value.toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (/pre\s*foundation|prefoundation/.test(normalized)) return 'pre-foundation';
  if (/kindergarten|\bkg\b/.test(normalized)) return 'kindergarten';
  if (/\bgrade\s*\d+/.test(normalized)) return 'grade';
  if (/\bfoundation\b/.test(normalized)) return 'foundation';
  return 'secondary';
};

const isEarlyYearsClassName = (className) => getClassReportType(className) !== 'secondary';

// Add this helper function before your ResultPortal component:
const autoGradeAndRemark = (score) => {
  let grade = '';
  let remark = '';
  const n = Number(score);
  if (score === '' || score === null || score === undefined || isNaN(n)) {
    return { grade: '', remark: '' };
  }
  if (n >= 80 && n <= 100) {
    grade = 'A1';
    remark = 'Excellent';
  } else if (n >= 70 && n <= 79) {
    grade = 'B2';
    remark = 'Good';
  } else if (n >= 65 && n <= 69) {
    grade = 'B3';
    remark = 'Good';
  } else if (n >= 60 && n <= 64) {
    grade = 'C4';
    remark = 'Good';
  } else if (n >= 55 && n <= 59) {
    grade = 'C5';
    remark = 'Good';
  } else if (n >= 50 && n <= 54) {
    grade = 'C6';
    remark = 'Good';
  } else if (n >= 45 && n <= 49) {
    grade = 'D7';
    remark = 'Pass';
  } else if (n >= 40 && n <= 44) {
    grade = 'E8';
    remark = 'Pass';
  } else if (n >= 0 && n <= 39) {
    grade = 'F9';
    remark = 'Fail';
  }
  return { grade, remark };
};

const ResultPortal = () => {
    const [teacherData, setTeacherData] = useState(null);
    const [selectedTerm, setSelectedTerm] = useState('');
    const [students, setStudents] = useState([]);
    const [subjects, setSubjects] = useState([]);
    const [newSubject, setNewSubject] = useState('');
    const [results, setResults] = useState({});
    const [overall, setOverall] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');
    const [teacherResults, setTeacherResults] = useState([]);
    const [isLoadingStudents, setIsLoadingStudents] = useState(false);
    const [isLoadingResults, setIsLoadingResults] = useState(false);
    const [manualOverall, setManualOverall] = useState({});
    const [caScores, setCaScores] = useState({});
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [hydratedStudentKey, setHydratedStudentKey] = useState('');
    const [serverLoadedStudentKey, setServerLoadedStudentKey] = useState('');
    const saveQueueRef = useRef({});

    // Confirmation modals
    const [showGeneralPushConfirm, setShowGeneralPushConfirm] = useState(false);
    const [showIndividualPushConfirm, setShowIndividualPushConfirm] = useState(false);
    const [pendingIndividualPushId, setPendingIndividualPushId] = useState(null);


    // Pushed state tracking
    const [pushedMap, setPushedMap] = useState({}); // { [studentId]: true/false }
    const [initialStudentData, setInitialStudentData] = useState({}); // for change detection
    const [hasChanged, setHasChanged] = useState({}); // { [studentId]: true/false }

    // 1. Insert this function after your state declarations (after all useState calls):
    const buildSaveAllPayload = (studentId) => {
      const payload = {
        studentId: studentId,
        teacherId: teacherData._id,
        className: teacherData.className,
        term: selectedTerm,
        subjects: subjects,
        caScores: caScores[studentId] || {},
        ...overall[studentId],
        reportType: getClassReportType(teacherData.className),
        reportData: overall[studentId]?.reportData || {},
      };

      // Ensure absent is set as (nil) if 0
      if ('absent' in payload) {
        if (payload.absent === 0 || payload.absent === '0') {
          payload.absent = '(nil)';
        }
      }

      // Only include result fields for subjects currently in the tray
      subjects.forEach(subject => {
        payload[`${subject}_project`] = results[studentId]?.[`${subject}_project`] ?? '';
        payload[`${subject}_cat1`] = results[studentId]?.[`${subject}_cat1`] ?? '';
        payload[`${subject}_cat2`] = results[studentId]?.[`${subject}_cat2`] ?? '';
        payload[`${subject}_exam`] = results[studentId]?.[`${subject}_exam`] ?? '';
        payload[`${subject}_maxScore`] = results[studentId]?.[`${subject}_maxScore`] !== undefined && results[studentId]?.[`${subject}_maxScore`] !== null
    ? String(results[studentId][`${subject}_maxScore`])
    : '';
        payload[`${subject}_minScore`] = results[studentId]?.[`${subject}_minScore`] !== undefined && results[studentId]?.[`${subject}_minScore`] !== null
    ? String(results[studentId][`${subject}_minScore`])
    : '';
        payload[`${subject}_grade`] = results[studentId]?.[`${subject}_grade`] ?? '';
        payload[`${subject}_remark`] = results[studentId]?.[`${subject}_remark`] ?? '';
      });

      // Remove any stray subject fields from previous results (defensive)
      Object.keys(payload).forEach(key => {
        // If the key is a subject field but not for a subject in the tray, remove it
        const match = key.match(/^(.*)_(project|cat1|cat2|exam|maxScore|minScore|grade|remark)$/);
        if (match && !subjects.includes(match[1])) {
          delete payload[key];
        }
      });

      return payload;
    };

    // Get teacher data from localStorage
    useEffect(() => {
        const stored = localStorage.getItem('teacherData');
        if (stored) setTeacherData(JSON.parse(stored));
    }, []);

    // Fetch all students registered under this class (not just those who took the exam)
    useEffect(() => {
        if (teacherData?.className && selectedTerm) {
            setIsLoadingStudents(true);
            fetch(`${API_BASE_URL}/api/user/class/${encodeURIComponent(teacherData.className)}/${encodeURIComponent(selectedTerm)}/students`, {
                credentials: 'include'
            })
                .then(res => res.json())
                .then(data => setStudents(Array.isArray(data) ? data : []))
                .catch(() => setStudents([]))
                .finally(() => setIsLoadingStudents(false));
        }
    }, [teacherData, selectedTerm]);

    // Fetch teacher's results for the class and term
    useEffect(() => {
        if (teacherData?.className && selectedTerm) {
            setIsLoadingResults(true);
            fetch(`${API_BASE_URL}/api/results/class/${encodeURIComponent(teacherData.className)}/${encodeURIComponent(selectedTerm)}`, {
                credentials: 'include'
            })
                .then(res => res.json())
                .then(data => setTeacherResults(Array.isArray(data) ? data : []))
                .catch(() => setTeacherResults([]))
                .finally(() => setIsLoadingResults(false));
        }
    }, [teacherData, selectedTerm]);

    // Reconcile result data and publication badges from the backend.
    // The Overall record is the single source of truth for each student's badge.
    useEffect(() => {
        if (!students.length) {
            setPushedMap({});
            return;
        }

        const getResultStudentId = record => String(record?.studentId?._id || record?.studentId || '');
        const recordsByStudent = new Map();
        teacherResults.forEach(record => {
            const id = getResultStudentId(record);
            if (!id) return;
            if (!recordsByStudent.has(id)) recordsByStudent.set(id, []);
            recordsByStudent.get(id).push(record);
        });

        const newResults = { ...results };
        const newCaScores = { ...caScores };
        const newPushedMap = {};
        const newInitialStudentData = { ...initialStudentData };
        const newOverall = {};

        students.forEach(student => {
            const studentId = String(student._id);
            const studentRecords = recordsByStudent.get(studentId) || [];
            const overallRecord = studentRecords.find(record => record.subject === 'Overall') || null;

            newResults[studentId] = { ...(results[studentId] || {}) };
            newCaScores[studentId] = { ...(caScores[studentId] || {}) };
            newPushedMap[studentId] = overallRecord?.pushed === true;
            newOverall[studentId] = { ...(overall[studentId] || {}) };

            subjects.forEach(subject => {
                const foundExam = studentRecords.find(record => record.subject === subject);
                if (foundExam && foundExam.score !== undefined && foundExam.score !== null) {
                    newResults[studentId] = mergeResultData({
                        [subject]: foundExam.score,
                        [`${subject}_project`]: foundExam.projectScore ?? '',
                        [`${subject}_cat1`]: foundExam.firstCatScore ?? '',
                        [`${subject}_cat2`]: foundExam.secondCatScore ?? '',
                        [`${subject}_exam`]: foundExam.examScore ?? '',
                        [`${subject}_maxScore`]: foundExam.maxScore ?? '',
                        [`${subject}_minScore`]: foundExam.minScore ?? '',
                        [`${subject}_grade`]: foundExam.grade ?? '',
                        [`${subject}_remark`]: foundExam.remark ?? '',
                    }, newResults[studentId]);
                }
                const foundCA = studentRecords.find(record => record.subject === `${subject} C/A`);
                if (foundCA && foundCA.score !== undefined && foundCA.score !== null) {
                    newCaScores[studentId] = mergeResultData(
                        { [subject]: foundCA.score },
                        newCaScores[studentId]
                    );
                }
            });
            newOverall[studentId] = mergeResultData(
                overallRecord || {},
                newOverall[studentId] || {}
            );

            newInitialStudentData[studentId] = {
                results: { ...newResults[studentId] },
                caScores: { ...newCaScores[studentId] },
                overall: { ...(newOverall[studentId] || {}) }
            };
        });

        setResults(newResults);
        setCaScores(newCaScores);
        setPushedMap(newPushedMap);
        setInitialStudentData(newInitialStudentData);
        setOverall(newOverall);
    // Local edits are intentionally not dependencies; backend refreshes drive this reconciliation.
    
    }, [teacherResults, students, subjects]);

    // Merge backend subjects into tray ONLY if tray is empty (first load, e.g. on a new device)
useEffect(() => {
  if (
    !isEarlyYearsClassName(teacherData?.className) &&
    teacherResults.length &&
    students.length &&
    teacherData?.className &&
    selectedTerm
  ) {
    const key = SUBJECTS_KEY(teacherData, selectedTerm);
    const savedSubjects = localStorage.getItem(key);
    let currentSubjects = [];
    if (savedSubjects) {
      try {
        const parsed = JSON.parse(savedSubjects);
        if (Array.isArray(parsed)) currentSubjects = parsed;
      } catch {}
    }

    // Find all subjects that have been soft-deleted for any student in this class/term
    const softDeletedSubjects = new Set(
      teacherResults
        .filter(
          (r) =>
            r.subject &&
            r.subject !== "Overall" &&
            !r.subject.endsWith("C/A") &&
            r.deleted === true
        )
        .map((r) => r.subject)
    );

    const forbiddenSubjects = /jss1|jss2|jss3/i.test(teacherData.className || '')
      ? new Set(['Chemistry', 'Physics', 'Biology'])
      : new Set();

    // Only merge backend subjects that are present in teacherResults and NOT soft-deleted for any student
    const backendSubjects = Array.from(
      new Set(
        teacherResults
          .filter(
            (r) =>
              r.subject &&
              r.subject !== "Overall" &&
              !r.subject.endsWith("C/A") &&
              r.deleted !== true &&
              !softDeletedSubjects.has(r.subject) &&
              !forbiddenSubjects.has(r.subject) // <-- filter out for JSS1-3
          )
          .map((r) => r.subject)
      )
    );
    // Only add backend subjects that are not already in the tray
    const missingSubjects = backendSubjects.filter(s => !currentSubjects.includes(s));
    if (missingSubjects.length > 0) {
      const mergedSubjects = [...currentSubjects, ...missingSubjects];
      setSubjects(mergedSubjects);
      localStorage.setItem(key, JSON.stringify(mergedSubjects));
    }
    // Remove any subject from the tray that is NOT in backendSubjects (to keep tray in sync)
    const filteredSubjects = currentSubjects.filter(s => backendSubjects.includes(s));
    if (filteredSubjects.length !== currentSubjects.length) {
      setSubjects(filteredSubjects);
      localStorage.setItem(key, JSON.stringify(filteredSubjects));
    }
  }
  // eslint-disable-next-line
}, [teacherResults, students, teacherData, selectedTerm]);

// Load subjects from localStorage (or fallback to default ONLY if tray is empty)
useEffect(() => {
  if (teacherData?.className && selectedTerm) {
    if (isEarlyYearsClassName(teacherData.className)) {
      setSubjects([]);
      return;
    }
    const key = SUBJECTS_KEY(teacherData, selectedTerm);
    const saved = localStorage.getItem(key);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setSubjects(parsed);
          return;
        }
      } catch {}
    }
    // Use dynamic default subjects based on class
    const defaults = getDefaultSubjects(teacherData.className);
    setSubjects(defaults);
    localStorage.setItem(key, JSON.stringify(defaults));
  }
  // eslint-disable-next-line
}, [teacherData, selectedTerm]);

// Save subjects to localStorage whenever they change
useEffect(() => {
  if (teacherData?.className && selectedTerm) {
    const key = SUBJECTS_KEY(teacherData, selectedTerm);
    localStorage.setItem(key, JSON.stringify(subjects));
  }
}, [subjects, teacherData, selectedTerm]);

    // When mapping backend results, NEVER restore deleted subjects
    useEffect(() => {
      if (teacherResults.length && students.length) {
        // Only add subjects that are not in the current subjects list AND not in the original default subjects if deleted
        const currentSubjects = new Set(subjects);
        let changed = false;
        teacherResults.forEach(r => {
          if (
            r.subject &&
            r.subject !== 'Overall' &&
            r.deleted === true &&
            !currentSubjects.has(r.subject)
          ) {
          }
        });
      }
    }, [teacherResults, students]);

    // Automatically update overall score and position when subject scores change, unless manually edited
    // ...existing code...

useEffect(() => {
    if (!isEarlyYearsClassName(teacherData?.className) && students.length && subjects.length) {
        const newOverall = { ...overall };
        const scoresArr = students.map(student => {
            const studentId = student._id;
            const subjectScores = subjects.map(subject => {
                const ca = Number(caScores?.[studentId]?.[subject] || 0);
                const exam = Number(results?.[studentId]?.[subject] || 0);
                let total = ca + exam;
                if (total < 0) total = 0;
                if (total > 100) total = 100;
                return total;
            });
            const autoScore = subjectScores.length
                ? Math.round(subjectScores.reduce((a, b) => a + b, 0) / subjectScores.length)
                : 0;
            return {
                studentId,
                autoScore,
            };
        });
        const sorted = [...scoresArr].sort((a, b) => b.autoScore - a.autoScore);
        const positionMap = {};
        let lastScore = null;
        let lastPosition = 0;
        let actualPosition = 1;
        sorted.forEach((item, idx) => {
            if (lastScore !== null && item.autoScore === lastScore) {
                positionMap[item.studentId] = lastPosition;
            } else {
                positionMap[item.studentId] = actualPosition;
                lastScore = item.autoScore;
                lastPosition = actualPosition;
            }
            actualPosition++;
        });
        students.forEach(student => {
            const studentId = student._id;
            const autoScore = scoresArr.find(s => s.studentId === studentId)?.autoScore || 0;
            const autoPosition = positionMap[studentId];

            // Only set auto values if the field is truly undefined (not empty string, not 0, not any value)
            // This ensures any keyed/saved value (including 0 or large numbers) is preserved
            if (
                newOverall[studentId]?.overallScore === undefined ||
                newOverall[studentId]?.overallScore === null
            ) {
                newOverall[studentId] = {
                    ...(newOverall[studentId] || {}),
                    overallScore: autoScore,
                    position: autoPosition ? `${autoPosition}${autoPosition === 1 ? 'st' : autoPosition === 2 ? 'nd' : autoPosition === 3 ? 'rd' : 'th'}` : ''
                };
            } else {
                // Always update position if not manually set, but never touch overallScore
                newOverall[studentId] = {
                    ...(newOverall[studentId] || {}),
                    position: newOverall[studentId]?.position || (autoPosition ? `${autoPosition}${autoPosition === 1 ? 'st' : autoPosition === 2 ? 'nd' : autoPosition === 3 ? 'rd' : 'th'}` : ''),
                    overallScore: newOverall[studentId]?.overallScore
                };
            }
        });
        setOverall(newOverall);
    }
// eslint-disable-next-line
}, [results, caScores, students, subjects, teacherData]);

    // Add new subject to tray
    const handleAddSubject = () => {
      const subject = newSubject.trim();
      if (subject && !subjects.includes(subject)) {
        setSubjects(prevSubjects => [...prevSubjects, subject]);
        setNewSubject('');
        setResults(prevResults => {
          if (!students || !students.length) return prevResults;
          const updatedResults = { ...prevResults };
          students.forEach(student => {
            updatedResults[student._id] = { ...(prevResults[student._id] || {}) };
            [
              `${subject}_project`,
              `${subject}_cat1`,
              `${subject}_cat2`,
              `${subject}_exam`,
              `${subject}_maxScore`,
              `${subject}_minScore`,
              `${subject}_grade`,
              `${subject}_remark`,
              `${subject}_overallScore`
            ].forEach(field => {
              if (!(field in updatedResults[student._id])) {
                updatedResults[student._id][field] = '';
              }
            });
          });
          return updatedResults;
        });
        setCaScores(prevCaScores => {
          if (!students || !students.length) return prevCaScores;
          const updatedCaScores = { ...prevCaScores };
          students.forEach(student => {
            updatedCaScores[student._id] = { ...(prevCaScores[student._id] || {}) };
            if (!(subject in updatedCaScores[student._id])) {
              updatedCaScores[student._id][subject] = '';
            }
          });
          return updatedCaScores;
        });
        // Save to localStorage for the whole class/term
        if (teacherData?.className && selectedTerm) {
          const key = SUBJECTS_KEY(teacherData, selectedTerm);
          localStorage.setItem(key, JSON.stringify([...subjects, subject]));
        }
      }
    };

    // Remove subject from tray
    const handleRemoveSubject = async (subject) => {
  // Call backend to soft-delete for all students in this class/term
  if (teacherData?.className && selectedTerm) {
    await fetch(`${API_BASE_URL}/api/results/delete-subject`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        className: teacherData.className,
        term: selectedTerm,
        subject,
        // Remove studentId to delete for all students
      }),
    });
  }

  const updatedSubjects = subjects.filter(s => s !== subject);
  setSubjects(updatedSubjects);

  // Remove subject fields from results and caScores for all students
  setResults(prevResults => {
    const updatedResults = { ...prevResults };
    students.forEach(student => {
      if (updatedResults[student._id]) {
        [
          `${subject}_project`,
          `${subject}_cat1`,
          `${subject}_cat2`,
          `${subject}_exam`,
          `${subject}_maxScore`,
          `${subject}_minScore`,
          `${subject}_grade`,
          `${subject}_remark`,
          subject // the main score field
        ].forEach(field => {
          delete updatedResults[student._id][field];
        });
      }
    });
    return updatedResults;
  });

  setCaScores(prevCaScores => {
    const updatedCaScores = { ...prevCaScores };
    students.forEach(student => {
      if (updatedCaScores[student._id]) {
        delete updatedCaScores[student._id][subject];
      }
    });
    return updatedCaScores;
  });

  // Save updated subjects to localStorage for the whole class/term
  if (teacherData?.className && selectedTerm) {
    const key = SUBJECTS_KEY(teacherData, selectedTerm);
    localStorage.setItem(key, JSON.stringify(updatedSubjects));
  }
};


    const keyRatingFields = [
      'handwriting', 'punctuality', 'initiative', 'obedience', 'honesty',
      'neatness', 'attentiveness', 'respect', 'attitude', 'creativity'
    ];

    // Handle result input change
    const handleResultChange = (studentId, field, value) => {
      setResults(prev => {
        const updated = {
          ...prev,
          [studentId]: {
            ...(prev[studentId] || {}),
            [field]: keyRatingFields.includes(field) && value !== '' ? Number(value) : value
          }
        };

        // Auto-calculate grade and remark for subject total
        // Only if the field is a subject score (project/cat1/cat2/exam), recalculate total, grade, remark
        const subjectMatch = field.match(/^(.*)_(project|cat1|cat2|exam)$/);
        if (subjectMatch) {
          const subject = subjectMatch[1];
          const project = Number(updated[studentId][`${subject}_project`] || 0);
          const cat1 = Number(updated[studentId][`${subject}_cat1`] || 0);
          const cat2 = Number(updated[studentId][`${subject}_cat2`] || 0);
          const exam = Number(updated[studentId][`${subject}_exam`] || 0);
          const total = project + cat1 + cat2 + exam;
          updated[studentId][subject] = total;

          // Auto grade and remark
          const { grade, remark } = autoGradeAndRemark(total);
          updated[studentId][`${subject}_grade`] = grade;
          updated[studentId][`${subject}_remark`] = remark;
        }
        return updated;
      });
      setHasChanged(prev => ({ ...prev, [studentId]: true }));
    };

    // Handle overall score and position change (manual edit)
    const handleOverallChange = (studentId, field, value) => {
  setOverall(prev => ({
    ...prev,
    [studentId]: {
      ...(prev[studentId] || {}),
      [field]:
        field === 'absent'
          ? (value === '' ? '' : (value === '0' || value === 0 ? '(nil)' : Number(value)))
          : value
    }
  }));
  if (field === 'overallScore') {
    setManualOverall(prev => ({ ...prev, [studentId]: true }));
  }
  setHasChanged(prev => ({ ...prev, [studentId]: true }));
};

    // Detect changes for Save/Push button enable/disable
    useEffect(() => {
      if (!selectedStudent) return;
      const studentId = selectedStudent._id;
      const initial = initialStudentData[studentId];
      if (!initial) return;
      const isChanged =
        JSON.stringify(results[studentId] || {}) !== JSON.stringify(initial.results || {}) ||
        JSON.stringify(caScores[studentId] || {}) !== JSON.stringify(initial.caScores || {}) ||
        JSON.stringify(overall[studentId] || {}) !== JSON.stringify(initial.overall || {});
      setHasChanged(prev => ({ ...prev, [studentId]: isChanged }));
    }, [results, caScores, overall, selectedStudent, initialStudentData]);

    // Helper: Check if a student has at least one subject or overall result filled
    const getStudentsWithEmptyResults = () => {
      return students.filter(student => {
        // Check if at least one subject or overall score is filled
        const hasSubjectScore = subjects.some(
          subject =>
            results?.[student._id]?.[subject] !== undefined &&
            results?.[student._id]?.[subject] !== '' &&
            results?.[student._id]?.[subject] !== null
        );
        const hasOverall = overall?.[student._id]?.overallScore !== undefined &&
          overall?.[student._id]?.overallScore !== '' &&
          overall?.[student._id]?.overallScore !== null;
        const reportData = overall?.[student._id]?.reportData || {};
        const hasEarlyYearsData = Object.values(reportData).some(section =>
          section && typeof section === 'object'
            ? Object.values(section).some(value => value !== '' && value !== null && value !== undefined)
            : value !== '' && value !== null && value !== undefined
        );
        return !hasSubjectScore && !hasOverall && !hasEarlyYearsData;
      });
    };

    // Parse every API response consistently; HTTP failures and application failures
    // must never be mistaken for a successful publish.
    const readApiResponse = async response => {
      const raw = await response.text();
      let data = {};
      if (raw) {
        try { data = JSON.parse(raw); }
        catch { throw new Error('The server returned an invalid response.'); }
      }
      if (!response.ok || data.success === false) {
        throw new Error(data.error || data.message || `Request failed (${response.status}).`);
      }
      return data;
    };

    const saveStudentResults = async (studentId, payload) => {
      const previousSave = saveQueueRef.current[studentId] || Promise.resolve();
      const currentSave = previousSave.catch(() => undefined).then(async () => {
        const response = await fetch(`${API_BASE_URL}/api/results/save-all`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload)
        });
        return readApiResponse(response);
      });
      saveQueueRef.current[studentId] = currentSave;
      try {
        return await currentSave;
      } finally {
        if (saveQueueRef.current[studentId] === currentSave) {
          delete saveQueueRef.current[studentId];
        }
      }
    };

    const refreshClassResults = async () => {
      const response = await fetch(
        `${API_BASE_URL}/api/results/class/${encodeURIComponent(teacherData.className)}/${encodeURIComponent(selectedTerm)}`,
        { credentials: 'include', headers: { Accept: 'application/json' } }
      );
      const data = await readApiResponse(response);
      if (!Array.isArray(data)) throw new Error('The server returned an invalid class-results list.');
      setTeacherResults(data);
      return data;
    };

    const publishStudentsOnBackend = async studentIds => {
      const response = await fetch(`${API_BASE_URL}/api/results/mark-class-pushed`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ className: teacherData.className, term: selectedTerm, studentIds })
      });
      return readApiResponse(response);
    };

    // Push all: save every student's latest data first, then publish only the
    // successfully saved students. The backend confirms the canonical badge state.
    const handleSubmitResults = async () => {
      if (isSubmitting || !students.length || !teacherData?.className || !selectedTerm) return;
      setIsSubmitting(true);
      setSuccessMsg('');
      setErrorMsg('');

      const emptyStudents = getStudentsWithEmptyResults();
      if (emptyStudents.length) {
        setErrorMsg(`Cannot push results. Complete result data for: ${emptyStudents.map(student => student.name || student._id).join(', ')}.`);
        setIsSubmitting(false);
        return;
      }

      const savedIds = [];
      const failedStudents = [];
      try {
        for (const student of students) {
          try {
            const payload = buildSaveAllPayload(student._id);
            // Save as unpublished. Only the explicit publish endpoint sets the badge.
            payload.pushed = false;
            await saveStudentResults(student._id, payload);
            savedIds.push(String(student._id));
          } catch (error) {
            failedStudents.push(`${student.name || student._id}: ${error.message}`);
          }
        }

        let publishedIds = [];
        if (savedIds.length) {
          try {
            const publishResult = await publishStudentsOnBackend(savedIds);
            publishedIds = Array.isArray(publishResult.publishedStudentIds)
              ? publishResult.publishedStudentIds.map(String)
              : savedIds;
            setPushedMap(previous => ({ ...previous, ...Object.fromEntries(publishedIds.map(id => [id, true])) }));
          } catch (error) {
            failedStudents.push(`Backend publication confirmation: ${error.message}`);
          }
        }

        if (!failedStudents.length && publishedIds.length === students.length) {
          setSuccessMsg('Results have been successfully pushed to all students.');
        } else {
          const pendingCount = students.length - publishedIds.length;
          setErrorMsg(`Push partially completed. Published: ${publishedIds.length}/${students.length}. ${pendingCount} student(s) remain unpublished. ${failedStudents.join(' | ')}`);
        }

        try { await refreshClassResults(); }
        catch (error) {
          setErrorMsg(previous => previous
            ? `${previous} Status refresh failed: ${error.message}`
            : `Push request completed, but status refresh failed: ${error.message}`);
        }
      } catch (error) {
        setErrorMsg(error.message || 'Failed to push class results. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    };

    // Individual publish is scoped to one student and uses the same backend
    // confirmation path as Push All. No unrelated student's data is modified.
    const handlePushIndividualResult = async studentId => {
      if (isSubmitting || !studentId || !teacherData?.className || !selectedTerm) return;
      setIsSubmitting(true);
      setSuccessMsg('');
      setErrorMsg('');
      setPushedMap(previous => ({ ...previous, [studentId]: false }));
      try {
        const payload = buildSaveAllPayload(studentId);
        payload.pushed = false;
        await saveStudentResults(studentId, payload);

        const publishResponse = await fetch(`${API_BASE_URL}/api/results/mark-pushed`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ studentId, className: teacherData.className, term: selectedTerm })
        });
        await readApiResponse(publishResponse);
        setPushedMap(previous => ({ ...previous, [studentId]: true }));
        setSuccessMsg('Student result has been successfully pushed.');

        try { await refreshClassResults(); }
        catch (error) {
          setErrorMsg(`Result was pushed, but status refresh failed: ${error.message}`);
        }
      } catch (error) {
        setPushedMap(previous => ({ ...previous, [studentId]: false }));
        setErrorMsg(error.message || 'Failed to push this student result. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    };

    // Load the local draft before enabling persistence, then fill only fields
    // absent from that draft with the backend copy.
    useEffect(() => {
      if (!selectedStudent || !teacherData?.className || !selectedTerm) return undefined;
      let isCurrentSelection = true;
      const studentId = String(selectedStudent._id);
      const draftKey = `resultPortal_${teacherData.className}_${selectedTerm}_${studentId}`;
      setHydratedStudentKey('');

      try {
        const saved = localStorage.getItem(draftKey);
        if (saved) {
          const parsed = JSON.parse(saved);
          setResults(previous => ({
            ...previous,
            [studentId]: mergeResultData(previous[studentId] || {}, parsed.results || {})
          }));
          setCaScores(previous => ({
            ...previous,
            [studentId]: mergeResultData(previous[studentId] || {}, parsed.caScores || {})
          }));
          setOverall(previous => ({
            ...previous,
            [studentId]: mergeResultData(previous[studentId] || {}, parsed.overall || {})
          }));
        }
      } catch (error) {
        setErrorMsg(`Could not restore this student's local draft: ${error.message}`);
      }
      setHydratedStudentKey(draftKey);

      const fetchStudentResults = async () => {
        try {
          const response = await fetch(
            `${API_BASE_URL}/api/results/student/${encodeURIComponent(studentId)}/${encodeURIComponent(selectedTerm)}/${encodeURIComponent(teacherData.className)}`,
            { credentials: 'include', headers: { Accept: 'application/json' } }
          );
          const data = await readApiResponse(response);
          if (!Array.isArray(data)) throw new Error('The server returned an invalid student-results list.');
          if (!isCurrentSelection) return;
          setServerLoadedStudentKey(draftKey);
          if (!data.length) return;

          const resultObj = {};
          const caObj = {};
          let overallObj = {};
          data.forEach(record => {
            if (record.subject === 'Overall') {
              overallObj = { ...record };
              [
                'handwriting', 'punctuality', 'initiative', 'obedience', 'honesty',
                'neatness', 'attentiveness', 'respect', 'attitude', 'creativity',
                'teacherComment', 'signatureDate', 'headTeacherRemark',
                'academicYear', 'schoolOpened', 'present', 'absent',
                'totalScore', 'projectDefence', 'overallScore', 'average', 'nextTerm'
              ].forEach(field => {
                if (record[field] !== undefined && record[field] !== null) {
                  resultObj[field] = record[field];
                }
              });
            } else if (record.subject?.endsWith('C/A')) {
              caObj[record.subject.replace(' C/A', '')] = record.score;
            } else if (record.subject) {
              resultObj[`${record.subject}_project`] = record.projectScore ?? '';
              resultObj[`${record.subject}_cat1`] = record.firstCatScore ?? '';
              resultObj[`${record.subject}_cat2`] = record.secondCatScore ?? '';
              resultObj[`${record.subject}_exam`] = record.examScore ?? '';
              resultObj[`${record.subject}_maxScore`] = record.maxScore ?? '';
              resultObj[`${record.subject}_minScore`] = record.minScore ?? '';
              resultObj[`${record.subject}_grade`] = record.grade ?? '';
              resultObj[`${record.subject}_remark`] = record.remark ?? '';
              resultObj[record.subject] = record.score ?? '';
            }
          });
          setResults(previous => ({
            ...previous,
            [studentId]: mergeResultData(previous[studentId] || {}, resultObj)
          }));
          setCaScores(previous => ({
            ...previous,
            [studentId]: mergeResultData(previous[studentId] || {}, caObj)
          }));
          setOverall(previous => ({
            ...previous,
            [studentId]: mergeResultData(previous[studentId] || {}, overallObj)
          }));
        } catch (error) {
          if (isCurrentSelection) {
            setErrorMsg(`Could not refresh this student's results from the server. The local draft is still available. ${error.message}`);
          }
        }
      };
      fetchStudentResults();
      return () => { isCurrentSelection = false; };
    }, [selectedStudent, teacherData, selectedTerm]);

    const selectedDraftKey = selectedStudent && teacherData?.className && selectedTerm
      ? `resultPortal_${teacherData.className}_${selectedTerm}_${selectedStudent._id}`
      : '';

    // Keep a local recovery copy, but never write another student's state while
    // the selected student's draft is still being restored.
    useEffect(() => {
      if (!selectedDraftKey || hydratedStudentKey !== selectedDraftKey) return;
      try {
        localStorage.setItem(selectedDraftKey, JSON.stringify({
          results: results[selectedStudent._id] || {},
          caScores: caScores[selectedStudent._id] || {},
          overall: overall[selectedStudent._id] || {},
          subjects,
        }));
      } catch (error) {
        setErrorMsg(`Could not save this student's local draft: ${error.message}`);
      }
    }, [results, caScores, overall, subjects, selectedStudent, selectedDraftKey, hydratedStudentKey]);

    // Save shortly after input settles; serialize requests per student so an
    // older, slower request can never overwrite a newer score.
    useEffect(() => {
      if (
        !selectedDraftKey ||
        hydratedStudentKey !== selectedDraftKey ||
        serverLoadedStudentKey !== selectedDraftKey ||
        !teacherData?._id
      ) return undefined;
      const studentId = String(selectedStudent._id);
      if (
        !Object.keys(results[studentId] || {}).length &&
        !Object.keys(caScores[studentId] || {}).length &&
        !Object.keys(overall[studentId] || {}).length
      ) return undefined;

      const timeout = setTimeout(async () => {
        try {
          await saveStudentResults(studentId, buildSaveAllPayload(studentId));
        } catch (error) {
          setErrorMsg(`Instant save failed. Your local draft is preserved. ${error.message}`);
        }
      }, 800);
      return () => clearTimeout(timeout);
    }, [results, caScores, overall, subjects, selectedStudent, teacherData, selectedTerm, selectedDraftKey, hydratedStudentKey, serverLoadedStudentKey]);

    const activeReportType = getClassReportType(teacherData?.className);
    const isEarlyYearsReport = activeReportType !== 'secondary';

    const handleEarlyReportChange = (studentId, section, field, value) => {
      setOverall(prev => {
        const current = prev[studentId] || {};
        const reportData = current.reportData || {};
        return {
          ...prev,
          [studentId]: {
            ...current,
            reportData: {
              ...reportData,
              [section]: {
                ...(reportData[section] || {}),
                [field]: value
              }
            }
          }
        };
      });
      setHasChanged(prev => ({ ...prev, [studentId]: true }));
    };

    // Term selection before entering main page
    if (!selectedTerm) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="bg-card border border-border rounded-xl shadow-lg p-8 w-full max-w-md text-center">
                    <h2 className="font-heading text-2xl font-bold text-primary mb-4">Select Term</h2>
                    <select
                        className="w-full border rounded-lg px-3 py-2 mb-6 focus:outline-none focus:ring"
                        value={selectedTerm}
                        onChange={e => setSelectedTerm(e.target.value)}
                    >
                        <option value="">Choose a term</option>
                        {terms.map(term => (
                            <option key={term.value} value={term.value}>{term.label}</option>
                        ))}
                    </select>
                    <Button
                        variant="default"
                        disabled={!selectedTerm}
                        onClick={() => {}}
                        className="w-full"
                    >
                        <Icon name="ArrowRight" size={16} className="mr-2" />
                        Proceed
                    </Button>
                </div>
            </div>
        );
    }

    // Confirmation Modal Component
    const ConfirmationModal = ({ show, onConfirm, onCancel, message, loading }) => {
      if (!show) return null;
      return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full border border-gray-200">
            <div className="mb-4 text-center text-lg font-semibold">{message}</div>
            <div className="flex justify-center gap-4">
              <Button variant="secondary" onClick={onCancel} disabled={loading}>
                Cancel
              </Button>
              <Button variant="primary" onClick={onConfirm} disabled={loading}>
                {loading ? <TbFidgetSpinner className="animate-spin mr-2 inline" /> : null}
                Confirm
              </Button>
            </div>
          </div>
        </div>
      );
    };

    // If a student is selected, show the result entry page for that student
    if (selectedStudent) {
        const studentId = selectedStudent._id;
        const isPushed = pushedMap[studentId];
        const isChanged = hasChanged[studentId];
        return (
            <main className="pt-20 pb-10 bg-background min-h-screen">
                <div className="max-w-3xl mx-auto px-2 sm:px-4">
                    <Button variant="outline" onClick={() => setSelectedStudent(null)} className="mb-4">
                        <Icon name="ArrowLeft" size={16} className="mr-2" />
                        Back to Student List
                    </Button>
                    <h2 className="font-heading text-2xl font-bold text-primary mb-2">
                        Enter Result for {selectedStudent.name}
                        {isPushed && !isChanged ? (
                          <span className="mt-2 ml-0 inline-flex max-w-full items-center gap-1 rounded-full border border-green-300 bg-green-50 px-3 py-1 text-xs font-semibold text-green-700 sm:ml-3" role="status" aria-label="Result successfully pushed">
                            <Icon name="CheckCircle" size={14} /> Pushed
                          </span>
                        ) : isPushed && isChanged ? (
                          <span className="mt-2 ml-0 inline-flex max-w-full items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800 sm:ml-3" role="status" aria-label="Result has unpublished changes">
                            <Icon name="AlertCircle" size={14} /> Changes not pushed
                          </span>
                        ) : null}
                    </h2>
                    <div className="bg-card border border-border rounded-xl shadow-lg p-6">
                        {(successMsg || errorMsg) && (
                          <div
                            className={`mb-4 px-4 py-2 rounded-lg font-medium text-center transition-all ${
                              successMsg
                                ? 'bg-green-100 text-green-700 border border-green-300'
                                : 'bg-red-100 text-red-700 border border-red-300'
                            }`}
                          >
                            {successMsg || errorMsg}
                            <button
                              className="ml-2 text-xs text-gray-500 hover:text-gray-700"
                              onClick={() => {
                                setSuccessMsg('');
                                setErrorMsg('');
                              }}
                              aria-label="Dismiss"
                            >
                              &times;
                            </button>
                          </div>
                        )}
                        <form
                            onSubmit={e => {
                                e.preventDefault();
                                setPendingIndividualPushId(selectedStudent._id);
                                setShowIndividualPushConfirm(true);
                            }}
                        >
                            {isEarlyYearsReport ? (
                              <div className="space-y-6 mb-6">
                                {activeReportType === 'foundation' ? (
                                  <section className="overflow-hidden rounded-xl border border-border">
                                    <div className="bg-primary/10 px-4 py-3">
                                      <h3 className="font-heading font-bold text-primary">Foundation Termly Academic Report</h3>
                                      <p className="mt-1 text-xs text-muted-foreground">Rate each skill using the school's A–D performance key.</p>
                                    </div>
                                    <div className="overflow-x-auto">
                                      <table className="w-full text-sm">
                                        <thead className="bg-muted">
                                          <tr>
                                            <th className="px-3 py-2 text-left">Academic Performance (Using Answer Key)</th>
                                            <th className="w-56 px-3 py-2 text-left">Total Score Using Answer Key</th>
                                          </tr>
                                        </thead>
                                        <tbody>
                                          {FOUNDATION_GROUPS.map(group => (
                                            <React.Fragment key={group.title}>
                                              <tr className="bg-muted/60">
                                                <td colSpan="2" className="px-3 py-2 font-bold">{group.title}</td>
                                              </tr>
                                              {group.items.map(item => (
                                                <tr key={item} className="border-t border-border">
                                                  <td className="px-3 py-2">{item}</td>
                                                  <td className="px-3 py-2">
                                                    <select
                                                      className="w-full rounded-lg border border-border bg-background px-3 py-2"
                                                      value={overall?.[selectedStudent._id]?.reportData?.foundationPerformance?.[item] || ''}
                                                      onChange={e => handleEarlyReportChange(selectedStudent._id, 'foundationPerformance', item, e.target.value)}
                                                    >
                                                      <option value="">Select rating</option>
                                                      <option value="A">A</option>
                                                      <option value="B">B</option>
                                                      <option value="C">C - GOOD</option>
                                                      <option value="D">D - CAN DO BETTER</option>
                                                    </select>
                                                  </td>
                                                </tr>
                                              ))}
                                            </React.Fragment>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                    <div className="border-t border-border p-3 text-xs text-muted-foreground">
                                      Performance key: A · B · C (Good) · D (Can do better).
                                    </div>
                                  </section>
                                ) : activeReportType === 'pre-foundation' ? (
                                  <section className="overflow-hidden rounded-xl border border-border">
                                    <div className="bg-primary/10 px-4 py-3">
                                      <h3 className="font-heading font-bold text-primary">Pre-Foundation Termly Academic Report</h3>
                                      <p className="text-xs text-muted-foreground mt-1">Rate each skill using the school's A–D performance key.</p>
                                    </div>
                                    <div className="overflow-x-auto">
                                      <table className="w-full text-sm">
                                        <thead className="bg-muted">
                                          <tr><th className="px-3 py-2 text-left">Academic Performance</th><th className="px-3 py-2 text-left w-56">Total Score Using Answer Key</th></tr>
                                        </thead>
                                        <tbody>
                                          {PRE_FOUNDATION_GROUPS.map(group => (
                                            <React.Fragment key={group.title}>
                                              <tr className="bg-muted/60"><td colSpan="2" className="px-3 py-2 font-bold">{group.title}</td></tr>
                                              {group.items.map(item => (
                                                <tr key={item} className="border-t border-border">
                                                  <td className="px-3 py-2">{item}</td>
                                                  <td className="px-3 py-2">
                                                    <select
                                                      className="w-full rounded-lg border border-border bg-background px-3 py-2"
                                                      value={overall?.[selectedStudent._id]?.reportData?.performance?.[item] || ''}
                                                      onChange={e => handleEarlyReportChange(selectedStudent._id, 'performance', item, e.target.value)}
                                                    >
                                                      <option value="">Select rating</option>
                                                      <option value="A">A</option>
                                                      <option value="B">B</option>
                                                      <option value="C">C - GOOD</option>
                                                      <option value="D">D - CAN DO BETTER</option>
                                                    </select>
                                                  </td>
                                                </tr>
                                              ))}
                                            </React.Fragment>
                                          ))}
                                        </tbody>
                                      </table>
                                    </div>
                                    <div className="border-t border-border p-3 text-xs text-muted-foreground">
                                      Performance key: A · B · C (Good) · D (Can do better)
                                    </div>
                                  </section>
                                ) : (
                                  <>
                                    <section className="overflow-hidden rounded-xl border border-border">
                                      <div className="bg-primary/10 px-4 py-3">
                                        <h3 className="font-heading font-bold text-primary">
                                          {activeReportType === 'grade' ? 'Grade Class Academic Report' : 'Kindergarten Academic Report'}
                                        </h3>
                                        <p className="text-xs text-muted-foreground mt-1">1st CA (20%) + 2nd CA (20%) + Exam (60%) = Total (100%).</p>
                                      </div>
                                      <div className="overflow-x-auto">
                                        <table className="w-full min-w-[760px] text-sm">
                                          <thead className="bg-muted">
                                            <tr>
                                              <th className="px-3 py-2 text-left">Subject</th>
                                              <th className="px-3 py-2 text-center">1st CA<br/>(20%)</th>
                                              <th className="px-3 py-2 text-center">2nd CA<br/>(20%)</th>
                                              <th className="px-3 py-2 text-center">Exam<br/>(60%)</th>
                                              <th className="px-3 py-2 text-center">Total<br/>(100%)</th>
                                              <th className="px-3 py-2 text-center">Grade</th>
                                            </tr>
                                          </thead>
                                          <tbody>
                                            {KINDERGARTEN_SUBJECTS.map(subject => {
                                              const row = overall?.[selectedStudent._id]?.reportData?.academic?.[subject] || {};
                                              const ca1 = Number(row.ca1 || 0);
                                              const ca2 = Number(row.ca2 || 0);
                                              const exam = Number(row.exam || 0);
                                              const total = ca1 + ca2 + exam;
                                              return (
                                                <tr key={subject} className="border-t border-border hover:bg-muted/30">
                                                  <td className="px-3 py-2 font-medium">{subject}</td>
                                                  {['ca1', 'ca2', 'exam'].map((field, index) => (
                                                    <td key={field} className="px-2 py-2">
                                                      <input
                                                        type="number"
                                                        min="0"
                                                        max={[20, 20, 60][index]}
                                                        className="w-20 rounded-lg border border-border bg-background px-2 py-1.5 text-center"
                                                        value={row[field] ?? ''}
                                                        onChange={e => handleEarlyReportChange(selectedStudent._id, 'academic', subject, {
                                                          ...row,
                                                          [field]: e.target.value,
                                                          total: (
                                                            Number(field === 'ca1' ? e.target.value : row.ca1 || 0) +
                                                            Number(field === 'ca2' ? e.target.value : row.ca2 || 0) +
                                                            Number(field === 'exam' ? e.target.value : row.exam || 0)
                                                          )
                                                        })}
                                                      />
                                                    </td>
                                                  ))}
                                                  <td className="px-3 py-2 text-center font-bold text-primary">{total}</td>
                                                  <td className="px-2 py-2">
                                                    <select
                                                      className="w-24 rounded-lg border border-border bg-background px-2 py-1.5"
                                                      value={row.grade || ''}
                                                      onChange={e => handleEarlyReportChange(selectedStudent._id, 'academic', subject, { ...row, grade: e.target.value })}
                                                    >
                                                      <option value="">Grade</option>
                                                      <option value="E+">E+</option><option value="E">E</option><option value="V.G">V.G</option>
                                                      <option value="S">S</option><option value="P">P</option><option value="F">F</option>
                                                    </select>
                                                  </td>
                                                </tr>
                                              );
                                            })}
                                            <tr className="border-t-2 border-border bg-muted font-bold">
                                              <td className="px-3 py-2">OVERALL TOTAL</td>
                                              <td colSpan="3" className="px-3 py-2 text-right">Total Score</td>
                                              <td className="px-3 py-2 text-center">
                                                {KINDERGARTEN_SUBJECTS.reduce((sum, subject) => {
                                                  const row = overall?.[selectedStudent._id]?.reportData?.academic?.[subject] || {};
                                                  return sum + Number(row.ca1 || 0) + Number(row.ca2 || 0) + Number(row.exam || 0);
                                                }, 0)}
                                              </td>
                                              <td></td>
                                            </tr>
                                          </tbody>
                                        </table>
                                      </div>
                                      <p className="px-3 py-2 text-xs text-muted-foreground border-t border-border">Grading key: E+ 90–100 Exceptional · E 80–89 Excellent · V.G 70–79 Very Good · S 60–69 Satisfactory · P 50–59 Poor · F below 50 Failing.</p>
                                    </section>

                                    <section className="overflow-hidden rounded-xl border border-border">
                                      <div className="bg-primary/10 px-4 py-3">
                                        <h3 className="font-heading font-bold text-primary text-center uppercase tracking-wide">Remarks</h3>
                                        <p className="mt-1 text-center text-xs text-muted-foreground">Complete the report summary fields shown on the official Grade and Kindergarten report sheet.</p>
                                      </div>
                                      <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
                                        {[
                                          { key: 'classAverage', label: 'Class Average' },
                                          { key: 'pupilAverage', label: "Pupil’s Average" },
                                          { key: 'pupilCumulativeAverage', label: "Pupil’s Cumulative Average" },
                                          { key: 'scoreKey', label: 'Score Key' }
                                        ].map(field => (
                                          <label key={field.key} className="block text-sm font-medium text-foreground">
                                            {field.label}
                                            <input
                                              type="text"
                                              className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2"
                                              value={overall?.[selectedStudent._id]?.reportData?.summary?.[field.key] ?? ''}
                                              onChange={e => handleEarlyReportChange(selectedStudent._id, 'summary', field.key, e.target.value)}
                                              placeholder={`Enter ${field.label.toLowerCase()}`}
                                            />
                                          </label>
                                        ))}
                                      </div>
                                    </section>

                                    <section className="overflow-hidden rounded-xl border border-border">
                                      <div className="bg-primary/10 px-4 py-3">
                                        <h3 className="font-heading font-bold text-primary">Non-Academic Report — Classroom / Behavioral Traits</h3>
                                        <p className="text-xs text-muted-foreground mt-1">Rate each trait from 1 (Poor) to 5 (Excellent).</p>
                                      </div>
                                      <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                          <thead className="bg-muted"><tr><th className="px-3 py-2 text-left">Trait</th><th className="px-3 py-2 text-left w-48">Total Score</th></tr></thead>
                                          <tbody>
                                            {KINDERGARTEN_DEVELOPMENT.map(item => (
                                              <tr key={item} className="border-t border-border">
                                                <td className="px-3 py-2">{item}</td>
                                                <td className="px-3 py-2">
                                                  <select className="w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.reportData?.development?.[item] || ''} onChange={e => handleEarlyReportChange(selectedStudent._id, 'development', item, e.target.value)}>
                                                    <option value="">Select score</option>
                                                    <option value="1">1 - Poor</option><option value="2">2 - Fair</option><option value="3">3 - Good</option><option value="4">4 - Very Good</option><option value="5">5 - Excellent</option>
                                                  </select>
                                                </td>
                                              </tr>
                                            ))}
                                          </tbody>
                                        </table>
                                      </div>
                                    </section>

                                    <section className="overflow-hidden rounded-xl border border-border">
                                      <div className="bg-primary/10 px-4 py-3"><h3 className="font-heading font-bold text-primary">Learning Performance</h3></div>
                                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3">
                                        {KINDERGARTEN_LEARNING.map(item => (
                                          <label key={item} className="flex items-center justify-between gap-3 rounded-lg border border-border p-3 text-sm">
                                            <span>{item}</span>
                                            <select className="rounded-lg border border-border bg-background px-2 py-1.5" value={overall?.[selectedStudent._id]?.reportData?.learning?.[item] || ''} onChange={e => handleEarlyReportChange(selectedStudent._id, 'learning', item, e.target.value)}>
                                              <option value="">Score</option>
                                              <option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
                                            </select>
                                          </label>
                                        ))}
                                      </div>
                                      <div className="border-t border-border p-3">
                                        <label className="block text-sm font-semibold mb-1">Overall Performance</label>
                                        <select className="w-full sm:w-64 rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.reportData?.summary?.overallPerformance || ''} onChange={e => handleEarlyReportChange(selectedStudent._id, 'summary', 'overallPerformance', e.target.value)}>
                                          <option value="">Select overall performance</option>
                                          <option value="1">1 - Poor</option><option value="2">2 - Fair</option><option value="3">3 - Good</option><option value="4">4 - Very Good</option><option value="5">5 - Excellent</option>
                                        </select>
                                      </div>
                                    </section>
                                  </>
                                )}

                                <section className="rounded-xl border border-border p-4">
                                  <h3 className="font-heading font-bold text-primary mb-3">Attendance & Teacher Comments</h3>
                                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <label className="text-sm">Academic Session<input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.academicYear || ''} onChange={e => handleOverallChange(selectedStudent._id, 'academicYear', e.target.value)} placeholder="2025/2026"/></label>
                                    <label className="text-sm">School Opened<input type="number" min="0" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.schoolOpened ?? ''} onChange={e => handleOverallChange(selectedStudent._id, 'schoolOpened', e.target.value)}/></label>
                                    <label className="text-sm">Days Present<input type="number" min="0" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.present ?? ''} onChange={e => handleOverallChange(selectedStudent._id, 'present', e.target.value)}/></label>
                                    <label className="text-sm">Days Absent<input type="number" min="0" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.absent ?? ''} onChange={e => handleOverallChange(selectedStudent._id, 'absent', e.target.value)}/></label>
                                    <label className="text-sm sm:col-span-2">Next Term Begins<input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.nextTerm || ''} onChange={e => handleOverallChange(selectedStudent._id, 'nextTerm', e.target.value)}/></label>
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                                    <label className="text-sm">Class Teacher's Comment<textarea rows="3" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.teacherComment || ''} onChange={e => handleOverallChange(selectedStudent._id, 'teacherComment', e.target.value)}/></label>
                                    <label className="text-sm">Head Teacher's Comment<textarea rows="3" className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.headTeacherRemark || ''} onChange={e => handleOverallChange(selectedStudent._id, 'headTeacherRemark', e.target.value)}/></label>
                                    <label className="text-sm">Signature / Date<input className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2" value={overall?.[selectedStudent._id]?.signatureDate || ''} onChange={e => handleOverallChange(selectedStudent._id, 'signatureDate', e.target.value)}/></label>
                                  </div>
                                </section>
                              </div>
                            ) : (
                            <>
                            <div className="overflow-x-auto">
                              <table className="min-w-full border-collapse mb-6">
                                <thead>
                                  <tr>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">Subject</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">Project (10%)</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">1st C.A.T (20%)</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">2nd C.A.T (20%)</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">Exam (50%)</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">Total (100%)</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">Max Score</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">Min Score</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">Grade</th>
                                    <th className="px-2 py-2 text-left font-semibold text-muted-foreground">Remark</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {subjects.map(subject => {
                                    // Calculate total automatically
                                    const project = Number(results?.[selectedStudent._id]?.[`${subject}_project`] || 0);
                                    const cat1 = Number(results?.[selectedStudent._id]?.[`${subject}_cat1`] || 0);
                                    const cat2 = Number(results?.[selectedStudent._id]?.[`${subject}_cat2`] || 0);
                                    const exam = Number(results?.[selectedStudent._id]?.[`${subject}_exam`] || 0);
                                    const total = project + cat1 + cat2 + exam;

                                    return (
                                      <tr key={subject}>
                                        <td className="px-2 py-2">{subject}</td>
                                        <td className="px-2 py-2">
                                          <input
                                            type="text"
                                            className="w-16 border rounded-lg px-2 py-1"
                                            value={results?.[selectedStudent._id]?.[`${subject}_project`] || ''}
                                            onChange={e => handleResultChange(selectedStudent._id, `${subject}_project`, e.target.value)}
                                            placeholder="Project"
                                          />
                                        </td>
                                        <td className="px-2 py-2">
                                          <input
                                            type="text"
                                            className="w-16 border rounded-lg px-2 py-1"
                                            value={results?.[selectedStudent._id]?.[`${subject}_cat1`] || ''}
                                            onChange={e => handleResultChange(selectedStudent._id, `${subject}_cat1`, e.target.value)}
                                            placeholder="1st C.A.T"
                                          />
                                        </td>
                                        <td className="px-2 py-2">
                                          <input
                                            type="text"
                                            className="w-16 border rounded-lg px-2 py-1"
                                            value={results?.[selectedStudent._id]?.[`${subject}_cat2`] || ''}
                                            onChange={e => handleResultChange(selectedStudent._id, `${subject}_cat2`, e.target.value)}
                                            placeholder="2nd C.A.T"
                                          />
                                        </td>
                                        <td className="px-2 py-2">
                                          <input
                                            type="text"
                                            className="w-16 border rounded-lg px-2 py-1"
                                            value={results?.[selectedStudent._id]?.[`${subject}_exam`] || ''}
                                            onChange={e => handleResultChange(selectedStudent._id, `${subject}_exam`, e.target.value)}
                                            placeholder="Exam"
                                          />
                                        </td>
                                        <td className="px-2 py-2 font-bold text-primary">
                                          {total}
                                        </td>
                                        <td className="px-2 py-2">
                                          <input
                                            type="text"
                                            className="w-16 border rounded-lg px-2 py-1"
                                            value={results?.[selectedStudent._id]?.[`${subject}_maxScore`] || ''}
                                            onChange={e => handleResultChange(selectedStudent._id, `${subject}_maxScore`, e.target.value)}
                                            placeholder="Max"
                                          />
                                        </td>
                                        <td className="px-2 py-2">
                                          <input
                                            type="text"
                                            className="w-16 border rounded-lg px-2 py-1"
                                            value={results?.[selectedStudent._id]?.[`${subject}_minScore`] || ''}
                                            onChange={e => handleResultChange(selectedStudent._id, `${subject}_minScore`, e.target.value)}
                                            placeholder="Min"
                                          />
                                        </td>
                                        <td className="px-2 py-2">
                                          <input
                                            type="text"
                                            className="w-16 border rounded-lg px-2 py-1"
                                            value={results?.[selectedStudent._id]?.[`${subject}_grade`] || ''}
                                            onChange={e => handleResultChange(selectedStudent._id, `${subject}_grade`, e.target.value)}
                                            placeholder="Grade"
                                          />
                                        </td>
                                        <td className="px-2 py-2">
                                          <input
                                            type="text"
                                            className="w-24 border rounded-lg px-2 py-1"
                                            value={results?.[selectedStudent._id]?.[`${subject}_remark`] || ''}
                                            onChange={e => handleResultChange(selectedStudent._id, `${subject}_remark`, e.target.value)}
                                            placeholder="Remark"
                                          />
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                            </div>
                            {/* Subject Tray (Add/Remove Subjects) */}
                            <div className="mb-6">
                              <h4 className="font-semibold mb-2">Subjects</h4>
                              <div className="flex flex-wrap gap-2 mb-2">
                                {subjects.map(subject => (
                                  <span key={subject} className="flex items-center bg-gray-100 border border-gray-300 rounded px-3 py-1 text-sm font-medium">
                                    {subject}
                                    <button
                                      type="button"
                                      className="ml-2 text-red-500 hover:text-red-700"
                                      onClick={() => handleRemoveSubject(subject)}
                                      title="Remove subject"
                                    >
                                      &times;
                                    </button>
                                  </span>
                                ))}
                              </div>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  className="border rounded px-2 py-1 w-40"
                                  value={newSubject}
                                  onChange={e => setNewSubject(e.target.value)}
                                  placeholder="Add subject"
                                />
                                <Button
                                  variant="default"
                                  type="button"
                                  onClick={handleAddSubject}
                                  disabled={!newSubject.trim()}
                                >
                                  Add
                                </Button>
                              </div>
                            </div>

                            {/* Key Rating Section - Responsive & Professional */}
                            <div className="mb-4">
                              <h4 className="font-semibold mb-2">Key Rating</h4>
                              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                                {[
                                  'handwriting', 'punctuality', 'initiative', 'obedience', 'honesty',
                                  'neatness', 'attentiveness', 'respect', 'attitude', 'creativity'
                                ].map(key => (
                                  <div key={key} className="flex flex-col items-start bg-gray-50 border border-gray-200 rounded-lg p-2">
                                    <label className="text-sm font-medium capitalize mb-1">{key}</label>
                                    <select
                                      className="border rounded px-2 py-1 w-full"
                                      value={overall?.[selectedStudent._id]?.[key] || ''}
                                      onChange={e => handleOverallChange(selectedStudent._id, key, e.target.value)}
                                    >
                                      <option value="">Not marked</option>
                                      <option value="5">5-Excellent</option>
                                      <option value="4">4-Very Good</option>
                                      <option value="3">3-Satisfactory</option>
                                      <option value="2">2-Poor</option>
                                      <option value="1">1-Very Poor</option>
                                    </select>
                                  </div>
                                ))}
                              </div>
                              <div className="flex flex-wrap gap-2 mt-2 text-xs text-muted-foreground">
                                <span>5-EXCELLENT</span>
                                <span>4-VERY GOOD</span>
                                <span>3-SATISFACTORY</span>
                                <span>2-POOR</span>
                                <span>1-VERY POOR</span>
                              </div>
                            </div>

                            {/* Teacher's Comment, Signature, Head Teacher's Remark */}
                            <div className="mb-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                              <div>
                                <label className="font-semibold">Form Teacher's Comment:</label>
                                <textarea
                                  className="border rounded px-2 py-1 w-full"
                                  rows={2}
                                  value={overall?.[selectedStudent._id]?.teacherComment || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'teacherComment', e.target.value)}
                                  placeholder="Comment"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">Signature & Date:</label>
                                <input
                                  type="text"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.signatureDate || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'signatureDate', e.target.value)}
                                  placeholder="Signature & Date"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">Head Teacher's Remark:</label>
                                <textarea
                                    className="border rounded px-2 py-1 w-full"
                                    rows={2}
                                    value={overall?.[selectedStudent._id]?.headTeacherRemark || ''}
                                    onChange={e => handleOverallChange(selectedStudent._id, 'headTeacherRemark', e.target.value)}
                                    placeholder="Head Teacher's Remark"
                                />
                              </div>
                            </div>
                            <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                              <div>
                                <label className="font-semibold">Academic Session</label>
                                <input
                                  type="text"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.academicYear || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'academicYear', e.target.value)}
                                  placeholder="Academic Session"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">No. of Times School Opened:</label>
                                <input
                                  type="number"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.schoolOpened || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'schoolOpened', e.target.value)}
                                  placeholder="School Opened"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">No. of Time Present:</label>
                                <input
                                  type="number"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.present || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'present', e.target.value)}
                                  placeholder="Present"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">No. of Time Absent:</label>
                                <input
  type="number"
  className="border rounded px-2 py-1 w-full"
  value={overall?.[selectedStudent._id]?.absent ?? ''}
  onChange={e => handleOverallChange(selectedStudent._id, 'absent', e.target.value)}
  placeholder="Absent"
/>
                              </div>
                              <div>
                                <label className="font-semibold">Total Score:</label>
                                <input
                                  type="number"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.totalScore || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'totalScore', e.target.value)}
                                  placeholder="Total Score"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">Project Defence:</label>
                                <input
                                  type="text"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.projectDefence || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'projectDefence', e.target.value)}
                                  placeholder="Project Defence"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">Over-all Score:</label>
                                <input
                                  type="number"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.overallScore || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'overallScore', e.target.value)}
                                  placeholder="Over-all Score"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">Average:</label>
                                <input
                                  type="number"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.average || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'average', e.target.value)}
                                  placeholder="Average"
                                />
                              </div>
                              <div>
                                <label className="font-semibold">Next Term Begins:</label>
                                <input
                                  type="text"
                                  className="border rounded px-2 py-1 w-full"
                                  value={overall?.[selectedStudent._id]?.nextTerm || ''}
                                  onChange={e => handleOverallChange(selectedStudent._id, 'nextTerm', e.target.value)}
                                  placeholder="Next Term Begins"
                                />
                              </div>
                            </div>
                            </>
                            )}
                            <div className="flex gap-4 mt-4">
                                {/* 2. In your Save button handler, replace the payload logic with this: */}
                                <Button
                                  variant="secondary"
                                  type="button"
                                  disabled={isPushed && !isChanged}
                                  className="w-full"
                                  onClick={async () => {
                                    setSuccessMsg('');
                                    setErrorMsg('');
                                    setIsSubmitting(true);
                                    try {
                                      await saveStudentResults(
                                        selectedStudent._id,
                                        buildSaveAllPayload(selectedStudent._id)
                                      );
                                      setSuccessMsg('All results saved to backend.');
                                    } catch (error) {
                                      setErrorMsg(`Failed to save result. ${error.message}`);
                                    } finally {
                                      setIsSubmitting(false);
                                    }
                                  }}
                                >
                                  <Icon name="Save" size={16} className="mr-2" />
                                  {isPushed && !isChanged ? "Saved (Pushed)" : "Save"}
                                </Button>
                                <Button
                                    variant="primary"
                                    type="submit"
                                    disabled={isPushed && !isChanged}
                                    className="w-full"
                                >
                                  {isSubmitting ? (
                                    <>
                                      <TbFidgetSpinner className="animate-spin mr-2" />
                                      Saving...
                                    </>
                                  ) : (
                                    <>
                                      <Icon name="Send" size={16} className="mr-2" />
                                      {isPushed && !isChanged ? "Pushed" : "Save & Push Result"}
                                    </>
                                  )}
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
                <ConfirmationModal
                  show={showIndividualPushConfirm}
                  loading={isSubmitting}
                  message="Are you sure you want to push this student's result?"
                  onCancel={() => {
                    setShowIndividualPushConfirm(false);
                    setPendingIndividualPushId(null);
                  }}
                  onConfirm={async () => {
                    setShowIndividualPushConfirm(false);
                    if (pendingIndividualPushId) {
                      await handlePushIndividualResult(pendingIndividualPushId);
                      setPendingIndividualPushId(null);
                    }
                  }}
                />
            </main>
        );
    }

    // Otherwise, show the student list
    const allPushed = students.length > 0 && students.every(student => pushedMap[student._id] === true && !hasChanged[student._id]);
    const hasAnyEmptyStudent = getStudentsWithEmptyResults().length > 0;

    return (
        <>
            <RoleBasedHeader
                userRole="teacher"
                userName={teacherData?.name || 'Teacher'}
                isCollapsed={false}
            />
            <main className="pt-20 pb-10 bg-background min-h-screen">
                <div className="max-w-5xl mx-auto px-2 sm:px-4">
                    <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="font-heading text-3xl font-bold text-primary mb-2">
                                Result Portal - {terms.find(t => t.value === selectedTerm)?.label}
                            </h1>
                            <p className="text-muted-foreground text-lg">
                                Click a student to enter their result.
                            </p>
                        </div>
                        <Button
                          variant="primary"
                          className="w-full sm:w-auto"
                          disabled={
                            isSubmitting ||
                            students.length === 0 ||
                            allPushed ||
                            hasAnyEmptyStudent
                          }
                          onClick={() => setShowGeneralPushConfirm(true)}
                        >
                          {isSubmitting ? (
                            <>
                              <TbFidgetSpinner className="animate-spin mr-2" />
                              Pushing All...
                            </>
                          ) : allPushed ? (
                            <>
                              <Icon name="CheckCircle" size={16} className="mr-2" />
                              All Pushed
                            </>
                          ) : hasAnyEmptyStudent ? (
                            <>
                              <Icon name="AlertCircle" size={16} className="mr-2" />
                              Complete All Results First
                            </>
                          ) : (
                            <>
                              <Icon name="Send" size={16} className="mr-2" />
                              Push All Results
                            </>
                          )}
                        </Button>
                    </div>
                    {isLoadingStudents ? (
                        <div className="flex flex-col items-center justify-center py-12">
                            <TbFidgetSpinner className="animate-spin text-5xl text-primary mb-2" />
                            <span className="text-primary font-medium">Loading students...</span>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {students.map(student => (
                                <div
                                    key={student._id}
                                    className="bg-card border border-border rounded-lg shadow p-4 flex flex-col items-center cursor-pointer hover:bg-primary/10 transition"
                                    onClick={() => setSelectedStudent(student)}
                                >
                                    <span className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-xl font-bold text-white border-2 border-primary shadow mb-2">
                                        {student.name ? student.name.charAt(0).toUpperCase() : "S"}
                                    </span>
                                    <span className="font-body font-medium text-foreground">{student.name}</span>
                                    <span className="text-xs text-muted-foreground">{student.className}</span>
                                    {pushedMap[student._id] === true && !hasChanged[student._id] ? (
                                      <span className="mt-2 inline-flex max-w-full items-center justify-center gap-1 rounded-full border border-green-300 bg-green-50 px-3 py-1 text-center text-xs font-semibold text-green-700" role="status" aria-label="Result successfully pushed">
                                        <Icon name="CheckCircle" size={14} /> Pushed
                                      </span>
                                    ) : pushedMap[student._id] === true && hasChanged[student._id] ? (
                                      <span className="mt-2 inline-flex max-w-full items-center justify-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-center text-xs font-semibold text-amber-800" role="status" aria-label="Result has unpublished changes">
                                        <Icon name="AlertCircle" size={14} /> Changes not pushed
                                      </span>
                                    ) : null}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </main>
            {(successMsg || errorMsg) && (
              <div
                className={`fixed bottom-6 left-1/2 transform -translate-x-1/2 px-4 py-2 rounded-lg font-medium text-center shadow-lg z-50 transition-all ${
                  successMsg
                    ? 'bg-green-100 text-green-700 border border-green-300'
                    : 'bg-red-100 text-red-700 border border-red-300'
                }`}
                style={{ minWidth: '280px', maxWidth: '90vw' }}
              >
                {successMsg || errorMsg}
                <button
                  className="ml-2 text-xs text-gray-500 hover:text-gray-700"
                  onClick={() => {
                    setSuccessMsg('');
                    setErrorMsg('');
                  }}
                  aria-label="Dismiss"
                >
                  &times;
                </button>
              </div>
            )}
            <ConfirmationModal
              show={showGeneralPushConfirm}
              loading={isSubmitting}
              message="Are you sure you want to push results for all students in this class?"
              onCancel={() => setShowGeneralPushConfirm(false)}
              onConfirm={async () => {
                setShowGeneralPushConfirm(false);
                await handleSubmitResults();
              }}
            />
        </>
    );
};

export default ResultPortal;