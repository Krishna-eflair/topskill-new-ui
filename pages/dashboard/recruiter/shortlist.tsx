import { NextPage } from "next";
import { useRouter } from "next/router";
import CandidateCard from "../../../components/cards/CandidateCard";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const RecruiterShortlistPage: NextPage = () => {
  const router = useRouter();

  const handleCandidateCardClick = (candidateId: string) => {
    router.push(
      `/dashboard/recruiter/candidate-details?id=${candidateId}&from=shortlist`
    );
  };

  const handleViewProfile = (candidateId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    router.push(
      `/dashboard/recruiter/candidate-details?id=${candidateId}&from=shortlist`
    );
  };

  const handleScheduleInterview = (
    candidateId: string,
    e: React.MouseEvent
  ) => {
    e.stopPropagation(); // Prevent triggering the card click
    console.log("Scheduling interview for candidate:", candidateId);
    // Add interview scheduling logic here
  };

  const shortlistedCandidates = [
    {
      id: "candidate-1",
      name: "John Doe",
      position: "Senior React Developer",
      avatar: "JD",
      skills: ["React", "TypeScript", "Node.js"],
      shortlistedDate: "3 days ago",
      status: "top-match" as const,
      jobTitle: "Senior React Developer",
    },
    {
      id: "candidate-2",
      name: "Jane Smith",
      position: "UX/UI Designer",
      avatar: "JS",
      skills: ["Figma", "Adobe XD", "Sketch"],
      shortlistedDate: "1 week ago",
      status: "shortlisted" as const,
      jobTitle: "UX/UI Designer",
    },
    {
      id: "candidate-4",
      name: "Alex Wilson",
      position: "Backend Developer",
      avatar: "AW",
      skills: ["Python", "Django", "PostgreSQL"],
      shortlistedDate: "2 days ago",
      status: "shortlisted" as const,
      jobTitle: "Backend Developer",
    },
  ];

  return (
    <DashboardLayout userType="recruiter">
      <div className="p-2">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Shortlisted Candidates
            </h2>
            <div className="flex gap-2">
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Jobs</option>
                <option>Senior React Developer</option>
                <option>UX/UI Designer</option>
                <option>Backend Developer</option>
              </select>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Export
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {shortlistedCandidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                {...candidate}
                onCardClick={handleCandidateCardClick}
                onViewProfile={handleViewProfile}
                onScheduleInterview={handleScheduleInterview}
                variant="shortlist"
              />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RecruiterShortlistPage;
