import { ArrowRight, Settings, Users } from 'lucide-react';
import React from 'react';
import DashboardLayout from '../../components/layouts/DashboardLayout';
import { useRouter } from 'next/router';

const AdminDashboardPage: React.FC = () => {
  const router = useRouter();

  return (
    <DashboardLayout title="Admin Dashboard" userType="admin">
      <div className="space-y-8">
        {/* Top Section - Two Prominent Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Card - Manage Users */}
          <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-xl p-8 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-4">
                Manage platform users and permissions
              </h2>
              <p className="text-indigo-100 mb-6 text-sm">
                Monitor user activity, manage roles, and ensure platform security and compliance.
              </p>
              <button onClick={() => router.push('/dashboard/admin/users')} className="flex items-center bg-white hover:bg-gray-100 text-indigo-600 px-6 py-3 rounded-lg font-medium transition-colors">
                Manage Users
                <ArrowRight size={16} className="ml-2" />
              </button>
            </div>
            {/* 3D Illustration Placeholder */}
            <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-400 rounded-full opacity-20 transform translate-x-8 -translate-y-8"></div>
          </div>

          {/* Right Card - Platform Settings */}
          <div className="bg-gradient-to-r from-gray-300 to-gray-400 rounded-xl p-8 text-gray-800">
            <h2 className="text-2xl font-bold mb-4">
              Configure platform settings
            </h2>
            <p className="text-gray-700 mb-6 text-sm">
              Manage system configurations, security settings, and platform-wide features.
            </p>
            <button onClick={() => router.push('/dashboard/admin/settings')} className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
              <Settings size={16} className="mr-2" />
              Platform Settings
            </button>
          </div>
        </div>

        {/* Learn About How Topskill Works */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Platform Overview
          </h2>
          <div className="flex items-center space-x-6">
            <div className="flex-shrink-0">
              <div className="w-32 h-20 bg-gray-200 rounded-lg flex items-center justify-center">
                <Users size={24} className="text-gray-600" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-gray-700">
                Monitor platform performance, user engagement, and system health. Get insights into how Topskill is helping connect talent with opportunities.
              </p>
            </div>
          </div>
        </div>

        {/* Admin Responsibilities */}
        <div className="bg-white rounded-xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">
            Your Admin Responsibilities
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Monitor Users</h3>
              <p className="text-gray-600 text-sm">
                Track user activity, manage accounts, and ensure platform security and compliance.
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Manage Content</h3>
              <p className="text-gray-600 text-sm">
                Review and approve job postings, manage platform content, and maintain quality standards.
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-lg">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">System Health</h3>
              <p className="text-gray-600 text-sm">
                Monitor system performance, handle technical issues, and ensure smooth platform operation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminDashboardPage; 