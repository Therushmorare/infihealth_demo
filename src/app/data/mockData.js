// Mock data for the patient portal

export const mockPatient = {
  id: 1,
  name: "Nombuso Simelane",
  email: "nombuso.simelane@email.com",
  phone: "(082) 123-4567",
  address: "123 Plein St, Johannesburg CBD, South Africa",
  dateOfBirth: "2000-04-15",
  bloodType: "A+",
  allergies: ["Penicillin", "Shellfish"],
  emergencyContact: {
    name: "Sibo Simelane",
    phone: "(082) 987-6543",
    relationship: "Mother"
  }
};

export const mockVitals = [
  { 
    id: 1, 
    type: "Blood Pressure", 
    value: "120/80", 
    unit: "mmHg", 
    date: "2025-05-25", 
    status: "normal" 
  },
  { 
    id: 2, 
    type: "Heart Rate", 
    value: "72", 
    unit: "bpm", 
    date: "2025-05-25", 
    status: "normal" 
  },
  { 
    id: 3, 
    type: "Temperature", 
    value: "98.6", 
    unit: "°F", 
    date: "2025-05-25", 
    status: "normal" 
  },
  { 
    id: 4, 
    type: "Weight", 
    value: "145", 
    unit: "lbs", 
    date: "2025-05-25", 
    status: "normal" 
  }
];

export const mockAppointments = [
  { 
    id: 1, 
    doctor: "Dr. Mavuso", 
    specialty: "Cardiology", 
    date: "2025-08-05", 
    time: "10:00 AM", 
    status: "upcoming" 
  },
  { 
    id: 2, 
    doctor: "Dr. Davis", 
    specialty: "General Practice", 
    date: "2025-07-15", 
    time: "2:30 PM", 
    status: "completed" 
  },
  { 
    id: 3, 
    doctor: "Dr. Oumar", 
    specialty: "Dermatology", 
    date: "2025-10-12", 
    time: "3:00 PM", 
    status: "upcoming" 
  }
];

export const mockMedications = [
  { 
    id: 1, 
    name: "Lisinopril", 
    dosage: "10mg", 
    frequency: "Once daily", 
    prescribedBy: "Dr. Panyaza", 
    startDate: "2024-01-15" 
  },
  { 
    id: 2, 
    name: "Metformin", 
    dosage: "500mg", 
    frequency: "Twice daily", 
    prescribedBy: "Dr. Banda", 
    startDate: "2024-03-01" 
  }
];

export const mockLabResults = [
  { 
    id: 1, 
    test: "Complete Blood Count", 
    date: "2024-07-20", 
    status: "Normal", 
    doctor: "Dr. Davis" 
  },
  { 
    id: 2, 
    test: "Lipid Panel", 
    date: "2024-07-20", 
    status: "Slightly High", 
    doctor: "Dr. Smith" 
  },
  { 
    id: 3, 
    test: "HbA1c", 
    date: "2024-06-15", 
    status: "Normal", 
    doctor: "Dr. Davis" 
  }
];