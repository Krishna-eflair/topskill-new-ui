import { ArrowRight, Briefcase, Shield, Star, TrendingUp, Users, Zap } from "lucide-react";
import Link from "next/link";
import React from "react";
import WebsiteLayout from "../components/layouts/WebsiteLayout";

const TalentPage: React.FC = () => {
  return (
    <WebsiteLayout title="For Talent">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Find Your <span className="text-[#336AEA]">Dream Job</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Connect with top companies and discover opportunities that match your skills, 
              experience, and career goals. Join thousands of professionals who trust TopSkill.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup/talent"
                className="bg-[#336AEA] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Create Your Profile
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/login/talent"
                className="border-2 border-[#336AEA] text-[#336AEA] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#336AEA] hover:text-white transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Sign In
                <Users size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose TopSkill?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide the tools and resources you need to advance your career and find the perfect opportunity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Zap size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Smart Matching</h3>
              <p className="text-gray-600">
                Our AI-powered algorithm matches you with opportunities based on your skills, experience, and preferences.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Shield size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Verified Companies</h3>
              <p className="text-gray-600">
                All companies on our platform are verified and vetted to ensure quality opportunities.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Career Growth</h3>
              <p className="text-gray-600">
                Access skill assessments, certifications, and career development resources to advance your career.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Users size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Direct Communication</h3>
              <p className="text-gray-600">
                Connect directly with recruiters and hiring managers without intermediaries.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Briefcase size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Job Alerts</h3>
              <p className="text-gray-600">
                Get personalized job alerts for opportunities that match your criteria and preferences.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Star size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Skill Showcase</h3>
              <p className="text-gray-600">
                Showcase your skills and achievements with our comprehensive profile system.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get started in just a few simple steps and find your next opportunity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Create Your Profile</h3>
              <p className="text-gray-600">
                Sign up and build your professional profile with your skills, experience, and career goals.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Get Matched</h3>
              <p className="text-gray-600">
                Our AI algorithm matches you with relevant job opportunities from verified companies.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Connect & Apply</h3>
              <p className="text-gray-600">
                Connect directly with recruiters and apply to opportunities that interest you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Hear from professionals who found their dream jobs through TopSkill.
            </p>
      </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-current" />
                ))}
          </div>
              <p className="text-gray-700 mb-4">
                "TopSkill helped me find my dream job within weeks. The matching algorithm is incredibly accurate!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  S
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Sarah Johnson</div>
                  <div className="text-sm text-gray-600">Software Engineer at TechCorp</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "The skill assessments helped me showcase my abilities and land a great position."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Alex Rodriguez</div>
                  <div className="text-sm text-gray-600">Data Analyst at DataFlow</div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl">
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">
                "Direct communication with recruiters made the hiring process so much smoother."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  M
                </div>
                <div>
                  <div className="font-semibold text-gray-900">Maria Chen</div>
                  <div className="text-sm text-gray-600">Product Manager at InnovateCo</div>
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
            Ready to Find Your Next Opportunity?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who trust TopSkill to advance their careers and find their dream jobs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup/talent"
              className="bg-white text-[#336AEA] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Create Your Profile
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/login/talent"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#336AEA] transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Sign In
              <Users size={20} />
            </Link>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
};

export default TalentPage; 