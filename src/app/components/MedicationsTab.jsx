"use client"

import React, { useState } from 'react';
import { 
  Pill, Search, Filter, Calendar, AlertTriangle, CheckCircle, Clock, X, Eye, Plus,
  Activity, Bell, Shield, History, Zap, Heart, Brain, Droplets,
  ChevronDown, ChevronUp, Settings, AlertCircle, Info
} from 'lucide-react';

const MedicationsTab = () => {
  const sampleMedications = [
    {
      id: 1,
      name: 'Lisinopril',
      genericName: 'Lisinopril',
      brandName: 'Prinivil, Zestril',
      dosage: '10mg',
      frequency: 'Once daily',
      prescribedBy: 'Dr. Sarah Smith',
      specialty: 'Cardiologist',
      startDate: '2024-12-15',
      status: 'active',
      instructions: 'Take with or without food. Best taken at the same time each day.',
      sideEffects: ['Dry cough', 'Dizziness', 'Headache'],
      purpose: 'Blood pressure management',
      category: 'Cardiovascular',
      therapeuticClass: 'ACE Inhibitor',
      refillsRemaining: 3,
      nextRefill: '2025-09-15',
      pharmacy: 'CVS Pharmacy - Main St',
      interactions: ['Potassium supplements', 'NSAIDs'],
      adherenceScore: 92,
      lastTaken: '2025-07-28 08:00',
    },
    {
      id: 2,
      name: 'Metformin',
      genericName: 'Metformin HCl',
      brandName: 'Glucophage',
      dosage: '500mg',
      frequency: 'Twice daily',
      prescribedBy: 'Dr. Michael Wilson',
      specialty: 'Endocrinologist',
      startDate: '2024-10-20',
      status: 'active',
      instructions: 'Take with meals to reduce stomach upset.',
      sideEffects: ['Nausea', 'Diarrhea', 'Stomach upset'],
      purpose: 'Type 2 diabetes management',
      category: 'Endocrine',
      therapeuticClass: 'Biguanide',
      refillsRemaining: 5,
      nextRefill: '2025-08-01',
      pharmacy: 'CVS Pharmacy - Main St',
      interactions: ['Alcohol', 'Contrast dyes'],
      adherenceScore: 88,
      lastTaken: '2025-07-28 19:30',
    },
    {
      id: 3,
      name: 'Atorvastatin',
      genericName: 'Atorvastatin Calcium',
      brandName: 'Lipitor',
      dosage: '20mg',
      frequency: 'Once daily (evening)',
      prescribedBy: 'Dr. Jennifer Brown',
      specialty: 'Internal Medicine',
      startDate: '2025-01-10',
      status: 'active',
      instructions: 'Take in the evening. Avoid grapefruit juice.',
      sideEffects: ['Muscle pain', 'Joint pain', 'Headache'],
      purpose: 'Cholesterol management',
      category: 'Cardiovascular',
      therapeuticClass: 'Statin',
      refillsRemaining: 2,
      nextRefill: '2025-08-10',
      pharmacy: 'Walgreens - Oak Ave',
      interactions: ['Warfarin', 'Grapefruit juice'],
      adherenceScore: 95,
      lastTaken: '2025-07-27 21:00',
    },
  ];

  const [medications, setMedications] = useState(sampleMedications);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedMedication, setSelectedMedication] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [expandedCards, setExpandedCards] = useState(new Set());

  const categories = [...new Set(medications.map(med => med.category))];

  const filteredMedications = medications.filter(med => {
    const matchesSearch = med.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         med.prescribedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || med.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || med.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 border-green-200';
      case 'completed': return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'discontinued': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Cardiovascular': return <Heart className="h-4 w-4 text-white" />;
      case 'Endocrine': return <Activity className="h-4 w-4 text-white" />;
      case 'Psychiatric': return <Brain className="h-4 w-4 text-white" />;
      default: return <Pill className="h-4 w-4 text-white" />;
    }
  };

  const getCategoryGradient = (category) => {
    switch (category) {
      case 'Cardiovascular': return 'from-red-400 to-red-500';
      case 'Endocrine': return 'from-blue-400 to-blue-500';
      case 'Psychiatric': return 'from-purple-400 to-purple-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getAdherenceColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  const toggleCardExpansion = (medicationId) => {
    const newExpanded = new Set(expandedCards);
    if (newExpanded.has(medicationId)) {
      newExpanded.delete(medicationId);
    } else {
      newExpanded.add(medicationId);
    }
    setExpandedCards(newExpanded);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg">
              <Pill className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Medications</h2>
              <p className="text-sm text-gray-600">
                {medications.filter(med => med.status === 'active').length} active medications
              </p>
            </div>
          </div>
          <button className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium">
            <Plus className="h-4 w-4" />
            <span>Add Medication</span>
          </button>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-md border border-gray-400 p-4">
          <div className="flex flex-col lg:flex-row space-y-3 lg:space-y-0 lg:space-x-4">
            <div className="relative flex-1">
              <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search medications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2.5 w-full border-2 border-gray-400 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 text-gray-600"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 border-2 border-gray-400 rounded-xl focus:ring-2 focus:ring-green-500 text-gray-600"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="discontinued">Discontinued</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2.5 border-2 border-gray-400 rounded-xl focus:ring-2 focus:ring-green-500 text-gray-600"
            >
              <option value="all">All Categories</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Medications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredMedications.map(med => (
            <div key={med.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
              {/* Card Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 bg-gradient-to-br ${getCategoryGradient(med.category)} rounded-lg shadow-md`}>
                      {getCategoryIcon(med.category)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{med.name}</h3>
                      <p className="text-sm text-gray-500">{med.brandName}</p>
                      <p className="text-xs text-gray-400 mt-1">{med.dosage} • {med.frequency}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(med.status)}`}>
                    {med.status}
                  </span>
                </div>

                {/* Quick Info */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500">Prescribed by</p>
                    <p className="text-sm font-medium text-gray-900">{med.prescribedBy}</p>
                    <p className="text-xs text-gray-400">{med.specialty}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500">Purpose</p>
                    <p className="text-sm font-medium text-gray-900">{med.purpose}</p>
                    <p className="text-xs text-gray-400">{med.therapeuticClass}</p>
                  </div>
                </div>

                {/* Adherence Score */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-gray-600">Adherence Score</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${getAdherenceColor(med.adherenceScore)}`}>
                      {med.adherenceScore}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${med.adherenceScore >= 90 ? 'bg-green-500' : med.adherenceScore >= 80 ? 'bg-yellow-500' : 'bg-red-500'}`}
                      style={{ width: `${med.adherenceScore}%` }}
                    />
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedCards.has(med.id) && (
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-3 animate-fadeIn">
                    <div>
                      <p className="text-xs font-semibold text-gray-600 mb-1">Instructions</p>
                      <p className="text-sm text-gray-700">{med.instructions}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-600 mb-1">Common Side Effects</p>
                      <div className="flex flex-wrap gap-2">
                        {med.sideEffects.map((effect, idx) => (
                          <span key={idx} className="px-2 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">
                            {effect}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-gray-600 mb-1">Interactions</p>
                      <div className="flex flex-wrap gap-2">
                        {med.interactions.map((interaction, idx) => (
                          <span key={idx} className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">
                            {interaction}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <p className="text-xs text-gray-500">Refills Remaining</p>
                        <p className="text-sm font-medium text-gray-900">{med.refillsRemaining}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Next Refill</p>
                        <p className="text-sm font-medium text-gray-900">{med.nextRefill}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => toggleCardExpansion(med.id)}
                    className="flex items-center space-x-1 text-sm text-green-600 hover:text-green-700 font-medium"
                  >
                    {expandedCards.has(med.id) ? (
                      <>
                        <ChevronUp className="h-4 w-4" />
                        <span>Show Less</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="h-4 w-4" />
                        <span>Show More</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={() => {
                      setSelectedMedication(med);
                      setShowDetailModal(true);
                    }}
                    className="flex items-center space-x-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg hover:bg-green-200 transition-colors text-sm font-medium"
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMedications.length === 0 && (
          <div className="text-center py-12">
            <Pill className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No medications found</p>
          </div>
        )}

        {/* Detail Modal */}
        {showDetailModal && selectedMedication && (
          <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-400 p-6 flex justify-between items-center">
                <h3 className="text-2xl font-bold text-gray-900">{selectedMedication.name}</h3>
                <button onClick={() => setShowDetailModal(false)} className="p-2 hover:bg-gray-100 rounded-lg">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-blue-500">Generic Name</p>
                    <p className="font-medium text-gray-700">{selectedMedication.genericName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-500">Brand Name</p>
                    <p className="font-medium text-gray-700">{selectedMedication.brandName}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-500">Dosage</p>
                    <p className="font-medium text-gray-700">{selectedMedication.dosage}</p>
                  </div>
                  <div>
                    <p className="text-sm text-blue-500">Frequency</p>
                    <p className="font-medium text-gray-700">{selectedMedication.frequency}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-blue-500 mb-2">Full Instructions</p>
                  <p className="font-medium text-gray-700">{selectedMedication.instructions}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicationsTab;