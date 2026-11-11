import React, { useState, useRef, useEffect } from 'react';

const roles = [
  { value: 'student', label: 'Student' },
  { value: 'teacher', label: 'Teacher' },
  { value: 'admin', label: 'Admin' }
];

const classes = [
  'JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'
];
const sections = ['A', 'B', 'C'];

const additionalClasses = [
  'foundation 1',
  'foundation 2',
  'Foundation 3 Champions',
  'Foundation 3 Super stars',
  'Grade 1 Champions',
  'Grade 1 Super Stars',
  'Grade 2 champions',
  'Grade 2 super stars',
  'Grade 3 Champions',
  'Grade 3 super stars',
  'Grade 4',
  'Grade 5',
  'Kindergarten champions',
  'Kindergarten superstars',
];

const classOptions = [];
classes.forEach(cls => {
  // Base class option (e.g., JSS1)
  classOptions.push({ value: cls, label: cls });
  // Arm/Section options (e.g., JSS1 A, JSS1 B, JSS1 C)
  sections.forEach(sec => {
    classOptions.push({ value: `${cls}${sec}`, label: `${cls} ${sec}` });
  });
});

additionalClasses.forEach(cls => {
  classOptions.push({ value: cls, label: cls });
});

const Spinner = () => (
  <svg className="animate-spin h-5 w-5 inline-block mr-2 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"></path>
  </svg>
);

const LoginForm = ({ onLogin, isLoading }) => {
  const [className, setClassName] = useState('');
  const [role, setRole] = useState('');
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [classSearch, setClassSearch] = useState('');
  const searchInputRef = useRef(null);
  const dropdownRef = useRef(null);

  // Fast and robust filtering
  const filteredClassOptions = classOptions.filter(opt =>
    opt.label.toLowerCase().includes(classSearch.toLowerCase().trim())
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpen]);

  const selectedOption = classOptions.find(opt => opt.value === className);

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanRole = typeof role === 'string' ? role.trim().toLowerCase() : '';
    const cleanClass = typeof className === 'string' ? className.trim() : '';
    const cleanToken = typeof token === 'string' ? token.trim() : '';

    if (!cleanRole || !cleanToken) return;
    if (cleanRole !== 'admin' && !cleanClass) return;

    if (typeof onLogin === 'function') {
      onLogin({
        className: cleanRole === 'admin' ? '' : cleanClass,
        role: cleanRole,
        token: cleanToken
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
      {/* 1. Select Class */}
      <div className="relative" ref={dropdownRef}>
        <label className="block text-sm font-medium mb-1">Class</label>
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="w-full border rounded-lg px-3 py-2 bg-white cursor-pointer flex items-center justify-between focus:outline-none focus:ring"
          tabIndex={0}
        >
          <span className={selectedOption ? "text-gray-900" : "text-gray-400"}>
            {selectedOption ? selectedOption.label : "Select Class"}
          </span>
          <svg className={`h-5 w-5 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>

        {isOpen && (
          <div className="absolute z-50 mt-1 w-full bg-white border rounded-lg shadow-lg overflow-hidden">
            {/* Search bar inside dropdown */}
            <div className="p-2 border-b bg-gray-50">
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search class..."
                className="w-full border rounded-md px-3 py-1.5 text-sm focus:outline-none focus:ring bg-white"
                value={classSearch}
                onChange={e => setClassSearch(e.target.value)}
                onClick={e => e.stopPropagation()}
                autoComplete="off"
              />
            </div>
            {/* Options list */}
            <div className="max-h-60 overflow-y-auto">
              <div
                onClick={() => {
                  setClassName('');
                  setClassSearch('');
                  setIsOpen(false);
                }}
                className="px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 cursor-pointer"
              >
                Select Class
              </div>
              {filteredClassOptions.length > 0 ? (
                filteredClassOptions.map(opt => (
                  <div
                    key={opt.value}
                    onClick={() => {
                      setClassName(opt.value);
                      setClassSearch('');
                      setIsOpen(false);
                    }}
                    className={`px-3 py-2 text-sm cursor-pointer hover:bg-blue-50 hover:text-blue-600 ${
                      className === opt.value ? 'bg-blue-50 font-medium text-blue-600' : 'text-gray-700'
                    }`}
                  >
                    {opt.label}
                  </div>
                ))
              ) : (
                <div className="px-3 py-3 text-sm text-gray-400 text-center">
                  No classes found
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 2. Select Role */}
      <div>
        <label className="block text-sm font-medium mb-1">Role</label>
        <select
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
          value={role}
          onChange={e => setRole(e.target.value)}
          required
          autoComplete="off"
        >
          <option value="">Select Role</option>
          {roles.map(r => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
      </div>

      {/* 3. Enter Token */}
      <div>
        <label className="block text-sm font-medium mb-1">Password/Token</label>
        <div className="relative">
          <input
            type={showToken ? "text" : "password"}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring pr-10"
            placeholder="Enter your password or token"
            value={token}
            onChange={e => setToken(e.target.value)}
            maxLength={100}
            autoComplete="new-password"
            autoCorrect="off"
            spellCheck="false"
            required
          />
          <span
            className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
            onClick={() => setShowToken(!showToken)}
            tabIndex={-1}
          >
            {showToken ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-.274.832-.642 1.624-1.104 2.354M15.362 17.362A9.958 9.958 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.956 9.956 0 012.54-4.362M9.88 9.88l4.24 4.24" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.477 0-8.268-2.943-9.542-7a9.956 9.956 0 012.54-4.362M6.634 6.634A9.958 9.958 0 0112 5c4.477 0 8.268 2.943 9.542 7-.274.832-.642 1.624-1.104 2.354M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            )}
          </span>
        </div>
      </div>

      <button
        type="submit"
        className="w-full bg-primary text-white font-semibold py-2 rounded-lg shadow hover:bg-primary-dark transition flex items-center justify-center disabled:opacity-50"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Spinner />
            Logging in...
          </>
        ) : (
          'Login'
        )}
      </button>
    </form>
  );
};

export default LoginForm;