import { NextPage } from "next";
import { useRouter } from "next/router";
import CandidateCard from "../../../components/cards/CandidateCard";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const RecruiterCandidatesPage: NextPage = () => {
  const router = useRouter();

  const handleCandidateCardClick = (candidateId: string) => {
    router.push(`/dashboard/recruiter/candidate-details?id=${candidateId}`);
  };

  const handleViewProfile = (candidateId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    router.push(`/dashboard/recruiter/candidate-details?id=${candidateId}`);
  };

  const handleShortlist = (candidateId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    console.log("Shortlisting candidate:", candidateId);
    // Add shortlist logic here
  };

  const candidates = [
    {
      id: "candidate-1",
      name: "John Doe",
      position: "Senior React Developer",
      avatar: "JD",
      skills: ["React", "TypeScript", "Node.js"],
      appliedDate: "2 days ago",
      status: "applied" as const,
    },
    {
      id: "candidate-2",
      name: "Jane Smith",
      position: "UX/UI Designer",
      avatar: "JS",
      skills: ["Figma", "Adobe XD", "Sketch"],
      appliedDate: "1 week ago",
      status: "applied" as const,
    },
    {
      id: "candidate-3",
      name: "Mike Johnson",
      position: "Product Manager",
      avatar: "MJ",
      skills: ["Product Strategy", "Agile", "Analytics"],
      appliedDate: "3 days ago",
      status: "applied" as const,
    },
  ];

  return (
    <DashboardLayout userType="recruiter">
      <div className="p-2">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              All Candidates
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Search candidates..."
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Filter
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {candidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                {...candidate}
                onCardClick={handleCandidateCardClick}
                onViewProfile={handleViewProfile}
                onShortlist={handleShortlist}
                variant="default"
              />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RecruiterCandidatesPage;
