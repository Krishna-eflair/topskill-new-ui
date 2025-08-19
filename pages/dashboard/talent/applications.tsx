import { ClipboardList } from "lucide-react";
import { NextPage } from "next";
import JobCard from "../../../components/cards/JobCard";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const TalentApplicationsPage: NextPage = () => {
  return (
    <DashboardLayout userType="talent">
      <div className="p-2">
        <div className="space-y-6">
          {/* Application Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Applications</p>
                  <p className="text-2xl font-bold text-gray-900">24</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Pending Review</p>
                  <p className="text-2xl font-bold text-gray-900">8</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Interview Scheduled</p>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <ClipboardList className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Rejected</p>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                </div>
              </div>
            </div>
          </div>

          {/* Applications List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                My Applications
              </h2>
              <div className="flex gap-2">
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Applications</option>
                  <option>Pending Review</option>
                  <option>Interview Scheduled</option>
                  <option>Rejected</option>
                  <option>Withdrawn</option>
                </select>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Export
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-y-4">
              <JobCard
                id="1"
                title="Senior React Developer"
                company="TechCorp Inc."
                location="San Francisco, CA"
                salary="$120k - $150k"
                jobType="Full-time"
                workMode="Remote"
                skills={["React", "TypeScript", "Node.js"]}
                description="Application submitted successfully. Your profile matches 85% of the job requirements."
                status="Pending Review"
                appliedDate="March 15, 2024"
                matchPercentage={85}
                showApplyButton={false}
                showSaveButton={false}
                href="/dashboard/talent/job-details?id=1&from=applications"
                onApply={(jobId) => console.log("Apply to job:", jobId)}
                onSave={(jobId) => console.log("Save job:", jobId)}
              />

              <JobCard
                id="2"
                title="Frontend Engineer"
                company="StartupXYZ"
                location="New York, NY"
                salary="$80k - $110k"
                jobType="Contract"
                workMode="Hybrid"
                skills={["React", "Next.js", "Tailwind CSS"]}
                description="Interview scheduled for March 25, 2024 at 2:00 PM"
                status="Interview Scheduled"
                appliedDate="March 10, 2024"
                matchPercentage={78}
                showApplyButton={false}
                showSaveButton={false}
                href="/dashboard/talent/job-details?id=2&from=applications"
                onApply={(jobId) => console.log("Apply to job:", jobId)}
                onSave={(jobId) => console.log("Save job:", jobId)}
              />

              <JobCard
                id="3"
                title="Full Stack Developer"
                company="Enterprise Solutions"
                location="Austin, TX"
                salary="$90k - $130k"
                jobType="Full-time"
                workMode="On-site"
                skills={["React", "Node.js", "PostgreSQL"]}
                description="Application was not selected for this position. Keep applying to other opportunities!"
                status="Rejected"
                appliedDate="March 5, 2024"
                matchPercentage={65}
                showApplyButton={false}
                showSaveButton={false}
                href="/dashboard/talent/job-details?id=3&from=applications"
                onApply={(jobId) => console.log("Apply to job:", jobId)}
                onSave={(jobId) => console.log("Save job:", jobId)}
              />

              <JobCard
                id="4"
                title="UX/UI Designer"
                company="Design Studio"
                location="Los Angeles, CA"
                salary="$70k - $100k"
                jobType="Full-time"
                workMode="Remote"
                skills={["Figma", "Adobe XD", "Sketch"]}
                description="Application submitted successfully. Your profile matches 92% of the job requirements."
                status="Pending Review"
                appliedDate="March 12, 2024"
                matchPercentage={92}
                showApplyButton={false}
                showSaveButton={false}
                href="/dashboard/talent/job-details?id=4&from=applications"
                onApply={(jobId) => console.log("Apply to job:", jobId)}
                onSave={(jobId) => console.log("Save job:", jobId)}
              />
            </div>

            <div className="flex justify-center mt-6">
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors">
                Load More Applications
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TalentApplicationsPage;
