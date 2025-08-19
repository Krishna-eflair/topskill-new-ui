import {
  ArrowLeft,
  Bookmark,
  Building,
  CheckCircle,
  Clock,
  FileText,
  MapPin,
  Send,
  Share2,
} from "lucide-react";
import { NextPage } from "next";
import { useRouter } from "next/router";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const TalentJobDetailsPage: NextPage = () => {
  const router = useRouter();
  const { from } = router.query;
  const isFromApplications = from === "applications";

  const handleBackToJobs = (isFromApplications: boolean) => {
    if (isFromApplications) {
      router.push("/dashboard/talent/applications");
    } else {
      router.push("/dashboard/talent/jobs");
    }
  };

  return (
    <DashboardLayout userType="talent">
      <div className="p-2">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleBackToJobs(isFromApplications)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Back to Jobs"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div className="flex items-center gap-3">
              {/* <FileText className="w-6 h-6 text-blue-600" /> */}
              <h1 className="text-2xl font-bold text-gray-900">Job Details</h1>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors">
              <Share2 className="inline w-4 h-4 mr-2" />
              Share
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors">
              <Bookmark className="inline w-4 h-4 mr-2" />
              Save
            </button>
            {!isFromApplications && (
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors">
                <Send className="inline w-4 h-4 mr-2" />
                Apply Now
              </button>
            )}
            {isFromApplications && (
              <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors">
                Withdraw Application
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Job Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    Senior React Developer
                  </h2>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Building className="w-4 h-4" />
                      <span>TechCorp Inc.</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>San Francisco, CA</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>Full-time</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                    Active
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">$85K</div>
                  <div className="text-sm text-gray-600">Salary</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">24</div>
                  <div className="text-sm text-gray-600">Applications</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">8</div>
                  <div className="text-sm text-gray-600">Shortlisted</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-600">156</div>
                  <div className="text-sm text-gray-600">Views</div>
                </div>
              </div>
            </div>

            {/* Job Description */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Job Description
              </h3>
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4">
                  We are looking for a Senior React Developer to join our
                  dynamic team. You will be responsible for building and
                  maintaining high-quality web applications using React and
                  related technologies.
                </p>

                <h4 className="font-semibold text-gray-900 mt-6 mb-3">
                  Responsibilities:
                </h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                  <li>Develop and maintain React-based web applications</li>
                  <li>
                    Collaborate with cross-functional teams to define features
                  </li>
                  <li>Write clean, maintainable, and efficient code</li>
                  <li>Participate in code reviews and technical discussions</li>
                  <li>Mentor junior developers and share best practices</li>
                </ul>

                <h4 className="font-semibold text-gray-900 mb-3">
                  Requirements:
                </h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                  <li>5+ years of experience with React and JavaScript</li>
                  <li>Strong understanding of TypeScript</li>
                  <li>Experience with state management (Redux, Zustand)</li>
                  <li>Knowledge of modern CSS and responsive design</li>
                  <li>
                    Experience with testing frameworks (Jest, React Testing
                    Library)
                  </li>
                </ul>

                <h4 className="font-semibold text-gray-900 mb-3">Benefits:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Competitive salary and equity package</li>
                  <li>Flexible remote work options</li>
                  <li>Health, dental, and vision insurance</li>
                  <li>Professional development budget</li>
                  <li>Unlimited PTO</li>
                </ul>
              </div>
            </div>

            {/* Company Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                About TechCorp Inc.
              </h3>
              <div className="space-y-4">
                <p className="text-gray-700">
                  TechCorp Inc. is a leading technology company focused on
                  building innovative solutions for the modern web. We&apos;re a
                  team of passionate developers, designers, and product managers
                  working together to create amazing user experiences.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">500+</div>
                    <div className="text-sm text-gray-600">Employees</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">10+</div>
                    <div className="text-sm text-gray-600">Years</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">
                      50+
                    </div>
                    <div className="text-sm text-gray-600">Countries</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">
                      4.8
                    </div>
                    <div className="text-sm text-gray-600">Rating</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Similar Jobs */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Similar Jobs
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: "Frontend Developer",
                    company: "StartupXYZ",
                    location: "Remote",
                    salary: "$70K - $90K",
                  },
                  {
                    title: "React Native Developer",
                    company: "MobileTech",
                    location: "New York, NY",
                    salary: "$80K - $100K",
                  },
                  {
                    title: "Full Stack Developer",
                    company: "WebSolutions",
                    location: "Austin, TX",
                    salary: "$75K - $95K",
                  },
                ].map((job, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div>
                      <h4 className="font-medium text-gray-900">{job.title}</h4>
                      <p className="text-sm text-gray-600">
                        {job.company} • {job.location}
                      </p>
                      <p className="text-sm text-green-600 font-medium">
                        {job.salary}
                      </p>
                    </div>
                    <button className="px-4 py-2 text-blue-600 hover:text-blue-700 font-medium">
                      View Job
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Application Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Application Status
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    Not Applied
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Deadline</span>
                  <span className="font-medium">Dec 15, 2024</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Positions</span>
                  <span className="font-medium">2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-medium">5+ years</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Quick Actions
              </h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Send className="w-4 h-4" />
                  Apply Now
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Bookmark className="w-4 h-4" />
                  Save Job
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share Job
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Building className="w-4 h-4" />
                  View Company
                </button>
              </div>
            </div>

            {/* Job Requirements */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Job Requirements
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Required Skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "React",
                      "TypeScript",
                      "JavaScript",
                      "Node.js",
                      "Git",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Nice to Have
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["Next.js", "Redux", "GraphQL", "Docker", "AWS"].map(
                      (skill) => (
                        <span
                          key={skill}
                          className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full"
                        >
                          {skill}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Job Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Job Details
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Posted</span>
                  <span className="font-medium">2 weeks ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Job Type</span>
                  <span className="font-medium">Full-time</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Experience Level</span>
                  <span className="font-medium">Senior</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Remote Policy</span>
                  <span className="font-medium">Hybrid</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Visa Sponsorship</span>
                  <span className="font-medium text-green-600">Available</span>
                </div>
              </div>
            </div>

            {/* Application Tips */}
            <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-4">
                Application Tips
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                  <span className="text-sm text-blue-800">
                    Tailor your resume to highlight React experience
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                  <span className="text-sm text-blue-800">
                    Include specific projects with TypeScript
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                  <span className="text-sm text-blue-800">
                    Mention any mentoring experience
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-blue-600 mt-0.5" />
                  <span className="text-sm text-blue-800">
                    Prepare for technical interview questions
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TalentJobDetailsPage;
