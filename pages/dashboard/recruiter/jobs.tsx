import { FileText } from "lucide-react";
import { NextPage } from "next";
import { useRouter } from "next/router";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const RecruiterJobsPage: NextPage = () => {
  const router = useRouter();

  const handlePostNewJob = () => {
    router.push("/dashboard/recruiter/post-job");
  };

  const handleJobCardClick = (jobId: string) => {
    router.push(`/dashboard/recruiter/job-details?id=${jobId}`);
  };

  const handleEditJob = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    router.push(`/dashboard/recruiter/post-job?edit=true&id=${jobId}`);
  };

  const handleDeleteJob = (jobId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the card click
    // Add confirmation dialog here
    if (confirm("Are you sure you want to delete this job?")) {
      console.log("Deleting job:", jobId);
      // Add delete logic here
    }
  };

  return (
    <DashboardLayout userType="recruiter">
      <div className="p-2">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Manage Job Postings
            </h2>
            <button
              onClick={handlePostNewJob}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Post New Job
            </button>
          </div>

          <div className="space-y-4">
            <div
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => handleJobCardClick("job-1")}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Senior React Developer
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Full-time • Remote • $80k-$120k
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      Active
                    </span>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      12 applications
                    </span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={(e) => handleEditJob("job-1", e)}
                    className="text-blue-600 cursor-pointer hover:text-blue-700 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => handleDeleteJob("job-1", e)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>

            <div
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => handleJobCardClick("job-2")}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    UX/UI Designer
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Contract • Hybrid • $60k-$90k
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full">
                      Draft
                    </span>
                    <span className="bg-gray-100 text-gray-800 text-xs px-2 py-1 rounded-full">
                      0 applications
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => handleEditJob("job-2", e)}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => handleDeleteJob("job-2", e)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>

            <div
              className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => handleJobCardClick("job-3")}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-gray-900">
                    Product Manager
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    Full-time • On-site • $100k-$150k
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                      Active
                    </span>
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      8 applications
                    </span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={(e) => handleEditJob("job-3", e)}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    Edit
                  </button>
                  <button
                    onClick={(e) => handleDeleteJob("job-3", e)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RecruiterJobsPage;
