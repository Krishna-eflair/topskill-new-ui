import { Bookmark } from 'lucide-react';
import Link from 'next/link';
import React from 'react';

export interface JobCardProps {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  jobType: 'Full-time' | 'Part-time' | 'Contract' | 'Remote';
  workMode: 'Remote' | 'On-site' | 'Hybrid';
  skills: string[];
  description: string;
  status?: 'Active' | 'Pending Review' | 'Interview Scheduled' | 'Rejected' | 'Withdrawn';
  appliedDate?: string;
  matchPercentage?: number;
  showApplyButton?: boolean;
  showSaveButton?: boolean;
  onApply?: (jobId: string) => void;
  onSave?: (jobId: string) => void;
  href?: string;
}

const JobCard: React.FC<JobCardProps> = ({
  id,
  title,
  company,
  location,
  salary,
  jobType,
  workMode,
  skills,
  description,
  status,
  appliedDate,
  matchPercentage,
  showApplyButton = true,
  showSaveButton = true,
  onApply,
  onSave,
  href
}) => {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Pending Review':
        return 'bg-yellow-100 text-yellow-800';
      case 'Interview Scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Withdrawn':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getJobTypeColor = (type: string) => {
    switch (type) {
      case 'Full-time':
        return 'bg-green-100 text-green-800';
      case 'Part-time':
        return 'bg-blue-100 text-blue-800';
      case 'Contract':
        return 'bg-yellow-100 text-yellow-800';
      case 'Remote':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getWorkModeColor = (mode: string) => {
    switch (mode) {
      case 'Remote':
        return 'bg-blue-100 text-blue-800';
      case 'On-site':
        return 'bg-orange-100 text-orange-800';
      case 'Hybrid':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleApply = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onApply?.(id);
  };

  const handleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onSave?.(id);
  };

  const cardContent = (
    <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <span className={`text-xs px-2 py-1 rounded-full ${getJobTypeColor(jobType)}`}>
              {jobType}
            </span>
            <span className={`text-xs px-2 py-1 rounded-full ${getWorkModeColor(workMode)}`}>
              {workMode}
            </span>
            {status && (
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(status)}`}>
                {status}
              </span>
            )}
          </div>
          <p className="text-gray-600 mb-2">{company}</p>
          <p className="text-gray-500 text-sm mb-3">
            {location} • {salary}
            {appliedDate && ` • Applied on: ${appliedDate}`}
          </p>
          {matchPercentage && (
            <p className="text-green-600 text-sm mb-3">
              Your profile matches {matchPercentage}% of the job requirements
            </p>
          )}
          <div className="flex gap-2 mb-3">
            {skills.map((skill, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                {skill}
              </span>
            ))}
          </div>
          <p className="text-gray-600 text-sm">{description}</p>
        </div>
        <div className="flex flex-col gap-2 ml-4">
          {showApplyButton && (
            <button 
              onClick={handleApply}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Apply Now
            </button>
          )}
          {showSaveButton && (
            <button 
              onClick={handleSave}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
            >
              <Bookmark className="w-4 h-4" />
              Save Job
            </button>
          )}
        </div>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href}>
        {cardContent}
      </Link>
    );
  }

  return cardContent;
};

export default JobCard; 