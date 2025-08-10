
import { Doctor, Appointment, QueuePatient, DoctorSpecialization, Gender, QueueStatus, AppointmentStatus } from './types';

export const MOCK_DOCTORS: Doctor[] = [
  {
    id: 1,
    name: 'Dr. Evelyn Reed',
    specialization: DoctorSpecialization.CARDIOLOGIST,
    gender: Gender.FEMALE,
    location: 'Cardiology Wing, 2nd Floor',
    availability: ['Mon 9:00-12:00', 'Wed 14:00-17:00', 'Fri 9:00-12:00'],
    avatar: 'https://picsum.photos/seed/evelyn/200'
  },
  {
    id: 2,
    name: 'Dr. Samuel Chen',
    specialization: DoctorSpecialization.DERMATOLOGIST,
    gender: Gender.MALE,
    location: 'Dermatology Clinic, 1st Floor',
    availability: ['Tue 10:00-13:00', 'Thu 15:00-18:00'],
    avatar: 'https://picsum.photos/seed/samuel/200'
  },
  {
    id: 3,
    name: 'Dr. Maria Garcia',
    specialization: DoctorSpecialization.PEDIATRICS,
    gender: Gender.FEMALE,
    location: 'Pediatrics Ward, 3rd Floor',
    availability: ['Mon 8:00-16:00', 'Tue 8:00-16:00', 'Wed 8:00-12:00'],
    avatar: 'https://picsum.photos/seed/maria/200'
  },
  {
    id: 4,
    name: 'Dr. Ben Carter',
    specialization: DoctorSpecialization.GENERAL_PRACTITIONER,
    gender: Gender.MALE,
    location: 'General Clinic, Ground Floor',
    availability: ['Mon-Fri 9:00-17:00'],
    avatar: 'https://picsum.photos/seed/ben/200'
  },
];

export const MOCK_QUEUE: QueuePatient[] = [
  { id: 1, queueNumber: 1, name: 'John Doe', status: QueueStatus.WAITING, doctor: MOCK_DOCTORS[3] },
  { id: 2, queueNumber: 2, name: 'Jane Smith', status: QueueStatus.WAITING, doctor: MOCK_DOCTORS[3] },
  { id: 3, queueNumber: 3, name: 'Peter Jones', status: QueueStatus.WAITING, doctor: MOCK_DOCTORS[1] },
];

const today = new Date();
export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: 1,
    patientName: 'Alice Johnson',
    doctor: MOCK_DOCTORS[0],
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 30),
    status: AppointmentStatus.BOOKED,
  },
  {
    id: 2,
    patientName: 'Bob Williams',
    doctor: MOCK_DOCTORS[1],
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 10, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1, 10, 30),
    status: AppointmentStatus.BOOKED,
  },
  {
    id: 3,
    patientName: 'Charlie Brown',
    doctor: MOCK_DOCTORS[2],
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 30),
    status: AppointmentStatus.COMPLETED,
  },
  {
    id: 4,
    patientName: 'Diana Prince',
    doctor: MOCK_DOCTORS[0],
    startTime: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 11, 0),
    endTime: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 11, 30),
    status: AppointmentStatus.CANCELLED,
  },
];
