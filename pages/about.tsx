import { Award, Globe, Heart, Target, Users, Zap } from "lucide-react";
import React from "react";
import WebsiteLayout from "../components/layouts/WebsiteLayout";

const AboutPage: React.FC = () => {
  return (
    <WebsiteLayout title="About Us">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            About <span className="text-[#336AEA]">TopSkill</span>
            </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to revolutionize how talented professionals connect with great opportunities 
            and how companies find their perfect candidates.
            </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                TopSkill was founded with a simple yet powerful vision: to create a world where 
                every talented professional can find their dream opportunity and every company can 
                discover the perfect candidate.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We believe that talent knows no boundaries, and opportunities should be accessible 
                to everyone regardless of their background or location. Our platform bridges the gap 
                between exceptional talent and innovative companies.
              </p>
              <p className="text-lg text-gray-600">
                Through advanced technology, personalized matching, and a commitment to quality, 
                we're building the future of professional networking and recruitment.
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#336AEA]/10 to-purple-100 p-8 rounded-2xl">
              <div className="text-center">
                <Target size={64} className="text-[#336AEA] mx-auto mb-4" />
                <h3 className="text-2xl font-semibold text-gray-900 mb-2">Connecting Talent</h3>
                <p className="text-gray-600">Bridging the gap between professionals and opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These core values guide everything we do and shape our company culture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Heart size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">People First</h3>
              <p className="text-gray-600">
                We prioritize the needs and aspirations of our users. Every feature and decision 
                is made with our community in mind.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Zap size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Innovation</h3>
              <p className="text-gray-600">
                We constantly push the boundaries of what's possible in recruitment technology, 
                always seeking better ways to connect people.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Award size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Excellence</h3>
              <p className="text-gray-600">
                We strive for excellence in everything we do, from our platform quality to 
                our customer service and user experience.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Globe size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Inclusivity</h3>
              <p className="text-gray-600">
                We believe in creating opportunities for everyone, regardless of background, 
                location, or experience level.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Users size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Community</h3>
              <p className="text-gray-600">
                We foster a supportive community where professionals can grow, learn, 
                and succeed together.
              </p>
      </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center mb-6">
                <Target size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Results-Driven</h3>
              <p className="text-gray-600">
                We focus on delivering measurable results and tangible value to our users 
                and partners.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Numbers that tell our story of growth and success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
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
            <div>
              <div className="text-4xl font-bold text-[#336AEA] mb-2">50+</div>
              <div className="text-gray-600">Countries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The passionate individuals behind TopSkill's mission to connect talent with opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 text-center">
              <div className="w-20 h-20 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                JD
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">John Davis</h3>
              <p className="text-[#336AEA] font-medium mb-2">CEO & Founder</p>
              <p className="text-gray-600 text-sm">
                Former tech executive with 15+ years experience in talent acquisition and HR technology.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 text-center">
              <div className="w-20 h-20 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                SM
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sarah Martinez</h3>
              <p className="text-[#336AEA] font-medium mb-2">CTO</p>
              <p className="text-gray-600 text-sm">
                Expert in AI and machine learning with a passion for building scalable platforms.
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 text-center">
              <div className="w-20 h-20 bg-[#336AEA] rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                MK
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Michael Kim</h3>
              <p className="text-[#336AEA] font-medium mb-2">Head of Product</p>
              <p className="text-gray-600 text-sm">
                Product leader focused on creating exceptional user experiences and innovative features.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#336AEA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Be part of the revolution in talent acquisition and professional networking. 
            Whether you're a professional looking for opportunities or a company seeking talent, 
            we're here to help you succeed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
                href="/signup/talent"
              className="bg-white text-[#336AEA] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors duration-200 inline-flex items-center justify-center"
              >
                Join as Talent
            </a>
            <a
                href="/signup/recruiter"
              className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#336AEA] transition-colors duration-200 inline-flex items-center justify-center"
              >
                Join as Recruiter
            </a>
            </div>
        </div>
      </section>
    </WebsiteLayout>
  );
};

export default AboutPage; 