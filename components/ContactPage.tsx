import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const ContactPage: React.FC = () => {
  return (
    <section className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-sm font-bold tracking-widest text-primary-600 uppercase mb-3">Get in Touch</h2>
            <h1 className="font-serif text-4xl md:text-5xl text-stone-900 font-medium mb-6">Plan Your Dream Trip</h1>
            <p className="text-stone-600 text-lg mb-10 leading-relaxed">
              Ready to experience Sri Lanka? Fill out the form, and our travel specialists will get back to you within 24 hours with a custom proposal.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-lg">Call Us</h3>
                  <p className="text-stone-500">+94 11 234 5678</p>
                  <p className="text-stone-500">+94 77 123 4567</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-lg">Email Us</h3>
                  <p className="text-stone-500">hello@travelwithme.lk</p>
                  <p className="text-stone-500">bookings@travelwithme.lk</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center flex-shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 text-lg">Visit Us</h3>
                  <p className="text-stone-500">
                    No. 123, Galle Road,<br />
                    Colombo 03, Sri Lanka
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-stone-50 p-8 md:p-10 rounded-3xl shadow-sm border border-stone-100">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-stone-700 mb-2">First Name</label>
                  <input type="text" id="firstName" className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-stone-700 mb-2">Last Name</label>
                  <input type="text" id="lastName" className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-stone-700 mb-2">Email Address</label>
                <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="destination" className="block text-sm font-medium text-stone-700 mb-2">Interested Destination</label>
                <select id="destination" className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all bg-white">
                  <option value="">Select a destination</option>
                  <option value="Sigiriya">Sigiriya</option>
                  <option value="Ella">Ella</option>
                  <option value="Jaffna">Jaffna</option>
                  <option value="Kandy">Kandy</option>
                  <option value="South Coast">South Coast</option>
                  <option value="Multiple">Multiple Locations</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-stone-700 mb-2">Message</label>
                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-stone-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all" placeholder="Tell us about your travel plans, dates, and preferences..."></textarea>
              </div>

              <button type="button" className="w-full bg-stone-900 text-white font-semibold py-4 rounded-lg hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-lg">
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};