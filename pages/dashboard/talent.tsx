import { ArrowRight, Play, User } from 'lucide-react';
import React from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useRouter } from 'next/router';

const TalentDashboardPage: React.FC = () => {
  const router = useRouter();
  
  return (
    <DashboardLayout title="Talent Dashboard" userType="talent">
      <div className="space-y-8">
        {/* Top Section - Two Prominent Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Card - Find Jobs */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-4">
                Ready to find your next opportunity?
              </h2>
              <p className="text-blue-100 mb-6 text-sm">
                Browse through verified job postings from top companies and find the perfect role for your skills.
              </p>
              <button onClick={() => router.push('/dashboard/talent/jobs')} className="flex items-center bg-white hover:bg-gray-100 text-blue-600 px-6 py-3 rounded-lg font-medium transition-colors">
                Find Jobs
                <ArrowRight size={16} className="ml-2" />
              </button>
            </div>
            {/* 3D Illustration Placeholder */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-blue-400 rounded-full opacity-20 transform translate-x-8 -translate-y-8"></div>
          </div>

          {/* Right Card - Update Profile */}
          <div className="bg-gradient-to-r from-green-300 to-green-400 rounded-xl p-8 text-gray-800">
            <h2 className="text-2xl font-bold mb-4">
              Complete your profile
            </h2>
            <p className="text-gray-700 mb-6 text-sm">
              Stand out to recruiters by completing your profile with your skills, experience, and portfolio.
            </p>
            <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              <User size={16} className="mr-2" />
              Update Profile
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
                Learn more about Topskill while you wait. Discover how we connect world-class talent with amazing opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* How We Help You Succeed */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            How We Help You Succeed
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Create Profile</h3>
              <p className="text-gray-600 text-sm">
                Build your professional profile showcasing your skills, experience, and achievements.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Apply to Jobs</h3>
              <p className="text-gray-600 text-sm">
                Browse and apply to verified job postings from top companies in your field.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Get Hired</h3>
              <p className="text-gray-600 text-sm">
                Connect with recruiters, interview for positions, and land your dream job.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default TalentDashboardPage; 