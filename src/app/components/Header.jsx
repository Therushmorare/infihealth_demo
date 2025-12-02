import React, { useState } from 'react';
import { User, Calendar, FileText, Activity, Pill, Bell, Settings, Search, X, ChevronDown } from 'lucide-react';
import InfinityHeartLogo from './Logo.jsx';

const Header = ({ patient, activeTab, setActiveTab }) => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

  // Sample patient data for search
  const allPatients = [
    { id: 1, name: 'Nombuso Simelane', mrn: 'MRN-001234', dob: '1985-03-15', status: 'active' },
    { id: 2, name: 'Michael Chen', mrn: 'MRN-001235', dob: '1972-08-22', status: 'active' },
    { id: 3, name: 'Emily Rodriguez', mrn: 'MRN-001236', dob: '1990-11-05', status: 'active' },
    { id: 4, name: 'James Wilson', mrn: 'MRN-001237', dob: '1965-06-30', status: 'active' },
    { id: 5, name: 'Lisa Anderson', mrn: 'MRN-001238', dob: '1988-02-14', status: 'active' },
  ];

  const filteredPatients = allPatients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.mrn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePatientSelect = (selectedPatient) => {
    console.log('Selected patient:', selectedPatient);
    setShowSearch(false);
    setSearchQuery('');
    setShowResults(false);
  };

  return (
    <header className="bg-gradient-to-br from-blue-50 to-blue-100 shadow-lg border-b border-blue-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          {/* Left side - Logo & Doctor info */}
          <div className="flex items-center space-x-6">
            <InfinityHeartLogo />
            <div className="h-8 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent"></div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-200">
                  <User className="h-7 w-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-sm text-gray-700 font-medium">Welcome back,</h1>
                <p className="text-lg font-semibold text-gray-900">Dr. Mpembe</p>
              </div>
            </div>
          </div>

          {/* Center - Current Patient & Search */}
          <div className="flex items-center space-x-4">
            {/* Current Patient Display */}
            {patient && !showSearch && (
              <div className="flex items-center space-x-3 bg-white rounded-xl px-4 py-2 shadow-md border border-blue-200">
                <div className="h-10 w-10 bg-gradient-to-br from-teal-400 to-teal-500 rounded-lg flex items-center justify-center">
                  <User className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Current Patient</p>
                  <p className="text-sm font-semibold text-gray-900">{patient?.name || 'Sarah Johnson'}</p>
                </div>
                <button
                  onClick={() => setShowSearch(true)}
                  className="ml-2 text-gray-400 hover:text-blue-600 transition-colors"
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            )}

            {/* Search Bar */}
            {showSearch ? (
              <div className="relative">
                <div className="flex items-center bg-white rounded-xl shadow-lg border-2 border-blue-300 overflow-hidden">
                  <div className="pl-4 pr-2">
                    <Search className="h-5 w-5 text-blue-500" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search by name or MRN..."
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowResults(true);
                    }}
                    onFocus={() => setShowResults(true)}
                    className="py-3 px-2 w-80 focus:outline-none text-gray-900 placeholder-gray-400"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setShowSearch(false);
                      setSearchQuery('');
                      setShowResults(false);
                    }}
                    className="px-3 py-3 hover:bg-gray-100 transition-colors"
                  >
                    <X className="h-4 w-4 text-gray-400" />
                  </button>
                </div>

                {/* Search Results Dropdown */}
                {showResults && searchQuery && (
                  <div className="absolute top-full mt-2 w-full bg-white rounded-xl shadow-2xl border border-gray-200 max-h-96 overflow-y-auto z-50">
                    {filteredPatients.length > 0 ? (
                      <div className="py-2">
                        <div className="px-4 py-2 text-xs text-gray-500 font-medium">
                          {filteredPatients.length} {filteredPatients.length === 1 ? 'result' : 'results'} found
                        </div>
                        {filteredPatients.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => handlePatientSelect(p)}
                            className="w-full flex items-center space-x-3 px-4 py-3 hover:bg-blue-50 transition-colors text-left"
                          >
                            <div className="h-10 w-10 bg-gradient-to-br from-teal-400 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                              <User className="h-5 w-5 text-white" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-semibold text-gray-900 truncate">{p.name}</p>
                              <div className="flex items-center space-x-2 text-xs text-gray-500">
                                <span>{p.mrn}</span>
                                <span>•</span>
                                <span>DOB: {new Date(p.dob).toLocaleDateString()}</span>
                              </div>
                            </div>
                            <div className="flex-shrink-0">
                              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                                {p.status}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      <div className="px-4 py-8 text-center">
                        <div className="h-12 w-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <Search className="h-6 w-6 text-gray-400" />
                        </div>
                        <p className="text-sm text-gray-500">No patients found</p>
                        <p className="text-xs text-gray-400 mt-1">Try searching by name or MRN</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => setShowSearch(true)}
                className="flex items-center space-x-2 bg-white hover:bg-blue-50 text-gray-700 hover:text-blue-600 px-4 py-2 rounded-xl transition-all duration-200 shadow-md border border-gray-200"
              >
                <Search className="h-4 w-4" />
                <span className="text-sm font-medium">Search Patients</span>
              </button>
            )}
          </div>

          {/* Right side - Notifications & Settings */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <button className="p-3 text-gray-500 hover:text-blue-600 hover:bg-white rounded-xl transition-all duration-200 relative group shadow-sm">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
                <div className="absolute inset-0 rounded-xl bg-blue-100 opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
              </button>
            </div>
            <button className="p-3 text-gray-500 hover:text-blue-600 hover:bg-white rounded-xl transition-all duration-200 relative group shadow-sm">
              <Settings className="h-5 w-5" />
              <div className="absolute inset-0 rounded-xl bg-blue-100 opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1 pb-0 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: Activity, color: 'blue' },
            { id: 'medical-records', label: 'Medical Records', icon: FileText, color: 'purple' },
            { id: 'medications', label: 'Medications', icon: Pill, color: 'orange' },
          ].map(tab => {
            const isActive = activeTab === tab.id;
            const colorClasses = {
              blue: isActive ? 'bg-blue-500 text-white shadow-lg shadow-blue-200' : 'text-gray-600 hover:bg-white hover:text-blue-600',
              green: isActive ? 'bg-green-500 text-white shadow-lg shadow-green-200' : 'text-gray-600 hover:bg-white hover:text-green-600',
              purple: isActive ? 'bg-purple-500 text-white shadow-lg shadow-purple-200' : 'text-gray-600 hover:bg-white hover:text-purple-600',
              orange: isActive ? 'bg-orange-500 text-white shadow-lg shadow-orange-200' : 'text-gray-600 hover:bg-white hover:text-orange-600',
              red: isActive ? 'bg-red-500 text-white shadow-lg shadow-red-200' : 'text-gray-600 hover:bg-white hover:text-red-600'
            };

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-3 px-4 rounded-t-xl font-medium text-sm transition-all duration-300 transform hover:scale-105 relative group min-w-max ${colorClasses[tab.color]}`}
              >
                <tab.icon className="h-4 w-4" />
                <span>{tab.label}</span>
                {isActive && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent rounded-full"></div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Backdrop for search results */}
      {showResults && searchQuery && (
        <div
          className="fixed inset-0 bg-opacity-20 backdrop-blur-sm z-40"
          onClick={() => setShowResults(false)}
        ></div>
      )}
    </header>
  );
};

export default Header;