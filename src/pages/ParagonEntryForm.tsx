import  { useState } from 'react';
import { Star, Diamond } from 'lucide-react';
import paragon from '../assets/Paragonrestlogo.jpg'

const ParagonEntryForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    numberOfPersons: '1',
    seatPreference: ''
  });

  const handleInputChange = (e:any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e:any) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-red-50 to-amber-100">
      <div className="container mx-auto px-4 py-8">
        {/* Logo Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-r from-red-600 to-red-700 rounded-3xl shadow-2xl mb-6 border-4 border-amber-200/50 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"></div>
            
            {/* Main Logo */}
            <img 
              src= {paragon}
              alt="Paragon Logo" 
              className="w-28 h-28 relative z-10 object-contain rounded-2xl"
            />
            
            {/* Optional: Small decorative icons around */}
            <Star className="w-4 h-4 text-amber-300 absolute top-2 right-2 animate-pulse" />
            <Diamond className="w-3 h-3 text-amber-200 absolute bottom-2 left-2 animate-bounce" style={{animationDelay: '0.5s'}} />
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-red-600 via-red-700 to-red-800 bg-clip-text text-transparent mb-3">
            PARAGON
          </h1>
          <p className="text-black-800 text-xl font-medium">Entry Queue System</p>
          <div className="w-32 h-1 bg-gradient-to-r from-red-500 via-red-600 to-red-700 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Form Section */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-red-200/30 p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-black-800 mb-3">Join the Queue</h2>
              <p className="text-black-700 text-lg">Register your entry details</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="block text-black-800 font-semibold text-lg">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  className="w-full bg-amber-50/50 backdrop-blur-sm border-2 border-red-200 rounded-2xl px-6 py-4 text-black-900 placeholder-black-400 focus:border-black-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all duration-300 text-lg"
                  required
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label className="block text-black-800 font-semibold text-lg">
                  Phone Number
                </label>
                <div className="flex">
                  <div className="flex items-center bg-amber-50/50 backdrop-blur-sm border-2 border-red-200 border-r-0 rounded-l-2xl px-4 py-4">
                    <span className="text-green-600 text-xl mr-2">🇮🇳</span>
                    <span className="text-black-800 font-medium">+91</span>
                  </div>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="flex-1 bg-amber-50/50 backdrop-blur-sm border-2 border-red-200 rounded-r-2xl px-6 py-4 text-black-900 placeholder-black-400 focus:border-black-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all duration-300 text-lg"
                    required
                  />
                </div>
              </div>

              {/* Number of Persons */}
              <div className="space-y-2">
                <label className="block text-black-800 font-semibold text-lg">
                  Number of Persons
                </label>
               <select
                  name="numberOfPersons"
                  value={formData.numberOfPersons}
                  onChange={handleInputChange}
                  className="w-full bg-amber-50/50 backdrop-blur-sm border-2 border-red-200 rounded-2xl px-6 py-4 text-black-900 focus:border-black-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all duration-300 text-lg appearance-none cursor-pointer [&>option]:bg-amber-50 [&>option]:text-red-900 [&>option]:py-2"
                  style={{
                    backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23991b1b' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")",
                    backgroundPosition: "right 1.5rem center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "1.5em 1.5em",
                    colorScheme: "light"
                  }}
                  required
                >
                  <option value="1" className="bg-amber-50 text-red-900">1 Person</option>
                  <option value="2" className="bg-amber-50 text-red-900">2 Persons</option>
                  <option value="3" className="bg-amber-50 text-red-900">3 Persons</option>
                  <option value="4" className="bg-amber-50 text-red-900">4 Persons</option>
                  <option value="5" className="bg-amber-50 text-red-900">5 Persons</option>
                  <option value="6" className="bg-amber-50 text-red-900">6 Persons</option>
                  <option value="7" className="bg-amber-50 text-red-900">7 Persons</option>
                  <option value="8" className="bg-amber-50 text-red-900">8 Persons</option>
                  <option value="9" className="bg-amber-50 text-red-900">9 Persons</option>
                  <option value="10" className="bg-amber-50 text-red-900">10+ Persons</option>
                </select>
              </div>

              {/* Seat Preference */}
              <div className="space-y-2">
                <label className="block text-black-800 font-semibold text-lg">
                  Seat Preference
                </label>
                <select
                  name="seatPreference"
                  value={formData.seatPreference}
                  onChange={handleInputChange}
                  className="w-full bg-amber-50/50 backdrop-blur-sm border-2 border-red-200 rounded-2xl px-6 py-4 text-red-900 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 transition-all duration-300 text-lg appearance-none cursor-pointer [&>option]:bg-amber-50 [&>option]:text-red-900 [&>option]:py-2"
                  style={{
                    backgroundImage: "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%23991b1b' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e\")",
                    backgroundPosition: "right 1.5rem center",
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "1.5em 1.5em",
                    colorScheme: "light"
                  }}
                  required
                >
                  <option value="" className="bg-amber-50 text-black-600">Select seat preference</option>
                  <option value="front" className="bg-amber-50 text-black-900">Front Section</option>
                  <option value="middle" className="bg-amber-50 text-black-900">Middle Section</option>
                  <option value="back" className="bg-amber-50 text-black-900">Back Section</option>
                  <option value="vip" className="bg-amber-50 text-black-900">VIP Section</option>
                  <option value="balcony" className="bg-amber-50 text-black-900">Balcony</option>
                  <option value="ground" className="bg-amber-50 text-black-900">Ground Floor</option>
                  <option value="any" className="bg-amber-50 text-black-900">Any Available</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="pt-6">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-600 via-red-700 to-red-800 hover:from-red-700 hover:via-red-800 hover:to-red-900 text-white font-bold py-5 px-8 rounded-2xl text-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-2xl shadow-lg border-2 border-red-300/30"
                >
                  Join Queue
                </button>
              </div>

              {/* Queue Status Info */}
              <div className="mt-8 p-6 bg-black-50/80 backdrop-blur-sm rounded-2xl border border-black-200/50">
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-4 text-black-700">
                    <div className="flex items-center">
                      <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      <span className="text-sm">Queue Active</span>
                    </div>
                    <div className="w-px h-4 bg-black-400"></div>
                    <div className="flex items-center">
                      <span className="text-sm">Estimated Wait: 15-20 mins</span>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParagonEntryForm;