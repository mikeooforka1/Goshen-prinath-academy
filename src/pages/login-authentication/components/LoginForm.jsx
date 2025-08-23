import React, { useState } from 'react';

const terms = [
  { value: 'first', label: 'First Term' },
  { value: 'second', label: 'Second Term' },
  { value: 'third', label: 'Third Term' }
];

const roles = [
  { value: 'student', label: 'Student' },
  { value: 'teacher', label: 'Teacher' }
];

const LoginForm = ({ onLogin, isLoading }) => {
  const [term, setTerm] = useState('');
  const [className, setClassName] = useState('');
  const [role, setRole] = useState('');
  const [token, setToken] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin({ term, className, role, password: token });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium mb-1">Term</label>
        <select
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
          value={term}
          onChange={e => setTerm(e.target.value)}
          required
        >
          <option value="">Select Term</option>
          {terms.map(t => (
            <option key={t.value} value={t.value}>{t.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Class</label>
        <input
          type="text"
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
          placeholder="Enter class (e.g. SS1, JSS2)"
          value={className}
          onChange={e => setClassName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Role</label>
        <select
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
          value={role}
          onChange={e => setRole(e.target.value)}
          required
        >
          <option value="">Select Role</option>
          {roles.map(r => (
            <option key={r.value} value={r.value}>{r.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium mb-1">Password/Token</label>
        <input
          type="password"
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring"
          placeholder="Enter your password or token"
          value={token}
          onChange={e => setToken(e.target.value)}
          required
        />
      </div>
      <button
        type="submit"
        className="w-full bg-primary text-white font-semibold py-2 rounded-lg shadow hover:bg-primary-dark transition"
        disabled={isLoading}
      >
        {isLoading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};

export default LoginForm;