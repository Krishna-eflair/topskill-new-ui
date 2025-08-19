import { ArrowRight, Briefcase, CheckCircle, Filter, Search, Shield, Star, TrendingUp, Users, Zap } from "lucide-react";
import Link from "next/link";
import React from "react";
import WebsiteLayout from "../components/layouts/WebsiteLayout";

const RecruiterPage: React.FC = () => {
  return (
    <WebsiteLayout title="For Recruiters">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              Find Your <span className="text-[#336AEA]">Perfect Hire</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Access a pool of verified, skilled professionals. Post jobs, review candidates, 
              and make the perfect hire with our advanced recruitment platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup/recruiter"
                className="bg-[#336AEA] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Start Hiring
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/login/recruiter"
                className="border-2 border-[#336AEA] text-[#336AEA] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#336AEA] hover:text-white transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Sign In
                <Briefcase size={20} />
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
              Why Choose TopSkill for Hiring?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We provide the tools and platform you need to find and hire the best talent efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Search size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Advanced Search</h3>
              <p className="text-gray-600">
                Find candidates with specific skills, experience, and qualifications using our powerful search filters.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Shield size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Verified Candidates</h3>
              <p className="text-gray-600">
                All candidates are verified and vetted to ensure quality and authenticity of their profiles.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Users size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Direct Communication</h3>
              <p className="text-gray-600">
                Connect directly with candidates without intermediaries for faster hiring decisions.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Filter size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Smart Matching</h3>
              <p className="text-gray-600">
                Our AI algorithm automatically matches your job requirements with qualified candidates.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <TrendingUp size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Analytics & Reports</h3>
              <p className="text-gray-600">
                Track your hiring metrics and get insights to optimize your recruitment process.
              </p>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Zap size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Quick Hiring</h3>
              <p className="text-gray-600">
                Reduce time-to-hire with streamlined processes and automated candidate matching.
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
              Get started with hiring in just a few simple steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Post Your Job</h3>
              <p className="text-gray-600">
                Create detailed job postings with requirements, responsibilities, and company information.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Review Candidates</h3>
              <p className="text-gray-600">
                Get matched with qualified candidates and review their profiles, skills, and experience.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Hire the Best</h3>
              <p className="text-gray-600">
                Connect with candidates, conduct interviews, and make the perfect hire for your team.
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
              Hear from companies who found their perfect hires through TopSkill.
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
                "TopSkill helped us find exceptional candidates quickly. The matching algorithm is incredibly accurate!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  T
                </div>
                <div>
                  <div className="font-semibold text-gray-900">TechCorp</div>
                  <div className="text-sm text-gray-600">Software Company</div>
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
                "We reduced our time-to-hire by 60% using TopSkill's platform and found better quality candidates."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  I
                </div>
                <div>
                  <div className="font-semibold text-gray-900">InnovateCo</div>
                  <div className="text-sm text-gray-600">Startup</div>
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
                "The direct communication feature made the hiring process so much more efficient and personal."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#336AEA] rounded-full flex items-center justify-center text-white font-semibold">
                  D
                </div>
                <div>
                  <div className="font-semibold text-gray-900">DataFlow</div>
                  <div className="text-sm text-gray-600">Data Analytics</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple Pricing
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the plan that works best for your hiring needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Starter</h3>
              <div className="text-4xl font-bold text-[#336AEA] mb-6">$99<span className="text-lg text-gray-600">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Up to 5 job postings</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Basic candidate search</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Email support</span>
                </li>
              </ul>
              <Link
                href="/signup/recruiter"
                className="w-full bg-[#336AEA] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#336AEA] relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#336AEA] text-white px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional</h3>
              <div className="text-4xl font-bold text-[#336AEA] mb-6">$199<span className="text-lg text-gray-600">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Up to 20 job postings</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Advanced candidate search</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Priority support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Analytics dashboard</span>
                </li>
              </ul>
              <Link
                href="/signup/recruiter"
                className="w-full bg-[#336AEA] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Get Started
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Enterprise</h3>
              <div className="text-4xl font-bold text-[#336AEA] mb-6">Custom</div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Unlimited job postings</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Full platform access</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Dedicated support</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle size={16} className="text-green-500" />
                  <span className="text-gray-600">Custom integrations</span>
                </li>
              </ul>
              <Link
                href="/contact"
                className="w-full bg-[#336AEA] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 flex items-center justify-center gap-2"
              >
                Contact Sales
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#336AEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Find Your Perfect Hire?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of companies who trust TopSkill to find and hire exceptional talent.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup/recruiter"
              className="bg-white text-[#336AEA] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Start Hiring
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/login/recruiter"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#336AEA] transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Sign In
              <Briefcase size={20} />
            </Link>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
};

export default RecruiterPage; 