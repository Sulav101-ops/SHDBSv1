export interface Notice {
  id: string;
  title: string;
  date: string;
  category: 'Examination' | 'Admission' | 'Administrative' | 'Holiday' | 'Academic';
  isUrgent?: boolean;
  circularNo: string;
  summary: string;
  content: string;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: 'Sports' | 'Cultural' | 'Academic' | 'Competition' | 'Celebration';
  description: string;
  image?: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Campus' | 'Science & Labs' | 'Sports' | 'Cultural' | 'Classrooms';
  image: string;
  caption: string;
  date?: string;
}

export interface AcademicLevel {
  id: string;
  name: string;
  grades: string;
  ageGroup: string;
  description: string;
  curriculum: string[];
  keyFeatures: string[];
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  iconName: string;
  image?: string;
  specs: string[];
}

export interface ApplicationFormData {
  studentName: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  gradeApplying: string;
  previousSchool: string;
  previousGrade: string;
  previousGpa: string;
  fatherName: string;
  motherName: string;
  primaryPhone: string;
  email: string;
  address: string;
  needsTransportation: boolean;
  medicalConditions?: string;
}
