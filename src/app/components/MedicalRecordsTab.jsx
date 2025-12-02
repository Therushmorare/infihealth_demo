import React, { useState } from 'react';
import { FileText, Search, Download, Eye, Calendar, User, Filter, X, FolderOpen, Clock } from 'lucide-react';

const MedicalRecordsTab = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [showRecordModal, setShowRecordModal] = useState(false);

  const medicalRecords = [
    {
      id: 1,
      title: 'Annual Physical Examination',
      category: 'Exam Reports',
      date: '2025-07-15',
      doctor: 'Dr. Sarah Wilson',
      fileType: 'PDF',
      size: '2.4 MB',
      content: `ANNUAL PHYSICAL EXAMINATION REPORT

Patient: Nombuso Simelane
Date: July 15, 2025
Provider: Dr. Sarah Wilson, MD

CHIEF COMPLAINT:
Annual routine physical examination

VITAL SIGNS:
Blood Pressure: 118/76 mmHg
Heart Rate: 68 bpm
Temperature: 98.4°F
Weight: 145 lbs
Height: 5'6"
BMI: 23.4 (Normal)

REVIEW OF SYSTEMS:
Cardiovascular: No chest pain, palpitations, or shortness of breath
Respiratory: No cough, wheezing, or difficulty breathing
Gastrointestinal: No nausea, vomiting, or abdominal pain
Neurological: No headaches, dizziness, or weakness

PHYSICAL EXAMINATION:
General: Well-appearing, alert and oriented
HEENT: Normal examination
Cardiovascular: Regular rate and rhythm, no murmurs
Pulmonary: Clear to auscultation bilaterally
Abdomen: Soft, non-tender, no masses
Extremities: No edema or deformities

ASSESSMENT AND PLAN:
Overall excellent health status. Continue current lifestyle habits including regular exercise and balanced diet. Recommend annual follow-up. All screening tests up to date.`
    },
    {
      id: 2,
      title: 'Blood Work - Comprehensive Metabolic Panel',
      category: 'Lab Results',
      date: '2025-07-10',
      doctor: 'Dr. Michael Brown',
      fileType: 'PDF',
      size: '1.8 MB',
      content: `COMPREHENSIVE METABOLIC PANEL RESULTS

Patient: Nombuso Simelane
Date: July 10, 2025
Ordering Provider: Dr. Michael Brown, MD

GLUCOSE: 89 mg/dL (Normal: 65-99)
BUN: 15 mg/dL (Normal: 7-20)
CREATININE: 0.9 mg/dL (Normal: 0.6-1.2)
SODIUM: 140 mEq/L (Normal: 136-145)
POTASSIUM: 4.2 mEq/L (Normal: 3.5-5.0)
CHLORIDE: 102 mEq/L (Normal: 98-107)
CO2: 24 mEq/L (Normal: 22-28)
CALCIUM: 9.8 mg/dL (Normal: 8.5-10.5)
ALBUMIN: 4.1 g/dL (Normal: 3.5-5.0)
TOTAL PROTEIN: 7.2 g/dL (Normal: 6.0-8.5)
ALT: 22 U/L (Normal: 7-40)
AST: 18 U/L (Normal: 10-40)
ALKALINE PHOSPHATASE: 68 U/L (Normal: 44-147)
TOTAL BILIRUBIN: 0.8 mg/dL (Normal: 0.3-1.2)

INTERPRETATION:
All values within normal limits. No abnormalities detected.`
    },
    {
      id: 3,
      title: 'Cardiology Consultation Report',
      category: 'Specialist Reports',
      date: '2025-06-20',
      doctor: 'Dr. James Smith',
      fileType: 'PDF',
      size: '3.1 MB',
      content: `CARDIOLOGY CONSULTATION REPORT

Patient: Nombuso Simelane
Date: June 20, 2025
Consulting Cardiologist: Dr. James Smith, MD

REASON FOR CONSULTATION:
Evaluation of occasional palpitations reported by patient

HISTORY OF PRESENT ILLNESS:
45-year-old female reports intermittent palpitations occurring 2-3 times per month, lasting 1-2 minutes. No associated chest pain, shortness of breath, or dizziness. Episodes typically occur during periods of stress or after caffeine consumption.

CARDIOVASCULAR EXAMINATION:
Blood Pressure: 120/78 mmHg
Heart Rate: 72 bpm, regular
Heart sounds: S1 and S2 normal, no murmurs, gallops, or rubs
No jugular venous distension
Extremities: No edema, good peripheral pulses

ELECTROCARDIOGRAM:
Normal sinus rhythm, no acute changes

ASSESSMENT:
Likely benign palpitations related to stress and caffeine intake. No evidence of structural heart disease or arrhythmia.

RECOMMENDATIONS:
1. Reduce caffeine intake
2. Stress management techniques
3. Follow-up if symptoms worsen or become more frequent
4. No restrictions on activities`
    },
    {
      id: 4,
      title: 'Chest X-Ray Report',
      category: 'Imaging Studies',
      date: '2025-06-18',
      doctor: 'Dr. Lisa Chen',
      fileType: 'PDF',
      size: '4.2 MB',
      content: `CHEST X-RAY REPORT

Patient: Nombuso Simelane
Date: June 18, 2025
Radiologist: Dr. Lisa Chen, MD

CLINICAL INDICATION:
Pre-operative evaluation

TECHNIQUE:
PA and lateral chest radiographs

FINDINGS:
The lungs are clear bilaterally with no evidence of infiltrate, consolidation, or pneumothorax. The cardiac silhouette is normal in size and configuration. The mediastinum is not widened. No pleural effusion is identified. The bony structures appear intact.

IMPRESSION:
Normal chest radiograph. No acute cardiopulmonary abnormalities.`
    },
    {
      id: 5,
      title: 'Prescription History - Lisinopril',
      category: 'Prescriptions',
      date: '2025-05-15',
      doctor: 'Dr. Sarah Wilson',
      fileType: 'PDF',
      size: '0.8 MB',
      content: `PRESCRIPTION RECORD

Patient: Nombuso Simelane
Date: May 15, 2025
Prescribing Provider: Dr. Sarah Wilson, MD

MEDICATION: Lisinopril 10mg
QUANTITY: 30 tablets
DIRECTIONS: Take one tablet by mouth once daily
REFILLS: 5
DATE PRESCRIBED: May 15, 2025
DATE FILLED: May 16, 2025

INDICATION: Hypertension management

NOTES: Continue current dose. Monitor blood pressure at home. Follow-up in 3 months for medication review.`
    }
  ];

  const categories = ['all', 'Lab Results', 'Exam Reports', 'Specialist Reports', 'Imaging Studies', 'Prescriptions'];

  const filteredRecords = medicalRecords.filter(record => {
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.doctor.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || record.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const openRecordModal = (record) => {
    setSelectedRecord(record);
    setShowRecordModal(true);
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Lab Results': 'bg-blue-100 text-blue-700 border-blue-200',
      'Exam Reports': 'bg-green-100 text-green-700 border-green-200',
      'Specialist Reports': 'bg-purple-100 text-purple-700 border-purple-200',
      'Imaging Studies': 'bg-orange-100 text-orange-700 border-orange-200',
      'Prescriptions': 'bg-pink-100 text-pink-700 border-pink-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  const getCategoryIcon = (category) => {
    const colors = {
      'Lab Results': 'from-blue-400 to-blue-500',
      'Exam Reports': 'from-green-400 to-green-500',
      'Specialist Reports': 'from-purple-400 to-purple-500',
      'Imaging Studies': 'from-orange-400 to-orange-500',
      'Prescriptions': 'from-pink-400 to-pink-500'
    };
    return colors[category] || 'from-gray-400 to-gray-500';
  };

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg">
            <FileText className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Medical Records</h2>
            <p className="text-sm text-gray-600">{filteredRecords.length} {filteredRecords.length === 1 ? 'record' : 'records'} found</p>
          </div>
        </div>
        
        {/* Search Bar */}
        <div className="relative w-full sm:w-auto">
          <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search records, doctors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2.5 w-full sm:w-80 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 bg-white transition-all duration-200"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white rounded-xl shadow-md border border-gray-100 p-4">
        <div className="flex items-center space-x-3 overflow-x-auto pb-2">
          <div className="flex items-center space-x-2 flex-shrink-0">
            <Filter className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-semibold text-gray-700">Category:</span>
          </div>
          <div className="flex space-x-2">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-200'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200 border border-gray-200'
                }`}
              >
                {category === 'all' ? 'All Records' : category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Records Grid */}
      {filteredRecords.length === 0 ? (
        <div className="bg-white rounded-xl shadow-md border border-gray-100 p-16 text-center">
          <div className="max-w-md mx-auto">
            <div className="h-20 w-20 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <FolderOpen className="h-10 w-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {searchTerm || selectedCategory !== 'all' ? 'No matching records found' : 'No Medical Records'}
            </h3>
            <p className="text-gray-500">
              {searchTerm || selectedCategory !== 'all' 
                ? 'Try adjusting your search terms or filters to find what you\'re looking for.'
                : 'Your medical records will appear here once they\'re uploaded by your healthcare provider.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredRecords.map(record => (
            <div 
              key={record.id} 
              className="bg-white rounded-xl shadow-md border border-gray-100 p-6 hover:shadow-xl transition-all duration-300 hover:border-purple-200 group"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 bg-gradient-to-br ${getCategoryIcon(record.category)} rounded-xl flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-200`}>
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-200 line-clamp-2">{record.title}</h3>
                  </div>
                  
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getCategoryColor(record.category)} mb-3`}>
                    {record.category}
                  </span>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="font-medium">{record.doctor}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>{new Date(record.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="bg-gray-100 px-2 py-0.5 rounded text-xs font-medium">{record.fileType}</span>
                      <span className="text-xs">•</span>
                      <span className="text-xs">{record.size}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2 pt-4 border-t border-gray-100">
                    <button 
                      onClick={() => openRecordModal(record)}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg font-medium"
                    >
                      <Eye className="h-4 w-4" />
                      <span>View</span>
                    </button>
                    <button className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all duration-200 font-medium">
                      <Download className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Record Detail Modal */}
      {showRecordModal && selectedRecord && (
        <div className="fixed inset-0 bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl">
            {/* Modal Header */}
            <div className="flex justify-between items-start p-6 border-b border-gray-200 bg-gradient-to-r from-purple-50 to-purple-100">
              <div className="flex items-start space-x-4">
                <div className={`p-3 bg-gradient-to-br ${getCategoryIcon(selectedRecord.category)} rounded-xl shadow-lg`}>
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{selectedRecord.title}</h3>
                  <div className="flex items-center space-x-3 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <User className="h-4 w-4" />
                      <span>{selectedRecord.doctor}</span>
                    </div>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(selectedRecord.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                  </div>
                  <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${getCategoryColor(selectedRecord.category)} mt-2`}>
                    {selectedRecord.category}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="flex items-center space-x-2 px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition-all duration-200 border border-gray-200 font-medium shadow-sm">
                  <Download className="h-4 w-4" />
                  <span>Download</span>
                </button>
                <button 
                  onClick={() => setShowRecordModal(false)}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-white transition-all duration-200"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            {/* Modal Content */}
            <div className="p-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 180px)' }}>
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8 border border-gray-200">
                <pre className="font-mono text-sm leading-relaxed whitespace-pre-wrap text-gray-800">
                  {selectedRecord.content}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalRecordsTab;