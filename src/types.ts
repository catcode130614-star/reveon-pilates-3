export interface Instructor {
  id: string;
  name: string;
  role: string;
  specialization: string;
  image: string;
  bio: string;
  certifications: string[];
}

export interface Program {
  id: string;
  title: string;
  type: string;
  description: string;
  icon: string;
  bgColor: string;
  accentColor: string;
  features: string[];
  pricePerSession: number;
}

export interface Facility {
  id: string;
  title: string;
  image: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface BookingState {
  programId: string;
  instructorId: string;
  date: string;
  timeSlot: string;
  userName: string;
  phone: string;
  experienceLevel: 'beginner' | 'intermediate' | 'advanced';
  message: string;
}
