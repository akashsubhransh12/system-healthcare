export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  contact: string;
  medicalHistory: string;
  lastVisit?: string;
  bloodGroup?: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
}

export interface AnalysisResult {
  analysis: string;
  findings: string[];
  suggestedMedicines: string[];
  confidenceScore: number;
  formFields: { [key: string]: any };
}

export enum ReportType {
  XRAY = "X-Ray / Radiology",
  BLOOD_REPORT = "Pathology / Blood Report",
  MRI_CT = "MRI / CT Scan",
  ULTRASOUND = "Ultrasound",
  OTHER = "General Document"
}
