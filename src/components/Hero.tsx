import React from 'react';
import { ArrowRight, Code, Smartphone, Globe } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <img 
            src="/public/ilocos script logo 1 (1).png" 
            alt="IlocosScript Logo" 
            className="h-20 w-auto mx-auto mb-6 drop-shadow-lg"
          />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Professional
          <span className="block bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Web Development
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
          Crafting modern, responsive websites and web applications that drive results. 
          From concept to deployment, we bring your digital vision to life.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Get Started
            <ArrowRight className="ml-2 h-5 w-5" />
          </a>
          <a
            href="#portfolio"
            className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-gray-900 transition-all duration-300"
          >
            View Our Work
          </a>
        </div>

        {/* Feature Icons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="flex flex-col items-center text-white/80">
            <Code className="h-12 w-12 mb-4 text-blue-400" />
            <h3 className="text-lg font-semibold mb-2">Custom Development</h3>
            <p className="text-sm text-center">Tailored solutions built with modern technologies</p>
          </div>
          <div className="flex flex-col items-center text-white/80">
            <Smartphone className="h-12 w-12 mb-4 text-purple-400" />
            <h3 className="text-lg font-semibold mb-2">Mobile-First Design</h3>
            <p className="text-sm text-center">Responsive designs that work perfectly on all devices</p>
          </div>
          <div className="flex flex-col items-center text-white/80">
            <Globe className="h-12 w-12 mb-4 text-indigo-400" />
            <h3 className="text-lg font-semibold mb-2">Global Reach</h3>
            <p className="text-sm text-center">Serving clients worldwide with 24/7 support</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;