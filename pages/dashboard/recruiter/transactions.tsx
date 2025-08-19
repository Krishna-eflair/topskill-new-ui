import { CreditCard } from "lucide-react";
import { NextPage } from "next";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

const RecruiterTransactionsPage: NextPage = () => {
  return (
    <DashboardLayout userType="recruiter">
      <div className="p-2">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Payment History
            </h2>
            <div className="flex gap-2">
              <select className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                <option>All Transactions</option>
                <option>Successful</option>
                <option>Pending</option>
                <option>Failed</option>
              </select>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                Download CSV
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CreditCard className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-sm text-green-600">Total Spent</p>
                  <p className="text-2xl font-bold text-green-800">$2,450</p>
                </div>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CreditCard className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-sm text-blue-600">This Month</p>
                  <p className="text-2xl font-bold text-blue-800">$450</p>
                </div>
              </div>
            </div>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <CreditCard className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-sm text-purple-600">
                    Active Subscriptions
                  </p>
                  <p className="text-2xl font-bold text-purple-800">3</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Premium Job Posting
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Job posting for Senior React Developer
                    </p>
                    <p className="text-gray-500 text-sm">
                      Transaction ID: TXN-2024-001
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$150.00</p>
                  <p className="text-sm text-green-600">Completed</p>
                  <p className="text-sm text-gray-500">March 15, 2024</p>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Candidate Search Credits
                    </h3>
                    <p className="text-gray-600 text-sm">
                      50 search credits for candidate discovery
                    </p>
                    <p className="text-gray-500 text-sm">
                      Transaction ID: TXN-2024-002
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$75.00</p>
                  <p className="text-sm text-green-600">Completed</p>
                  <p className="text-sm text-gray-500">March 10, 2024</p>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Monthly Subscription
                    </h3>
                    <p className="text-gray-600 text-sm">
                      Recruiter Pro Plan - Monthly
                    </p>
                    <p className="text-gray-500 text-sm">
                      Transaction ID: TXN-2024-003
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-900">$99.00</p>
                  <p className="text-sm text-yellow-600">Pending</p>
                  <p className="text-sm text-gray-500">March 20, 2024</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default RecruiterTransactionsPage;
