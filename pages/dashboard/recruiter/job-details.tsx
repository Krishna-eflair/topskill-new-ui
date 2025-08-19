import { ArrowLeft, Building, Clock, Edit, Eye, FileText, MapPin, Share2, Star, Trash2, UserCheck } from 'lucide-react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import DashboardLayout from '../../../components/layouts/DashboardLayout';

const JobDetailsPage: NextPage = () => {
  const router = useRouter();
  const [jobId, setJobId] = useState<string | null>(null);

  useEffect(() => {
    // Get job ID from URL query parameters
    const { id } = router.query;
    if (id) {
      setJobId(id as string);
    }
  }, [router.query]);

  const handleEditJob = () => {
    if (jobId) {
      router.push(`/dashboard/recruiter/post-job?edit=true&id=${jobId}`);
    }
  };

  const handleBackToJobs = () => {
    router.push('/dashboard/recruiter/jobs');
  };

  const handleShareJob = () => {
    // Add share functionality here
    console.log('Sharing job:', jobId);
  };

  return (
    <DashboardLayout userType="recruiter">
      <div className="p-2">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBackToJobs}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Back to Jobs"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            {/* <FileText className="w-6 h-6 text-blue-600" /> */}
            <h1 className="text-2xl font-bold text-gray-900">Job Details</h1>
            {jobId && (
              <span className="text-sm text-gray-500">(ID: {jobId})</span>
            )}
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleShareJob}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              <Share2 className="inline w-4 h-4 mr-2" />
              Share
            </button>
            <button 
              onClick={handleEditJob}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              <Edit className="inline w-4 h-4 mr-2" />
              Edit Job
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Job Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Senior React Developer</h2>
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
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Description</h3>
              <div className="prose max-w-none">
                <p className="text-gray-700 mb-4">
                  We are looking for a Senior React Developer to join our dynamic team. You will be responsible for building and maintaining high-quality web applications using React and related technologies.
                </p>
                
                <h4 className="font-semibold text-gray-900 mt-6 mb-3">Responsibilities:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                  <li>Develop and maintain React-based web applications</li>
                  <li>Collaborate with cross-functional teams to define features</li>
                  <li>Write clean, maintainable, and efficient code</li>
                  <li>Participate in code reviews and technical discussions</li>
                  <li>Mentor junior developers and share best practices</li>
                </ul>

                <h4 className="font-semibold text-gray-900 mb-3">Requirements:</h4>
                <ul className="list-disc list-inside text-gray-700 space-y-2 mb-6">
                  <li>5+ years of experience with React and JavaScript</li>
                  <li>Strong understanding of TypeScript</li>
                  <li>Experience with state management (Redux, Zustand)</li>
                  <li>Knowledge of modern CSS and responsive design</li>
                  <li>Experience with testing frameworks (Jest, React Testing Library)</li>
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

            {/* Recent Applications */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Applications</h3>
              <div className="space-y-4">
                {[
                  { name: "Sarah Johnson", role: "Senior React Developer", status: "Shortlisted", time: "2 hours ago", avatar: "SJ" },
                  { name: "Michael Chen", role: "Full Stack Developer", status: "Applied", time: "4 hours ago", avatar: "MC" },
                  { name: "Emily Rodriguez", role: "Frontend Developer", status: "Under Review", time: "1 day ago", avatar: "ER" },
                ].map((candidate, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium text-blue-600">{candidate.avatar}</span>
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{candidate.name}</div>
                        <div className="text-sm text-gray-600">{candidate.role}</div>
                        <div className="text-xs text-gray-500">{candidate.time}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        candidate.status === 'Shortlisted' ? 'bg-green-100 text-green-800' :
                        candidate.status === 'Applied' ? 'bg-blue-100 text-blue-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {candidate.status}
                      </span>
                      <button className="p-1 text-gray-400 hover:text-gray-600">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Job Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Posted</span>
                  <span className="font-medium">2 weeks ago</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Deadline</span>
                  <span className="font-medium">Dec 15, 2024</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Positions</span>
                  <span className="font-medium">2</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-medium">5+ years</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <UserCheck className="w-4 h-4" />
                  View All Applications
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Star className="w-4 h-4" />
                  Manage Shortlist
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Share2 className="w-4 h-4" />
                  Share Job Posting
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-red-600 hover:bg-red-50 rounded-md transition-colors">
                  <Trash2 className="w-4 h-4" />
                  Delete Job
                </button>
              </div>
            </div>

            {/* Job Status */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Job Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="px-2 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Visibility</span>
                  <span className="text-sm font-medium">Public</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Applications</span>
                  <span className="text-sm font-medium">Open</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default JobDetailsPage; 