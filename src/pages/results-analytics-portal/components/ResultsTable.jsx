import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ResultsTable = ({ results, className = '' }) => {
  const [sortField, setSortField] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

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

  const totalPages = Math.ceil(sortedResults?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedResults = sortedResults?.slice(startIndex, startIndex + itemsPerPage);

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
    <div className={`bg-card border border-border rounded-lg ${className}`}>
      <div className="p-6 border-b border-border">
        <h3 className="font-heading text-lg font-semibold text-foreground">Exam Results</h3>
        <p className="font-body text-sm text-muted-foreground">Complete history of your academic performance</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-6 py-3 text-left">
                <SortButton field="date">Date</SortButton>
              </th>
              <th className="px-6 py-3 text-left">
                <SortButton field="subject">Subject</SortButton>
              </th>
              <th className="px-6 py-3 text-left">
                <SortButton field="score">Score</SortButton>
              </th>
              <th className="px-6 py-3 text-left">
                <SortButton field="term">Term</SortButton>
              </th>
             
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {paginatedResults
              ?.filter(result => result.subject !== 'Overall')
              .map((result) => (
                <tr key={result?.id || `${result?.studentId}-${result?.subject}-${result?.term}`} className="hover:bg-muted/50 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-foreground">
                      {new Date(result.date)?.toLocaleDateString('en-GB')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-body text-sm text-foreground">{result?.subject}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-foreground">
                      {result?.score}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-body text-sm text-foreground">{result?.term}</span>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {(() => {
  // Find overall score and position from results
  const overallResult = results.find(r => r.subject === 'Overall');
  const overallScore = overallResult?.score ?? '';
  const position = overallResult?.remarks?.includes('Position:')
    ? overallResult.remarks.replace('Position:', '').trim()
    : '';

  return (
    <div className="flex flex-col md:flex-row items-center justify-end gap-6 mt-6">
      <div className="bg-muted/40 border border-border rounded-lg px-6 py-3 flex items-center gap-3">
        <span className="font-semibold text-primary">Overall Score:</span>
        <span className="font-mono text-lg text-foreground">
          {overallScore !== '' ? `${overallScore}%` : 'N/A'}
        </span>
      </div>
      <div className="bg-muted/40 border border-border rounded-lg px-6 py-3 flex items-center gap-3">
        <span className="font-semibold text-primary">Position:</span>
        <span className="font-mono text-lg text-foreground">{position || 'N/A'}</span>
      </div>
    </div>
  );
})()}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-6 py-4 border-t border-border">
          <div className="flex items-center space-x-2">
            <span className="font-caption text-sm text-muted-foreground">
              Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, results?.length)} of {results?.length} results
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
            >
              <Icon name="ChevronLeft" size={14} className="mr-1" />
              Previous
            </Button>
            
            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className="w-8 h-8 p-0"
                  >
                    {page}
                  </Button>
                );
              })}
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
            >
              Next
              <Icon name="ChevronRight" size={14} className="ml-1" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsTable;