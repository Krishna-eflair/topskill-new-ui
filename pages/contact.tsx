import { Clock, Mail, MapPin, MessageSquare, Phone, Send } from "lucide-react";
import React, { useState } from "react";
import WebsiteLayout from "../components/layouts/WebsiteLayout";

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <WebsiteLayout title="Contact Us">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Get in <span className="text-[#336AEA]">Touch</span>
            </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Have questions about TopSkill? We'd love to hear from you. 
            Send us a message and we'll respond as soon as possible.
            </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Email Us</h3>
              <p className="text-gray-600">hello@topskill.com</p>
              <p className="text-gray-600">support@topskill.com</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Call Us</h3>
              <p className="text-gray-600">+1 (555) 123-4567</p>
              <p className="text-gray-600">Mon-Fri 9AM-6PM EST</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-[#336AEA]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={24} className="text-[#336AEA]" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Visit Us</h3>
              <p className="text-gray-600">123 Innovation Drive</p>
              <p className="text-gray-600">San Francisco, CA 94105</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#336AEA] focus:border-transparent transition-colors duration-200"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#336AEA] focus:border-transparent transition-colors duration-200"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#336AEA] focus:border-transparent transition-colors duration-200"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#336AEA] focus:border-transparent transition-colors duration-200"
                    placeholder="Tell us how we can help you..."
                  />
                </div>

                  <button
                    type="submit"
                  className="w-full bg-[#336AEA] text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#336AEA]/90 transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                  <Send size={20} />
                    Send Message
                  </button>
              </form>
            </div>

            {/* Office Information */}
                <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Office</h2>
              <div className="bg-gray-50 p-8 rounded-xl">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center">
                    <MapPin size={20} className="text-[#336AEA]" />
                      </div>
                      <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Main Office</h3>
                    <p className="text-gray-600">
                      123 Innovation Drive<br />
                      San Francisco, CA 94105<br />
                      United States
                    </p>
                      </div>
                    </div>
                    
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center">
                    <Clock size={20} className="text-[#336AEA]" />
                      </div>
                      <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Business Hours</h3>
                    <p className="text-gray-600">
                      Monday - Friday: 9:00 AM - 6:00 PM EST<br />
                      Saturday: 10:00 AM - 2:00 PM EST<br />
                      Sunday: Closed
                    </p>
                      </div>
                    </div>
                    
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#336AEA]/10 rounded-lg flex items-center justify-center">
                    <MessageSquare size={20} className="text-[#336AEA]" />
                      </div>
                      <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">Response Time</h3>
                    <p className="text-gray-600">
                      We typically respond to inquiries within 24 hours during business days.
                    </p>
                  </div>
                  </div>
                </div>

              {/* FAQ Section */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>
                <div className="space-y-4">
                  <div className="border-b border-gray-200 pb-4">
                    <h4 className="font-medium text-gray-900 mb-2">How do I get started with TopSkill?</h4>
                    <p className="text-gray-600 text-sm">
                      Simply create an account and complete your profile. For talent, upload your resume and skills. 
                      For recruiters, set up your company profile and start posting jobs.
                    </p>
                  </div>
                  <div className="border-b border-gray-200 pb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Is TopSkill free to use?</h4>
                    <p className="text-gray-600 text-sm">
                      We offer both free and premium plans. Basic features are free, while advanced features 
                      require a subscription.
                    </p>
                </div>
                  <div className="border-b border-gray-200 pb-4">
                    <h4 className="font-medium text-gray-900 mb-2">How do you verify candidate profiles?</h4>
                    <p className="text-gray-600 text-sm">
                      We use a combination of automated checks and manual verification processes to ensure 
                      all profiles are authentic and accurate.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Find Us</h2>
            <p className="text-xl text-gray-600">
              Visit our office or reach out to us online
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">Interactive map would be embedded here</p>
                <p className="text-sm text-gray-500 mt-2">123 Innovation Drive, San Francisco, CA 94105</p>
            </div>
            </div>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
};

export default ContactPage; 