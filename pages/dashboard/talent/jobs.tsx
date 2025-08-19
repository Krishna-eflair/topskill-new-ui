import { NextPage } from "next";
import JobCard from "../../../components/cards/JobCard";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const TalentJobsPage: NextPage = () => {
  return (
    <DashboardLayout userType="talent">
      <div className="p-2">
        <div className="space-y-6">
          {/* Search Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Search Filters
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Keywords
                </label>
                <input
                  type="text"
                  placeholder="React, TypeScript, etc."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Location
                </label>
                <input
                  type="text"
                  placeholder="San Francisco, CA"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Job Type
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Types</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Remote</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience Level
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Levels</option>
                  <option>Entry Level</option>
                  <option>Mid Level</option>
                  <option>Senior Level</option>
                  <option>Lead</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Search Jobs
              </button>
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors">
                Clear Filters
              </button>
            </div>
          </div>

          {/* Job Listings */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Job Listings
              </h2>
              <div className="flex gap-2">
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Most Recent</option>
                  <option>Salary: High to Low</option>
                  <option>Salary: Low to High</option>
                  <option>Most Relevant</option>
                </select>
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
                skills={["React", "TypeScript", "Node.js", "GraphQL"]}
                description="We're looking for a Senior React Developer to join our growing team. You'll be responsible for building scalable web applications and mentoring junior developers."
                href="/dashboard/talent/job-details?id=1"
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
                skills={["React", "Next.js", "Tailwind CSS", "TypeScript"]}
                description="Join our fast-growing startup as a Frontend Engineer. You'll work on cutting-edge projects and have the opportunity to make a significant impact."
                href="/dashboard/talent/job-details?id=2"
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
                skills={["React", "Node.js", "PostgreSQL", "Docker"]}
                description="We're seeking a Full Stack Developer to build and maintain our enterprise applications. Experience with React, Node.js, and databases required."
                href="/dashboard/talent/job-details?id=3"
                onApply={(jobId) => console.log("Apply to job:", jobId)}
                onSave={(jobId) => console.log("Save job:", jobId)}
              />
            </div>

            <div className="flex justify-center mt-6">
              <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors">
                Load More Jobs
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TalentJobsPage;
