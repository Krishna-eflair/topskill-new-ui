import { Edit, Eye, MapPin, MoreVertical, Search, Star, Trash, UserPlus, Users } from "lucide-react";
import { NextPage } from "next";
import { useState } from "react";
import DashboardLayout from "../../../components/layouts/DashboardLayout";

interface Talent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  title: string;
  location: string;
  experience: string;
  skills: string[];
  applications: number;
  interviews: number;
  rating: number;
  status: 'active' | 'inactive' | 'hired' | 'suspended';
  joinedDate: string;
  avatar?: string;
}

const AdminTalentsPage: NextPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [experienceFilter, setExperienceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  // Mock data for talents
  const talents: Talent[] = [
    {
      id: "1",
      firstName: "Alice",
      lastName: "Johnson",
      email: "alice.johnson@email.com",
      title: "Senior Frontend Developer",
      location: "San Francisco, CA",
      experience: "5+ years",
      skills: ["React", "TypeScript", "Node.js"],
      applications: 12,
      interviews: 8,
      rating: 4.8,
      status: "active",
      joinedDate: "2024-01-10"
    },
    {
      id: "2",
      firstName: "Bob",
      lastName: "Smith",
      email: "bob.smith@email.com",
      title: "Full Stack Engineer",
      location: "New York, NY",
      experience: "3-5 years",
      skills: ["Python", "Django", "React"],
      applications: 8,
      interviews: 5,
      rating: 4.5,
      status: "hired",
      joinedDate: "2023-12-15"
    },
    {
      id: "3",
      firstName: "Carol",
      lastName: "Davis",
      email: "carol.davis@email.com",
      title: "UX/UI Designer",
      location: "Austin, TX",
      experience: "2-3 years",
      skills: ["Figma", "Adobe XD", "Prototyping"],
      applications: 15,
      interviews: 10,
      rating: 4.7,
      status: "active",
      joinedDate: "2024-02-20"
    },
    {
      id: "4",
      firstName: "David",
      lastName: "Wilson",
      email: "david.wilson@email.com",
      title: "DevOps Engineer",
      location: "Seattle, WA",
      experience: "5+ years",
      skills: ["AWS", "Docker", "Kubernetes"],
      applications: 6,
      interviews: 4,
      rating: 4.9,
      status: "active",
      joinedDate: "2023-11-05"
    },
    {
      id: "5",
      firstName: "Emma",
      lastName: "Brown",
      email: "emma.brown@email.com",
      title: "Data Scientist",
      location: "Boston, MA",
      experience: "3-5 years",
      skills: ["Python", "Machine Learning", "SQL"],
      applications: 10,
      interviews: 7,
      rating: 4.6,
      status: "inactive",
      joinedDate: "2024-01-30"
    },
    {
      id: "6",
      firstName: "Frank",
      lastName: "Miller",
      email: "frank.miller@email.com",
      title: "Backend Developer",
      location: "Chicago, IL",
      experience: "1-2 years",
      skills: ["Java", "Spring Boot", "MySQL"],
      applications: 20,
      interviews: 12,
      rating: 4.3,
      status: "active",
      joinedDate: "2024-03-10"
    }
  ];

  const filteredTalents = talents
    .filter(talent => {
      const matchesSearch = 
        `${talent.firstName} ${talent.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        talent.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        talent.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        talent.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = statusFilter === "all" || talent.status === statusFilter;
      const matchesExperience = experienceFilter === "all" || talent.experience === experienceFilter;
      
      return matchesSearch && matchesStatus && matchesExperience;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`);
        case "title":
          return a.title.localeCompare(b.title);
        case "applications":
          return b.applications - a.applications;
        case "rating":
          return b.rating - a.rating;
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
      case "hired":
        return `${baseClasses} bg-blue-100 text-blue-800`;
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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`w-3 h-3 ${
          index < Math.floor(rating)
            ? "text-yellow-400 fill-current"
            : "text-gray-300"
        }`}
      />
    ));
  };

  return (
    <DashboardLayout userType="admin">
      <div className="p-2">
        <div className="space-y-6">
          {/* Header */}
          {/* <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Talents</h1>
              <p className="text-gray-600">Manage all talents on your platform</p>
            </div>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <UserPlus className="w-4 h-4" />
              Add Talent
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
                  <p className="text-sm text-gray-600">Total Talents</p>
                  <p className="text-2xl font-bold text-gray-900">{talents.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Active Talents</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {talents.filter(t => t.status === 'active').length}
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
                  <p className="text-sm text-gray-600">Successfully Hired</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {talents.filter(t => t.status === 'hired').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <Star className="w-5 h-5 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Average Rating</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {(talents.reduce((sum, t) => sum + t.rating, 0) / talents.length).toFixed(1)}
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
                    placeholder="Search talents by name, email, title, or skills..."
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
                  <option value="hired">Hired</option>
                  <option value="suspended">Suspended</option>
                </select>
                
                <select
                  value={experienceFilter}
                  onChange={(e) => setExperienceFilter(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Experience</option>
                  <option value="1-2 years">1-2 years</option>
                  <option value="2-3 years">2-3 years</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="5+ years">5+ years</option>
                </select>
                
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="name">Sort by Name</option>
                  <option value="title">Sort by Title</option>
                  <option value="applications">Sort by Applications</option>
                  <option value="rating">Sort by Rating</option>
                  <option value="joined">Sort by Join Date</option>
                </select>
              </div>
            </div>
          </div>

          {/* Talents Table */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Talent</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Title & Location</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Experience</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Skills</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Applications</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Rating</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Joined</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredTalents.map((talent) => (
                    <tr key={talent.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-purple-600">
                              {talent.firstName[0]}{talent.lastName[0]}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-gray-900">
                              {talent.firstName} {talent.lastName}
                            </p>
                            <p className="text-sm text-gray-500">{talent.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-medium text-gray-900">{talent.title}</p>
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <MapPin className="w-3 h-3" />
                            {talent.location}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-900">{talent.experience}</span>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex flex-wrap gap-1">
                          {talent.skills.slice(0, 2).map((skill, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                          {talent.skills.length > 2 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                              +{talent.skills.length - 2}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <p className="text-gray-900">{talent.applications}</p>
                          <p className="text-xs text-gray-500">{talent.interviews} interviews</p>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1">
                          {renderStars(talent.rating)}
                          <span className="text-sm text-gray-600 ml-1">{talent.rating}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={getStatusBadge(talent.status)}>
                          {talent.status.charAt(0).toUpperCase() + talent.status.slice(1)}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-gray-600">{formatDate(talent.joinedDate)}</span>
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
            
            {filteredTalents.length === 0 && (
              <div className="text-center py-8">
                <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">No talents found matching your criteria.</p>
              </div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-700">
              Showing {filteredTalents.length} of {talents.length} talents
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

export default AdminTalentsPage;