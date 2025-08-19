import { ArrowLeft, Calendar, CheckCircle, Download, FileText, Github, Globe, Linkedin, Mail, MapPin, MessageSquare, Phone, Star, User } from 'lucide-react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import DashboardLayout from '../../../components/layouts/DashboardLayout';

const CandidateDetailsPage: NextPage = () => {
  const router = useRouter();
  const [candidateId, setCandidateId] = useState<string | null>(null);

  useEffect(() => {
    // Get candidate ID from URL query parameters
    const { id } = router.query;
    if (id) {
      setCandidateId(id as string);
    }
  }, [router.query]);

  const handleBackToCandidates = () => {
    // Check if user came from shortlist or hired page
    const { from } = router.query;
    
    if (from === 'shortlist') {
      router.push('/dashboard/recruiter/shortlist');
    } else if (from === 'hired') {
      router.push('/dashboard/recruiter/hired');
    } else {
      router.push('/dashboard/recruiter/candidates');
    }
  };

  const handleContact = () => {
    // Add contact functionality here
    console.log('Contacting candidate:', candidateId);
  };

  const handleShortlist = () => {
    // Add shortlist functionality here
    console.log('Shortlisting candidate:', candidateId);
  };

  return (
    <DashboardLayout userType="recruiter">
      <div className="p-2">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBackToCandidates}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              title="Back to Candidates"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            {/* <User className="w-6 h-6 text-blue-600" /> */}
            <h1 className="text-2xl font-bold text-gray-900">Candidate Details</h1>
            {candidateId && (
              <span className="text-sm text-gray-500">(ID: {candidateId})</span>
            )}
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handleContact}
              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              <MessageSquare className="inline w-4 h-4 mr-2" />
              Contact
            </button>
            <button 
              onClick={handleShortlist}
              className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            >
              <CheckCircle className="inline w-4 h-4 mr-2" />
              Shortlist
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Candidate Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* Candidate Header */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl font-bold text-blue-600">SJ</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold text-gray-900">Sarah Johnson</h2>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        Applied
                      </span>
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                        Shortlisted
                      </span>
                    </div>
                  </div>
                  <p className="text-lg text-gray-600 mb-3">Senior React Developer</p>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>San Francisco, CA</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      <span>sarah.johnson@email.com</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Phone className="w-4 h-4" />
                      <span>+1 (555) 123-4567</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Application Details */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Application Information</h4>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Applied for</span>
                      <span className="font-medium">Senior React Developer</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Applied on</span>
                      <span className="font-medium">Nov 28, 2024</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status</span>
                      <span className="font-medium text-green-600">Shortlisted</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Experience</span>
                      <span className="font-medium">5 years</span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Documents</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium">Resume.pdf</span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium">Cover Letter.pdf</span>
                      </div>
                      <button className="text-blue-600 hover:text-blue-700">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Experience */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Experience</h3>
              <div className="space-y-6">
                {[
                  {
                    company: "TechCorp Inc.",
                    position: "Senior React Developer",
                    duration: "2022 - Present",
                    description: "Led development of multiple React applications, mentored junior developers, and implemented best practices for code quality and performance."
                  },
                  {
                    company: "StartupXYZ",
                    position: "Frontend Developer",
                    duration: "2020 - 2022",
                    description: "Built responsive web applications using React, TypeScript, and modern CSS frameworks. Collaborated with design and backend teams."
                  },
                  {
                    company: "Digital Agency",
                    position: "Junior Developer",
                    duration: "2019 - 2020",
                    description: "Developed client websites and e-commerce platforms using React and JavaScript. Worked in an agile environment."
                  }
                ].map((job, index) => (
                  <div key={index} className="border-l-4 border-blue-500 pl-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-gray-900">{job.position}</h4>
                      <span className="text-sm text-gray-500">{job.duration}</span>
                    </div>
                    <p className="text-blue-600 font-medium mb-2">{job.company}</p>
                    <p className="text-gray-700 text-sm">{job.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Skills & Technologies</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Technical Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'TypeScript', 'JavaScript', 'Node.js', 'Next.js', 'Redux', 'Tailwind CSS', 'Git', 'Jest', 'GraphQL'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-3">Soft Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {['Leadership', 'Communication', 'Problem Solving', 'Team Collaboration', 'Mentoring', 'Agile Methodologies'].map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Education</h3>
              <div className="space-y-4">
                <div className="border-l-4 border-green-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">Bachelor of Computer Science</h4>
                    <span className="text-sm text-gray-500">2015 - 2019</span>
                  </div>
                  <p className="text-green-600 font-medium mb-1">Stanford University</p>
                  <p className="text-gray-700 text-sm">Graduated with honors. Focused on software engineering and web development.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Candidate Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Candidate Overview</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Experience</span>
                  <span className="font-medium">5 years</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Location</span>
                  <span className="font-medium">San Francisco, CA</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Availability</span>
                  <span className="font-medium text-green-600">Immediate</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Salary Expectation</span>
                  <span className="font-medium">$85K - $95K</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <MessageSquare className="w-4 h-4" />
                  Send Message
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Calendar className="w-4 h-4" />
                  Schedule Interview
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Star className="w-4 h-4" />
                  Add to Shortlist
                </button>
                <button className="w-full flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Download className="w-4 h-4" />
                  Download Resume
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Social Links</h3>
              <div className="space-y-3">
                <a href="#" className="flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Linkedin className="w-4 h-4 text-blue-600" />
                  LinkedIn Profile
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Github className="w-4 h-4 text-gray-800" />
                  GitHub Profile
                </a>
                <a href="#" className="flex items-center gap-2 px-4 py-2 text-left text-gray-700 hover:bg-gray-50 rounded-md transition-colors">
                  <Globe className="w-4 h-4 text-green-600" />
                  Portfolio Website
                </a>
              </div>
            </div>

            {/* Application Timeline */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Timeline</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-gray-900">Application Submitted</div>
                    <div className="text-sm text-gray-500">Nov 28, 2024</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-gray-900">Application Reviewed</div>
                    <div className="text-sm text-gray-500">Nov 29, 2024</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <div>
                    <div className="font-medium text-gray-900">Shortlisted</div>
                    <div className="text-sm text-gray-500">Nov 30, 2024</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CandidateDetailsPage; 