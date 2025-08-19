import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  Shield,
  Star,
  TrendingUp,
  Users,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import WebsiteLayout from "../components/layouts/WebsiteLayout";

const LandingPage: React.FC = () => {
  return (
    <WebsiteLayout title="Home">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Connect with{" "}
              <span className="text-[#336AEA]">Exceptional Talent</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              TopSkill bridges the gap between talented professionals and
              innovative companies. Find your next opportunity or discover the
              perfect candidate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup/talent"
                className="bg-[#336AEA] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Find Your Next Job
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/signup/recruiter"
                className="border-2 border-[#336AEA] text-[#336AEA] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#336AEA] hover:text-white transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Post a Job
                <Briefcase size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-[#336AEA] mb-2">10K+</div>
              <div className="text-gray-600">Active Professionals</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#336AEA] mb-2">500+</div>
              <div className="text-gray-600">Companies Hiring</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-[#336AEA] mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose TopSkill?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide the tools and platform to connect exceptional talent
              with great opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Users size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Smart Matching
              </h3>
              <p className="text-gray-600">
                Our AI-powered algorithm matches candidates with the perfect
                opportunities based on skills, experience, and preferences.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Shield size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Verified Profiles
              </h3>
              <p className="text-gray-600">
                All profiles are verified and vetted to ensure quality matches
                and trustworthy connections.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Career Growth
              </h3>
              <p className="text-gray-600">
                Access to career development resources, skill assessments, and
                professional networking opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* For Talent Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                For Talented Professionals
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Discover opportunities that match your skills and career goals.
                Build your professional profile and connect with top companies.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-gray-700">
                    Personalized job recommendations
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-gray-700">
                    Skill assessments and certifications
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-gray-700">
                    Direct communication with recruiters
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-gray-700">
                    Career development resources
                  </span>
                </div>
              </div>
              <Link
                href="/signup/talent"
                className="bg-[#336AEA] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 inline-flex items-center gap-2"
              >
                Create Your Profile
                <ArrowRight size={20} />
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 p-8 rounded-2xl">
              <div className="text-center">
                <Users size={64} className="text-[#336AEA] mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  Join 10K+ Professionals
                </h3>
                <p className="text-gray-600">
                  Start your journey to career success today
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* For Recruiters Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 bg-gradient-to-br from-green-100 to-blue-100 p-8 rounded-2xl">
              <div className="text-center">
                <Briefcase size={64} className="text-[#336AEA] mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">
                  500+ Companies Trust Us
                </h3>
                <p className="text-gray-600">
                  Find the perfect candidate for your team
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                For Recruiters & Companies
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                Access a pool of verified, skilled professionals. Post jobs,
                review candidates, and make the perfect hire.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-gray-700">
                    Advanced candidate filtering
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-gray-700">
                    Verified candidate profiles
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-gray-700">
                    Direct messaging with candidates
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={20} className="text-green-500" />
                  <span className="text-gray-700">
                    Analytics and reporting tools
                  </span>
                </div>
              </div>
              <Link
                href="/signup/recruiter"
                className="bg-[#336AEA] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 inline-flex items-center gap-2"
              >
                Start Hiring
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Users Say
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from professionals and companies who found success with
              TopSkill.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                &quot;TopSkill helped me find my dream job within weeks. The
                matching algorithm is incredibly accurate!&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  S
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    Sarah Johnson
                  </div>
                  <div className="text-sm text-gray-600">Software Engineer</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                &quot;As a recruiter, I found the perfect candidates quickly.
                The platform is intuitive and efficient.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  M
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Mike Chen</div>
                  <div className="text-sm text-gray-600">HR Manager</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-yellow-400 fill-current"
                  />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                &quot;The skill assessments helped me showcase my abilities and
                land a great position.&quot;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    Alex Rodriguez
                  </div>
                  <div className="text-sm text-gray-600">Data Analyst</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#336AEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals and companies who trust TopSkill for
            their career and hiring needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup/talent"
              className="bg-white text-[#336AEA] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Join as Talent
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/signup/recruiter"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#336AEA] transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Join as Recruiter
              <Briefcase size={20} />
            </Link>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
};

export default LandingPage;
