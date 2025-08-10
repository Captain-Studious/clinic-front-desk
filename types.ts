
export enum DoctorSpecialization {
  GENERAL_PRACTITIONER = 'General Practitioner',
  CARDIOLOGIST = 'Cardiologist',
  DERMATOLOGIST = 'Dermatologist',
  ORTHOPEDICS = 'Orthopedics',
  PEDIATRICS = 'Pediatrics',
  NEUROLOGIST = 'Neurologist',
}

export enum Gender {
    MALE = 'Male',
    FEMALE = 'Female',
    OTHER = 'Other',
}

export interface Doctor {
  id: number;
  name: string;
  specialization: DoctorSpecialization;
  gender: Gender;
  location: string;
  availability: string[];
  avatar: string;
}

export enum QueueStatus {
  WAITING = 'Waiting',
  WITH_DOCTOR = 'With Doctor',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export interface QueuePatient {
  id: number;
  queueNumber: number;
  name: string;
  status: QueueStatus;
  doctor: Doctor | null;
}

export enum AppointmentStatus {
  BOOKED = 'Booked',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
  RESCHEDULED = 'Rescheduled',
}

export interface Appointment {
  id: number;
  patientName: string;
  doctor: Doctor;
  startTime: Date;
  endTime: Date;
  status: AppointmentStatus;
}
