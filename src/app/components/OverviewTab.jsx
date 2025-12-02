"use client"

import React from 'react';
import { 
  User, 
  Activity, 
  Heart, 
  Thermometer, 
  Weight, 
  Droplets, 
  Phone, 
  Mail, 
  MapPin, 
  FileText,
  Pill,
  TrendingUp,
  Calendar,
  Clock
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Sample data
const samplePatient = {
  name: "Sarah Johnson",
  dateOfBirth: "March 15, 1985",
  email: "sarah.johnson@email.com",
  phone: "+1 (555) 123-4567",
  address: "123 Main Street, Springfield, IL 62701",
  bloodType: "A+",
  allergies: ["Penicillin", "Peanuts"]
};

const sampleVitals = [
  { id: 1, type: 'Blood Pressure', value: '120/80', unit: 'mmHg', date: '2024-12-01', status: 'normal' },
  { id: 2, type: 'Heart Rate', value: '72', unit: 'bpm', date: '2024-12-01', status: 'normal' },
  { id: 3, type: 'Temperature', value: '98.6', unit: '°F', date: '2024-12-01', status: 'normal' },
  { id: 4, type: 'Weight', value: '165', unit: 'lbs', date: '2024-12-01', status: 'normal' }
];

const sampleAppointments = [
  { id: 1, doctor: 'Dr. Michael Chen', specialty: 'Cardiologist', date: '2024-12-05', time: '10:00 AM', status: 'upcoming' },
  { id: 2, doctor: 'Dr. Emily Rodriguez', specialty: 'General Practitioner', date: '2024-12-12', time: '2:30 PM', status: 'upcoming' }
];

const sampleMedications = [
  { id: 1, name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', prescribedBy: 'Dr. Chen' },
  { id: 2, name: 'Metformin', dosage: '500mg', frequency: 'Twice daily', prescribedBy: 'Dr. Rodriguez' },
  { id: 3, name: 'Atorvastatin', dosage: '20mg', frequency: 'Once daily', prescribedBy: 'Dr. Chen' }
];

// Analytics data
const heartRateData = [
  { date: 'Nov 1', value: 68 },
  { date: 'Nov 8', value: 71 },
  { date: 'Nov 15', value: 69 },
  { date: 'Nov 22', value: 72 },
  { date: 'Nov 29', value: 70 },
  { date: 'Dec 1', value: 72 }
];

const bloodPressureData = [
  { date: 'Nov 1', systolic: 118, diastolic: 78 },
  { date: 'Nov 8', systolic: 122, diastolic: 80 },
  { date: 'Nov 15', systolic: 119, diastolic: 79 },
  { date: 'Nov 22', systolic: 121, diastolic: 81 },
  { date: 'Nov 29', systolic: 120, diastolic: 80 },
  { date: 'Dec 1', systolic: 120, diastolic: 80 }
];

const OverviewTab = ({ 
  patient = samplePatient, 
  vitals = sampleVitals, 
  appointments = sampleAppointments, 
  medications = sampleMedications 
}) => {
  return (
    <div className="space-y-6">

        {/* Patient Info Card */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Patient Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                <User className="h-5 w-5 text-blue-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{patient.name}</p>
                <p className="text-xs text-gray-500">DOB: {patient.dateOfBirth}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center">
                <Mail className="h-5 w-5 text-purple-700" />
              </div>
              <p className="text-sm text-gray-900">{patient.email}</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                <Phone className="h-5 w-5 text-green-700" />
              </div>
              <p className="text-sm text-gray-900">{patient.phone}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
                <MapPin className="h-5 w-5 text-orange-700" />
              </div>
              <p className="text-sm text-gray-900">{patient.address}</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-red-200 rounded-xl flex items-center justify-center">
                <Droplets className="h-5 w-5 text-red-700" />
              </div>
              <p className="text-sm text-gray-900">Blood Type: {patient.bloodType}</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-xl flex items-center justify-center">
                <FileText className="h-5 w-5 text-yellow-700" />
              </div>
              <p className="text-sm text-gray-900">Allergies: {patient.allergies.join(', ')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border border-blue-200">
          <div className="flex items-center justify-between mb-2">
            <Activity className="h-8 w-8 text-blue-600" />
            <TrendingUp className="h-5 w-5 text-blue-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Avg Heart Rate</p>
          <p className="text-3xl font-bold text-gray-900">72 <span className="text-lg text-gray-600">bpm</span></p>
          <p className="text-xs text-green-600 mt-1">↑ 2% from last month</p>
        </div>

        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-6 border border-red-200">
          <div className="flex items-center justify-between mb-2">
            <Heart className="h-8 w-8 text-red-600" />
            <TrendingUp className="h-5 w-5 text-red-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Blood Pressure</p>
          <p className="text-3xl font-bold text-gray-900">120/80</p>
          <p className="text-xs text-green-600 mt-1">Normal range</p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border border-purple-200">
          <div className="flex items-center justify-between mb-2">
            <Calendar className="h-8 w-8 text-purple-600" />
            <Clock className="h-5 w-5 text-purple-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Next Appointment</p>
          <p className="text-2xl font-bold text-gray-900">Dec 5</p>
          <p className="text-xs text-gray-600 mt-1">Dr. Chen - Cardiology</p>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl p-6 border border-teal-200">
          <div className="flex items-center justify-between mb-2">
            <Pill className="h-8 w-8 text-teal-600" />
            <FileText className="h-5 w-5 text-teal-600" />
          </div>
          <p className="text-sm text-gray-600 mb-1">Active Medications</p>
          <p className="text-3xl font-bold text-gray-900">{medications.length}</p>
          <p className="text-xs text-gray-600 mt-1">All prescriptions current</p>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Heart Rate Trend */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Heart Rate Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={heartRateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" domain={[60, 80]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#437489', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: 'white'
                }} 
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#437489" 
                strokeWidth={3}
                dot={{ fill: '#437489', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Blood Pressure Trend */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Blood Pressure Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={bloodPressureData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9CA3AF" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9CA3AF" domain={[0, 140]} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#437489', 
                  border: 'none', 
                  borderRadius: '8px',
                  color: 'white'
                }} 
              />
              <Bar dataKey="systolic" fill="#437489" radius={[8, 8, 0, 0]} />
              <Bar dataKey="diastolic" fill="#6a9eb4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Vitals */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Vitals</h3>
          <div className="space-y-3">
            {vitals.map(vital => (
              <div key={vital.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-3">
                  {vital.type === 'Blood Pressure' && (
                    <div className="w-10 h-10 bg-gradient-to-br from-red-100 to-red-200 rounded-xl flex items-center justify-center">
                      <Heart className="h-5 w-5 text-red-600" />
                    </div>
                  )}
                  {vital.type === 'Heart Rate' && (
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
                      <Activity className="h-5 w-5 text-blue-600" />
                    </div>
                  )}
                  {vital.type === 'Temperature' && (
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-100 to-orange-200 rounded-xl flex items-center justify-center">
                      <Thermometer className="h-5 w-5 text-orange-600" />
                    </div>
                  )}
                  {vital.type === 'Weight' && (
                    <div className="w-10 h-10 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center">
                      <Weight className="h-5 w-5 text-green-600" />
                    </div>
                  )}
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{vital.type}</p>
                    <p className="text-xs text-gray-500">{vital.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-900">{vital.value} {vital.unit}</p>
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                    vital.status === 'normal' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {vital.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Appointments</h3>
          <div className="space-y-3">
            {appointments.filter(apt => apt.status === 'upcoming').map(appointment => (
              <div key={appointment.id} className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{appointment.doctor}</p>
                    <p className="text-xs text-gray-600">{appointment.specialty}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-gray-900">{appointment.date}</p>
                    <p className="text-xs text-gray-600">{appointment.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Current Medications */}
      <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Medications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {medications.map(medication => (
            <div key={medication.id} className="p-4 border-2 border-gray-200 rounded-xl hover:border-blue-300 hover:shadow-md transition-all">
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-100 to-teal-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Pill className="h-5 w-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">{medication.name}</p>
                  <p className="text-xs text-gray-600 mt-1">{medication.dosage}</p>
                  <p className="text-xs text-gray-500">{medication.frequency}</p>
                  <p className="text-xs text-gray-400 mt-1">By {medication.prescribedBy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;