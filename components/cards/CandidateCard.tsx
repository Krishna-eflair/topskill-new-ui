import React from 'react';

interface CandidateCardProps {
  id: string;
  name: string;
  position: string;
  avatar: string;
  skills: string[];
  appliedDate?: string;
  shortlistedDate?: string;
  hiredDate?: string;
  salary?: string;
  employmentType?: string;
  status?: 'applied' | 'shortlisted' | 'hired' | 'top-match';
  jobTitle?: string;
  onCardClick: (id: string) => void;
  onViewProfile: (id: string, e: React.MouseEvent) => void;
  onShortlist?: (id: string, e: React.MouseEvent) => void;
  onScheduleInterview?: (id: string, e: React.MouseEvent) => void;
  onContact?: (id: string, e: React.MouseEvent) => void;
  onViewDetails?: (id: string, e: React.MouseEvent) => void;
  variant?: 'default' | 'shortlist' | 'hired';
}

const CandidateCard: React.FC<CandidateCardProps> = ({
  id,
  name,
  position,
  avatar,
  skills,
  appliedDate,
  shortlistedDate,
  hiredDate,
  salary,
  employmentType,
  status,
  jobTitle,
  onCardClick,
  onViewProfile,
  onShortlist,
  onScheduleInterview,
  onContact,
  onViewDetails,
  variant = 'default'
}) => {
  const getStatusBadge = () => {
    switch (status) {
      case 'top-match':
        return <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">Top Match</span>;
      case 'shortlisted':
        return <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">Shortlisted</span>;
      case 'hired':
        return <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">Hired</span>;
      default:
        return null;
    }
  };

  const getDateText = () => {
    if (hiredDate) return `Hired on: ${hiredDate}`;
    if (shortlistedDate) return `Shortlisted ${shortlistedDate}`;
    if (appliedDate) return `Applied ${appliedDate}`;
    return '';
  };

  const getBackgroundClass = () => {
    switch (variant) {
      case 'shortlist':
        return status === 'top-match' ? 'bg-yellow-50' : '';
      case 'hired':
        return 'bg-green-50';
      default:
        return '';
    }
  };

  return (
    <div 
      className={`border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors ${getBackgroundClass()}`}
      onClick={() => onCardClick(id)}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
          <span className="text-gray-600 font-semibold">{avatar}</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-gray-900">{name}</h3>
            {getStatusBadge()}
          </div>
          <p className="text-gray-600 text-sm">{position}</p>
          {jobTitle && (
            <p className="text-gray-500 text-sm mt-1">
              {variant === 'shortlist' ? `Shortlisted for: ${jobTitle}` : 
               variant === 'hired' ? `Hired for: ${jobTitle}` : ''}
            </p>
          )}
          {getDateText() && (
            <p className="text-gray-500 text-sm mt-1">{getDateText()}</p>
          )}
          <div className="flex gap-2 mt-2">
            {skills.map((skill, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                {skill}
              </span>
            ))}
          </div>
        </div>
        <div className="text-right">
          {salary && <p className="text-sm text-gray-600">{salary}</p>}
          {employmentType && <p className="text-sm text-gray-600">{employmentType}</p>}
          <div className="flex gap-2 mt-2">
            <button 
              onClick={(e) => onViewProfile(id, e)}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              {variant === 'hired' ? 'View Details' : 'View Profile'}
            </button>
            {onShortlist && (
              <button 
                onClick={(e) => onShortlist(id, e)}
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                Shortlist
              </button>
            )}
            {onScheduleInterview && (
              <button 
                onClick={(e) => onScheduleInterview(id, e)}
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                Schedule Interview
              </button>
            )}
            {onContact && (
              <button 
                onClick={(e) => onContact(id, e)}
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                Contact
              </button>
            )}
            {onViewDetails && (
              <button 
                onClick={(e) => onViewDetails(id, e)}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                View Details
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateCard; 