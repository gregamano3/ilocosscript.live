import React from 'react';
import { Users, Award, Clock, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Users, number: '50+', label: 'Happy Clients' },
    { icon: Award, number: '100+', label: 'Projects Completed' },
    { icon: Clock, number: '24/7', label: 'Support Available' },
    { icon: Heart, number: '5★', label: 'Client Satisfaction' }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About IlocosScript
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We are a passionate team of web developers based in the Philippines, 
              specializing in creating modern, responsive websites and web applications 
              that help businesses thrive in the digital world.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our expertise spans across the latest web technologies including React, 
              Next.js, TypeScript, and modern CSS frameworks. We believe in delivering 
              not just websites, but digital experiences that engage users and drive results.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-gray-600">
                  <strong className="text-gray-900">Modern Technologies:</strong> We use cutting-edge tools and frameworks to ensure your website is fast, secure, and scalable.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-purple-600 rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-gray-600">
                  <strong className="text-gray-900">Client-Focused Approach:</strong> Your success is our priority. We work closely with you throughout the entire development process.
                </p>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-indigo-600 rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-gray-600">
                  <strong className="text-gray-900">Ongoing Support:</strong> We provide continuous maintenance and support to keep your website running smoothly.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg mx-auto mb-4">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;