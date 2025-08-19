import { ArrowRight, Phone, Play } from 'lucide-react';
import React from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useRouter } from 'next/router';

const RecruiterDashboardPage: React.FC = () => {
  const router = useRouter();
  
  return (
    <DashboardLayout title="Recruiter Dashboard" userType="recruiter">
      <div className="space-y-8">
        {/* Top Section - Two Prominent Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Card - Post a Job */}
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-4">
                No need to wait for call, You can post a job
              </h2>
              <p className="text-purple-100 mb-6 text-sm">
                Recruit from a roster of developer-endorsed talent, Verified profiles and proven track record Book a call
              </p>
              <button onClick={() => router.push('/dashboard/recruiter/post-job')} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                Post a Job
                <ArrowRight size={16} className="ml-2" />
              </button>
            </div>
            {/* 3D Illustration Placeholder */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-purple-400 rounded-full opacity-20 transform translate-x-8 -translate-y-8"></div>
          </div>

          {/* Right Card - Book a Call */}
          <div className="bg-gradient-to-r from-orange-300 to-orange-400 rounded-xl p-8 text-gray-800">
            <h2 className="text-2xl font-bold mb-4">
              Tell us your requirement
            </h2>
            <p className="text-gray-700 mb-6 text-sm">
              Recruit from a roster of developer-endorsed talent, Verified profiles track record to Book a call
            </p>
            <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              <Phone size={16} className="mr-2" />
              Book a call
            </button>
          </div>
        </div>

        {/* Learn About How Topskill Works */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Learn About How Topskill Works
          </h2>
          <div className="flex items-center space-x-6">
            <div className="flex-shrink-0">
              <div className="w-32 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                <Play size={24} className="text-gray-600" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-gray-700">
                Learn more about Topskill while you wait. Discover how we help world-class Talent from our exculsive network.
              </p>
            </div>
          </div>
        </div>

        {/* How We Make Hiring Easy */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            How We Make Hiring Easy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Signup</h3>
              <p className="text-gray-600 text-sm">
                Share your details, the role you&apos;re hiring for, and connect with a client advisor.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Set up Your Account</h3>
              <p className="text-gray-600 text-sm">
                Review our terms, verify your billing information, and post your first job.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Hire Your First Talent</h3>
              <p className="text-gray-600 text-sm">
                Review and interview hand-selected candidates and start your risk-free trial period.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RecruiterDashboardPage; 