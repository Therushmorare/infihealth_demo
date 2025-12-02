"use client"

import React, { useState } from 'react';
import Header from './components/Header';
import OverviewTab from './components/OverviewTab';
import MedicalRecordsTab from './components/MedicalRecordsTab';
import MedicationsTab from './components/MedicationsTab';
import { 
  mockPatient, 
  mockVitals, 
  mockAppointments, 
  mockMedications, 
  mockLabResults 
} from './data/mockData';

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <OverviewTab 
            patient={mockPatient} 
            vitals={mockVitals} 
            appointments={mockAppointments}
            medications={mockMedications}
          />
        );
      case 'appointments':
        return <AppointmentsTab appointments={mockAppointments} />;
      case 'medical-records':
        return <MedicalRecordsTab />;
      case 'medications':
        return <MedicationsTab medications={mockMedications} />;
      case 'lab-results':
        return (
          <OverviewTab 
            patient={mockPatient} 
            vitals={mockVitals} 
            appointments={mockAppointments}
            medications={mockMedications}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        patient={mockPatient} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderActiveTab()}
      </main>
    </div>
  );
};

export default App;