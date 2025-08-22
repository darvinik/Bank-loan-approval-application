import React, { useState } from 'react';
import { Phone, Shield, CheckCircle, CreditCard, Home, Car, GraduationCap, Building, Users, Award, Clock, DollarSign } from 'lucide-react';

const QuickApproveLoanApp = () => {
  const [currentScreen, setCurrentScreen] = useState('landing');
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [formData, setFormData] = useState({
    dob: { day: '', month: '', year: '' },
    incomeSource: 'Salaried'
  });

  const loanTypes = [
    {
      icon: <Home className="w-8 h-8" />,
      title: "Home Loans",
      description: "Fulfill your dream of owning a home with competitive rates starting from 8.5% p.a.",
      features: ["Up to ₹5 Crore", "Tenure up to 30 years", "Minimal documentation"]
    },
    {
      icon: <Car className="w-8 h-8" />,
      title: "Auto Loans",
      description: "Drive your dream car with easy financing options and quick approvals.",
      features: ["Up to 90% financing", "Flexible EMIs", "New & used cars"]
    },
    {
      icon: <CreditCard className="w-8 h-8" />,
      title: "Personal Loans",
      description: "Meet your personal financial needs with unsecured loans up to ₹25 Lakhs.",
      features: ["Instant approval", "No collateral", "Competitive rates"]
    },
    {
      icon: <GraduationCap className="w-8 h-8" />,
      title: "Education Loans",
      description: "Invest in your future with education loans for higher studies in India & abroad.",
      features: ["100% financing", "Moratorium period", "Tax benefits"]
    }
  ];

  const bankFeatures = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Instant Approval",
      description: "Get loan approval in minutes, not days"
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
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

  const handleMobileSubmit = () => {
    if (mobileNumber.length === 10) {
      setCurrentScreen('otp');
    }
  };

  const handleOtpSubmit = () => {
    if (otp.length === 6) {
      setCurrentScreen('loanInfo');
    }
  };

  const handleGetStarted = () => {
    setCurrentScreen('mobile');
  };

  const renderLandingPage = () => (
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
            onClick={handleGetStarted}
            className="bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Apply Now
          </button>
          <button 
            onClick={() => setCurrentScreen('loanInfo')}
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

  const renderMobileScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Phone className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Get Started</h2>
          <p className="text-gray-600">Enter your mobile number to begin your loan application</p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mobile Number
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 py-2 border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm rounded-l-lg">
                +91
              </span>
              <input
                type="tel"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none"
                placeholder="Enter 10-digit mobile number"
              />
            </div>
          </div>

          <button
            onClick={handleMobileSubmit}
            disabled={mobileNumber.length !== 10}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-3 rounded-lg font-semibold transition-all duration-300 disabled:cursor-not-allowed"
          >
            Send OTP
          </button>

          <div className="text-center">
            <button 
              onClick={() => setCurrentScreen('landing')}
              className="text-purple-600 hover:text-purple-800 text-sm"
            >
              ← Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderOtpScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Verify OTP</h2>
          <p className="text-gray-600">
            Enter the 6-digit code sent to +91 {mobileNumber}
          </p>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              OTP Code
            </label>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-center text-2xl tracking-widest"
              placeholder="000000"
            />
          </div>

          <button
            onClick={handleOtpSubmit}
            disabled={otp.length !== 6}
            className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 disabled:from-gray-300 disabled:to-gray-400 text-white py-3 rounded-lg font-semibold transition-all duration-300 disabled:cursor-not-allowed"
          >
            Verify & Continue
          </button>

          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">Didn't receive the code?</p>
            <button className="text-purple-600 hover:text-purple-800 text-sm font-medium">
              Resend OTP
            </button>
          </div>

          <div className="text-center">
            <button 
              onClick={() => setCurrentScreen('mobile')}
              className="text-purple-600 hover:text-purple-800 text-sm"
            >
              ← Change Number
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLoanInfoScreen = () => (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-800">QuickApprove</span>
            </div>
            <button 
              onClick={() => setCurrentScreen('application')}
              className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-300"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your Perfect Loan
          </h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            HDFC Bank offers a comprehensive range of loan products designed to meet your every financial need with competitive rates and flexible terms.
          </p>
        </div>
      </div>

      {/* Loan Types */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {loanTypes.map((loan, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-purple-600 mb-4">
                {loan.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{loan.title}</h3>
              <p className="text-gray-600 mb-4 text-sm leading-relaxed">{loan.description}</p>
              <ul className="space-y-2">
                {loan.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-center text-sm text-gray-700">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Why Choose HDFC Bank?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              With over 25 years of banking excellence, we're committed to making your loan journey smooth and hassle-free.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-purple-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">5+ Crore Customers</h3>
              <p className="text-gray-600 text-sm">Trusted by millions across India</p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">6,000+ Branches</h3>
              <p className="text-gray-600 text-sm">Extensive network nationwide</p>
            </div>
            
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Award Winning</h3>
              <p className="text-gray-600 text-sm">Recognized for excellence</p>
            </div>
            
            <div className="text-center">
              <div className="bg-orange-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Secure & Safe</h3>
              <p className="text-gray-600 text-sm">Bank-grade security</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-700 py-16">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-white/90 mb-8">
            Join millions of satisfied customers and get your loan approved in minutes.
          </p>
          <button 
            onClick={() => setCurrentScreen('application')}
            className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Start Your Application
          </button>
        </div>
      </div>
    </div>
  );

  const renderApplicationScreen = () => (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-6">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
            <h2 className="text-2xl font-bold">Welcome! Check your Personal Loan offer</h2>
          </div>

          {/* Form */}
          <div className="p-8">
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {/* Mobile Number */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Your registered mobile number
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 py-2 border border-r-0 border-gray-300 bg-gray-100 text-gray-500 text-sm rounded-l-lg">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={mobileNumber}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-r-lg bg-gray-50"
                    disabled
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">Please have it handy to verify OTP</p>
              </div>

              {/* Date of Birth */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Your Date of Birth
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="DD"
                    value={formData.dob.day}
                    onChange={(e) => setFormData({...formData, dob: {...formData.dob, day: e.target.value.slice(0,2)}})}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-center"
                  />
                  <input
                    type="text"
                    placeholder="MM"
                    value={formData.dob.month}
                    onChange={(e) => setFormData({...formData, dob: {...formData.dob, month: e.target.value.slice(0,2)}})}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-center"
                  />
                  <input
                    type="text"
                    placeholder="YYYY"
                    value={formData.dob.year}
                    onChange={(e) => setFormData({...formData, dob: {...formData.dob, year: e.target.value.slice(0,4)}})}
                    className="px-3 py-2 border border-gray-300 rounded-lg text-center"
                  />
                </div>
                <button className="text-blue-600 text-xs mt-2 hover:underline">
                  Having issues? Click to validate with PAN
                </button>
              </div>

              {/* Income Source */}
              <div className="bg-blue-50 p-6 rounded-lg">
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Your source of income
                </label>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="incomeSource"
                      value="Salaried"
                      checked={formData.incomeSource === 'Salaried'}
                      onChange={(e) => setFormData({...formData, incomeSource: e.target.value})}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-sm">Salaried</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="incomeSource"
                      value="Self Employed"
                      checked={formData.incomeSource === 'Self Employed'}
                      onChange={(e) => setFormData({...formData, incomeSource: e.target.value})}
                      className="w-4 h-4 text-blue-600"
                    />
                    <span className="ml-2 text-sm">Self Employed / Professionals / Business</span>
                  </label>
                </div>
                <div className="bg-yellow-100 border border-yellow-300 rounded p-3 mt-4">
                  <p className="text-xs text-yellow-800">
                    Income verification or salary proof may be required for processing loan request
                  </p>
                </div>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="space-y-4 mb-8">
              <label className="flex items-start space-x-3">
                <input type="checkbox" className="w-4 h-4 text-blue-600 mt-1" />
                <span className="text-sm text-gray-700">
                  I hereby accept that my Personal Data may be held and processed by the bank for availing this{' '}
                  <a href="#" className="text-blue-600 underline">loan and relevant services. I Agree to Perfios T&C</a>
                </span>
              </label>
              
              <label className="flex items-start space-x-3">
                <input type="checkbox" className="w-4 h-4 text-blue-600 mt-1" />
                <span className="text-sm text-gray-700">
                  I hereby allow the bank to process my data for sending me personalized offers on relevant{' '}
                  <a href="#" className="text-blue-600 underline">products and services</a>
                </span>
              </label>
              
              <label className="flex items-start space-x-3">
                <input type="checkbox" className="w-4 h-4 text-blue-600 mt-1" />
                <span className="text-sm text-gray-700">
                  I allow the bank to reach out to me with personalized offers on new products through SMS, WhatsApp, Email and Voice
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="text-center">
              <button className="bg-gray-400 text-white px-8 py-3 rounded-lg font-semibold cursor-not-allowed">
                View Loan Eligibility →
              </button>
            </div>

            {/* Footer Info */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-xs text-gray-500 text-center mb-6">
                Important links related to Product Features, Customer Care, Sachet Portal, Privacy Policy, GRO Details and RBI CMS Portal can be accessed in the <strong>"Help"</strong> section above.
              </p>
              
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-800 mb-6">Essentials for the journey</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <Phone className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Mobile Phone</p>
                  </div>
                  <div className="text-center">
                    <CreditCard className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">PAN Card</p>
                  </div>
                  <div className="text-center">
                    <div className="w-8 h-8 bg-gray-600 rounded mx-auto mb-2 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">📅</span>
                    </div>
                    <p className="text-sm font-medium">Date of Birth</p>
                  </div>
                  <div className="text-center">
                    <Building className="w-8 h-8 text-gray-600 mx-auto mb-2" />
                    <p className="text-sm font-medium">Cheque Book/ Bank Account Details</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Footer */}
      <div className="bg-blue-800 text-white text-center py-4 mt-8">
        <p className="text-sm">© Copyright HDFC Bank Ltd.</p>
      </div>
    </div>
  );

  const screens = {
    landing: renderLandingPage,
    mobile: renderMobileScreen,
    otp: renderOtpScreen,
    loanInfo: renderLoanInfoScreen,
    application: renderApplicationScreen
  };

  return screens[currentScreen]();
};

export default QuickApproveLoanApp;