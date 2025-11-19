import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResultsTable = ({ results, className = '' }) => {
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedResults = [...results]?.sort((a, b) => {
    let aValue = a?.[sortField];
    let bValue = b?.[sortField];

    if (sortField === 'date') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  // Group results by subject
  const groupedResults = {};
  sortedResults.forEach(result => {
    const baseSubject = result.subject.replace(' C/A', '');
    if (!groupedResults[baseSubject]) groupedResults[baseSubject] = {};
    if (result.subject.endsWith('C/A')) {
      groupedResults[baseSubject].ca = result;
    } else if (result.subject !== 'Overall') {
      groupedResults[baseSubject].exam = result;
    }
  });

  const getGradeColor = (percentage) => {
    if (percentage >= 90) return 'text-success';
    if (percentage >= 80) return 'text-primary';
    if (percentage >= 70) return 'text-warning';
    return 'text-error';
  };

  const getPerformanceCategory = (percentage) => {
    if (percentage >= 90) return 'Excellent';
    if (percentage >= 80) return 'Very Good';
    if (percentage >= 70) return 'Good';
    if (percentage >= 60) return 'Satisfactory';
    return 'Needs Improvement';
  };

  const SortButton = ({ field, children }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center space-x-1 text-left font-body text-sm font-medium text-foreground hover:text-primary transition-colors"
    >
      <span>{children}</span>
      <div className="flex flex-col">
        <Icon 
          name="ChevronUp" 
          size={12} 
          className={`${sortField === field && sortDirection === 'asc' ? 'text-primary' : 'text-muted-foreground'}`}
        />
        <Icon 
          name="ChevronDown" 
          size={12} 
          className={`-mt-1 ${sortField === field && sortDirection === 'desc' ? 'text-primary' : 'text-muted-foreground'}`}
        />
      </div>
    </button>
  );

  // Calculate overall score and position
  const totalScore = results.reduce((sum, r) => sum + (r.score || 0), 0);
  const totalMarks = results.reduce((sum, r) => sum + (r.totalMarks || 0), 0);
  const overallPercentage = totalMarks > 0 ? Math.round((totalScore / totalMarks) * 100) : 0;

  // If you have position data, use it; otherwise, leave blank or calculate if possible
  const position = results[0]?.position || ''; // Replace with actual logic if available

  return (
    <div className={`bg-card border border-border rounded-lg ${className} results-table-responsive`}>
      <div className="p-6 border-b border-border">
        <h3 className="font-heading text-lg font-semibold text-foreground">Exam Results</h3>
        <p className="font-body text-sm text-muted-foreground">Complete history of your academic performance</p>
      </div>
      <div className="results-table-responsive">
        <table className="w-full table-fixed md:table-auto text-xs md:text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-2 py-2 break-words">Subject</th>
              <th className="px-2 py-2 break-words">Project<br /><span className="text-xs text-muted-foreground">(10%)</span></th>
              <th className="px-2 py-2 break-words">1st C.A.T<br /><span className="text-xs text-muted-foreground">(20%)</span></th>
              <th className="px-2 py-2 break-words">2nd C.A.T<br /><span className="text-xs text-muted-foreground">(20%)</span></th>
              <th className="px-2 py-2 break-words">Exam<br /><span className="text-xs text-muted-foreground">(50%)</span></th>
              <th className="px-2 py-2 break-words">Total<br /><span className="text-xs text-muted-foreground">(100%)</span></th>
              <th className="px-2 py-2 break-words">Max Score</th>
              <th className="px-2 py-2 break-words">Min Score</th>
              <th className="px-2 py-2 break-words">Grade</th>
              <th className="px-2 py-2 break-words">Remark</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {Object.keys(groupedResults)
              .filter(subject => subject !== 'Overall')
              .map(subject => {
                const exam = groupedResults[subject].exam || {};
                return (
                  <tr key={subject} className="hover:bg-muted/50 transition-colors">
                    <td className="px-2 py-2 break-words">{subject}</td>
                    <td className="px-2 py-2 break-words">{exam.projectScore ?? 'N/A'}</td>
                    <td className="px-2 py-2 break-words">{exam.firstCatScore ?? 'N/A'}</td>
                    <td className="px-2 py-2 break-words">{exam.secondCatScore ?? 'N/A'}</td>
                    <td className="px-2 py-2 break-words">{exam.examScore ?? exam.score ?? 'N/A'}</td>
                    <td className="px-2 py-2 break-words">{exam.totalScore ?? 'N/A'}</td>
                    <td className="px-2 py-2 break-words">{exam.maxScore ?? 'N/A'}</td>
                    <td className="px-2 py-2 break-words">{exam.minScore ?? 'N/A'}</td>
                    <td className="px-2 py-2 break-words">{exam.grade ?? 'N/A'}</td>
                    <td className="px-2 py-2 break-words">{exam.remark ?? 'N/A'}</td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ResultsTable;