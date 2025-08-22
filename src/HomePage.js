import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DollarSign, Clock, DollarSign as DollarIcon, Shield, Award } from 'lucide-react';

const bankFeatures = [
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Instant Approval",
    description: "Get loan approval in minutes, not days"
  },
  {
    icon: <DollarIcon className="w-6 h-6" />,
    title: "Competitive Rates",
    description: "Best-in-class interest rates"
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Secure Process",
    description: "Bank-grade security for your data"
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Trusted Partner",
    description: "25+ years of banking excellence"
  }
];

const HomePage = () => {5 
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-700 to-indigo-800 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/5 rounded-full blur-lg animate-bounce"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-white/10 rounded-full blur-md animate-pulse delay-1000"></div>
      </div>

      {/* Header */}
      <nav className="relative z-10 flex justify-between items-center p-6 text-white">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-purple-800" />
          </div>
          <span className="text-2xl font-bold">QuickApprove</span>
        </div>
        <div className="hidden md:flex space-x-8">
          <a href="#" className="hover:text-yellow-300 transition-colors">Home</a>
          <a href="#" className="hover:text-yellow-300 transition-colors">Services</a>
          <a href="#" className="hover:text-yellow-300 transition-colors">About</a>
          <a href="#" className="hover:text-yellow-300 transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 text-center text-white px-6 py-20">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Your Loan, <span className="text-yellow-300">Approved Fast</span>
        </h1>
        <p className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto leading-relaxed opacity-90">
          Experience the future of lending with instant approvals, competitive rates, and zero paperwork hassles.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button 
            onClick={() => navigate('/otp')}
            className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Apply Now
          </button>
          <button 
            onClick={() => navigate('/apply')}
            className="border-2 border-white hover:bg-white hover:text-purple-800 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300"
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Features Section */}
      <div className="relative z-10 bg-white/10 backdrop-blur-sm mx-6 rounded-3xl p-8 mt-20">
        <div className="grid md:grid-cols-4 gap-6">
          {bankFeatures.map((feature, index) => (
            <div key={index} className="text-center text-white">
              <div className="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                {feature.icon}
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm opacity-80">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
