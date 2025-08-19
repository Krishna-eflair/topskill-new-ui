import { Edit, Eye, MoreVertical, Search, Trash, Users } from "lucide-react";
import { NextPage } from "next";
import { useState } from "react";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

interface Recruiter {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  jobsPosted: number;
  hires: number;
  status: 'active' | 'inactive' | 'suspended';
  joinedDate: string;
  avatar?: string;
}

const AdminRecruitersPage: NextPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  // Mock data for recruiters
  const recruiters: Recruiter[] = [
    {
      id: "1",
      firstName: "John",
      lastName: "Smith",
      email: "john.smith@techcorp.com",
      company: "TechCorp Inc.",
      jobsPosted: 15,
      hires: 8,
      status: "active",
      joinedDate: "2024-01-15"
    },
    {
      id: "2",
      firstName: "Sarah",
      lastName: "Johnson",
      email: "sarah.j@innovate.co",
      company: "Innovate Solutions",
      jobsPosted: 22,
      hires: 12,
      status: "active",
      joinedDate: "2023-11-20"
    },
    {
      id: "3",
      firstName: "Mike",
      lastName: "Davis",
      email: "m.davis@startup.io",
      company: "StartupXYZ",
      jobsPosted: 8,
      hires: 3,
      status: "inactive",
      joinedDate: "2024-02-10"
    },
    {
      id: "4",
      firstName: "Emily",
      lastName: "Chen",
      email: "emily.chen@bigtech.com",
      company: "BigTech Corp",
      jobsPosted: 35,
      hires: 25,
      status: "active",
      joinedDate: "2023-08-05"
    },
    {
      id: "5",
      firstName: "David",
      lastName: "Wilson",
      email: "david.w@consulting.firm",
      company: "Wilson Consulting",
      jobsPosted: 5,
      hires: 1,
      status: "suspended",
      joinedDate: "2024-03-01"
    }
  ];

  const filteredRecruiters = recruiters
    .filter(recruiter => {
      const matchesSearch = 
        `${recruiter.firstName} ${recruiter.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recruiter.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        recruiter.company.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === "all" || recruiter.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
        case "company":
          return a.company.localeCompare(b.company);
        case "jobs":
          return b.jobsPosted - a.jobsPosted;
        case "hires":
          return b.hires - a.hires;
        case "joined":
          return new Date(b.joinedDate).getTime() - new Date(a.joinedDate).getTime();
        default:
          return 0;
      }
    });

  const getStatusBadge = (status: string) => {
    const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case "active":
        return `${baseClasses} bg-green-100 text-green-800`;
      case "inactive":
        return `${baseClasses} bg-gray-100 text-gray-800`;
      case "suspended":
        return `${baseClasses} bg-red-100 text-red-800`;
      default:
        return baseClasses;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <DashboardLayout userType="admin">
      <div className="p-2">
        <div className="space-y-6">
          {/* Header */}
          {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Recruiters</h1>
              <p className="text-gray-600">Manage all recruiters on your platform</p>
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <UserPlus className="w-4 h-4" />
              Add Recruiter
            </button>
          </div> */}

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Recruiters</p>
                  <p className="text-2xl font-bold text-gray-900">{recruiters.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Active Recruiters</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {recruiters.filter(r => r.status === 'active').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Jobs Posted</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {recruiters.reduce((sum, r) => sum + r.jobsPosted, 0)}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Hires</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {recruiters.reduce((sum, r) => sum + r.hires, 0)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters and Search */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search recruiters by name, email, or company..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div className="flex gap-3">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Status</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                  <option value="suspended">Suspended</option>
                </select>
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="name">Sort by Name</option>
                  <option value="company">Sort by Company</option>
                  <option value="jobs">Sort by Jobs Posted</option>
                  <option value="hires">Sort by Hires</option>
                  <option value="joined">Sort by Join Date</option>
                </select>
              </div>
            </div>
          </div>

          {/* Recruiters Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Recruiter</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Company</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Jobs Posted</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Successful Hires</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Joined</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredRecruiters.map((recruiter) => (
                    <tr key={recruiter.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-blue-600">
                              {recruiter.firstName[0]}{recruiter.lastName[0]}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {recruiter.firstName} {recruiter.lastName}
                            </p>
                            <p className="text-sm text-gray-500">{recruiter.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-900">{recruiter.company}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-900">{recruiter.jobsPosted}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-900">{recruiter.hires}</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={getStatusBadge(recruiter.status)}>
                          {recruiter.status.charAt(0).toUpperCase() + recruiter.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-600">{formatDate(recruiter.joinedDate)}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <button className="p-1 text-gray-400 hover:text-blue-600 transition-colors">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-green-600 transition-colors">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-red-600 transition-colors">
                            <Trash className="w-4 h-4" />
                          </button>
                          <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {filteredRecruiters.length === 0 && (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No recruiters found matching your criteria.</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              Showing {filteredRecruiters.length} of {recruiters.length} recruiters
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                Previous
              </button>
              <button className="px-3 py-2 bg-blue-600 text-white rounded-lg">1</button>
              <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                2
              </button>
              <button className="px-3 py-2 border border-gray-300 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AdminRecruitersPage;