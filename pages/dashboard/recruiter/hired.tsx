import { CheckCircle } from "lucide-react";
import { NextPage } from "next";
import { useRouter } from "next/router";
import CandidateCard from "../../../components/cards/CandidateCard";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const RecruiterHiredPage: NextPage = () => {
  const router = useRouter();

  const handleCandidateCardClick = (candidateId: string) => {
    router.push(
      `/dashboard/recruiter/candidate-details?id=${candidateId}&from=hired`
    );
  };

  const handleViewDetails = (candidateId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    router.push(
      `/dashboard/recruiter/candidate-details?id=${candidateId}&from=hired`
    );
  };

  const handleContact = (candidateId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    console.log("Contacting hired candidate:", candidateId);
    // Add contact logic here
  };

  const handleViewProfile = (candidateId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    router.push(
      `/dashboard/recruiter/candidate-details?id=${candidateId}&from=hired`
    );
  };

  const hiredCandidates = [
    {
      id: "candidate-1",
      name: "John Doe",
      position: "Senior React Developer",
      avatar: "JD",
      skills: ["React", "TypeScript", "Node.js"],
      hiredDate: "March 15, 2024",
      salary: "$95,000/year",
      employmentType: "Full-time",
      status: "hired" as const,
      jobTitle: "Senior React Developer",
    },
    {
      id: "candidate-2",
      name: "Jane Smith",
      position: "UX/UI Designer",
      avatar: "JS",
      skills: ["Figma", "Adobe XD", "Sketch"],
      hiredDate: "March 10, 2024",
      salary: "$75,000/year",
      employmentType: "Full-time",
      status: "hired" as const,
      jobTitle: "UX/UI Designer",
    },
    {
      id: "candidate-5",
      name: "Sarah Wilson",
      position: "Product Manager",
      avatar: "SW",
      skills: ["Product Strategy", "Agile", "Analytics"],
      hiredDate: "March 20, 2024",
      salary: "$110,000/year",
      employmentType: "Full-time",
      status: "hired" as const,
      jobTitle: "Product Manager",
    },
  ];

  return (
    <DashboardLayout userType="recruiter">
      <div className="p-2">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Successfully Hired Candidates
            </h2>
            <div className="flex gap-2">
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Time</option>
                <option>This Month</option>
                <option>This Quarter</option>
                <option>This Year</option>
              </select>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Export Report
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-sm text-green-600">Total Hired</p>
                  <p className="text-2xl font-bold text-green-800">24</p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-sm text-blue-600">This Month</p>
                  <p className="text-2xl font-bold text-blue-800">8</p>
                </div>
              </div>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-sm text-purple-600">Success Rate</p>
                  <p className="text-2xl font-bold text-purple-800">85%</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {hiredCandidates.map((candidate) => (
              <CandidateCard
                key={candidate.id}
                {...candidate}
                onCardClick={handleCandidateCardClick}
                // onViewDetails={handleViewDetails}
                onContact={handleContact}
                onViewProfile={handleViewProfile}
                variant="hired"
              />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RecruiterHiredPage;
