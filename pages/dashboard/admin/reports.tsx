import { TrendingUp } from "lucide-react";
import { NextPage } from "next";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const AdminReportsPage: NextPage = () => {
  return (
    <DashboardLayout userType="admin">
      <div className="p-2">
        <div className="space-y-6">
          {/* Report Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Revenue</p>
                  <p className="text-2xl font-bold text-gray-900">$45,230</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Active Subscriptions</p>
                  <p className="text-2xl font-bold text-gray-900">234</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Conversion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">12.5%</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Avg. Session</p>
                  <p className="text-2xl font-bold text-gray-900">8.2 min</p>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Analytics */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Revenue Analytics
              </h2>
              <div className="flex gap-2">
                <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                  <option>Last 6 Months</option>
                  <option>Last Year</option>
                </select>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Export Report
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Revenue Breakdown
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Premium Subscriptions
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      $28,450
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Job Postings</span>
                    <span className="text-sm font-medium text-gray-900">
                      $12,800
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Featured Listings
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      $3,980
                    </span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">
                        Total
                      </span>
                      <span className="text-sm font-bold text-gray-900">
                        $45,230
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  User Growth
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">New Users</span>
                    <span className="text-sm font-medium text-green-600">
                      +156
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Active Users</span>
                    <span className="text-sm font-medium text-blue-600">
                      1,089
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Churn Rate</span>
                    <span className="text-sm font-medium text-red-600">
                      2.3%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Retention Rate
                    </span>
                    <span className="text-sm font-medium text-green-600">
                      87.7%
                    </span>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-4">
                  Performance Metrics
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Job Success Rate
                    </span>
                    <span className="text-sm font-medium text-green-600">
                      92%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Avg. Time to Hire
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      18 days
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Customer Satisfaction
                    </span>
                    <span className="text-sm font-medium text-blue-600">
                      4.2/5
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">
                      Support Tickets
                    </span>
                    <span className="text-sm font-medium text-gray-900">
                      23
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Reports */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Detailed Reports
              </h2>
              <div className="flex gap-2">
                <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Generate Report
                </button>
                <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                  Schedule Report
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Monthly Revenue Report
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Comprehensive analysis of revenue trends and growth
                      patterns
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Generated: March 20, 2024
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View
                    </button>
                    <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                      Download
                    </button>
                    <button className="text-gray-600 hover:text-gray-700 text-sm font-medium">
                      Share
                    </button>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      User Activity Report
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Detailed analysis of user engagement and behavior patterns
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Generated: March 18, 2024
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View
                    </button>
                    <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                      Download
                    </button>
                    <button className="text-gray-600 hover:text-gray-700 text-sm font-medium">
                      Share
                    </button>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Job Performance Report
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Analysis of job posting performance and application rates
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      Generated: March 15, 2024
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      View
                    </button>
                    <button className="text-green-600 hover:text-green-700 text-sm font-medium">
                      Download
                    </button>
                    <button className="text-gray-600 hover:text-gray-700 text-sm font-medium">
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="border border-gray-200 rounded-lg p-4 text-left hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Generate Custom Report
                    </h3>
                    <p className="text-sm text-gray-600">
                      Create a custom report with specific parameters
                    </p>
                  </div>
                </div>
              </button>

              <button className="border border-gray-200 rounded-lg p-4 text-left hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Export Data</h3>
                    <p className="text-sm text-gray-600">
                      Export data in CSV, Excel, or PDF format
                    </p>
                  </div>
                </div>
              </button>

              <button className="border border-gray-200 rounded-lg p-4 text-left hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Schedule Reports
                    </h3>
                    <p className="text-sm text-gray-600">
                      Set up automated report generation
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminReportsPage;
