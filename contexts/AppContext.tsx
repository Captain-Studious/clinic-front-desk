
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Doctor, Appointment, QueuePatient, QueueStatus, AppointmentStatus } from '../types';
import { MOCK_DOCTORS, MOCK_APPOINTMENTS, MOCK_QUEUE } from '../constants';

interface AppContextType {
  doctors: Doctor[];
  addDoctor: (doctor: Omit<Doctor, 'id' | 'avatar'>) => void;
  updateDoctor: (doctor: Doctor) => void;
  deleteDoctor: (doctorId: number) => void;
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id' | 'status' | 'endTime'>) => void;
  updateAppointmentStatus: (appointmentId: number, status: AppointmentStatus) => void;
  queue: QueuePatient[];
  addToQueue: (patientName: string, doctor: Doctor | null) => void;
  updateQueueStatus: (patientId: number, status: QueueStatus) => void;
  removeFromQueue: (patientId: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [doctors, setDoctors] = useState<Doctor[]>(MOCK_DOCTORS);
  const [appointments, setAppointments] = useState<Appointment[]>(MOCK_APPOINTMENTS);
  const [queue, setQueue] = useState<QueuePatient[]>(MOCK_QUEUE);

  const addDoctor = (doctorData: Omit<Doctor, 'id' | 'avatar'>) => {
    const newDoctor: Doctor = {
      ...doctorData,
      id: Date.now(),
      avatar: `https://picsum.photos/seed/${Date.now()}/200`,
    };
    setDoctors(prev => [...prev, newDoctor]);
  };

  const updateDoctor = (updatedDoctor: Doctor) => {
    setDoctors(prev => prev.map(doc => doc.id === updatedDoctor.id ? updatedDoctor : doc));
  };

  const deleteDoctor = (doctorId: number) => {
    setDoctors(prev => prev.filter(doc => doc.id !== doctorId));
  };

  const addAppointment = (appointmentData: Omit<Appointment, 'id' | 'status' | 'endTime'>) => {
    const endTime = new Date(appointmentData.startTime.getTime() + 30 * 60000); // 30 min slot
    const newAppointment: Appointment = {
      ...appointmentData,
      id: Date.now(),
      status: AppointmentStatus.BOOKED,
      endTime
    };
    setAppointments(prev => [...prev, newAppointment]);
  };

  const updateAppointmentStatus = (appointmentId: number, status: AppointmentStatus) => {
    setAppointments(prev => prev.map(app => app.id === appointmentId ? { ...app, status } : app));
  };

  const addToQueue = (patientName: string, doctor: Doctor | null) => {
    const newQueueNumber = queue.length > 0 ? Math.max(...queue.map(p => p.queueNumber)) + 1 : 1;
    const newPatient: QueuePatient = {
      id: Date.now(),
      name: patientName,
      queueNumber: newQueueNumber,
      status: QueueStatus.WAITING,
      doctor
    };
    setQueue(prev => [...prev, newPatient]);
  };

  const updateQueueStatus = (patientId: number, status: QueueStatus) => {
    setQueue(prev => prev.map(p => p.id === patientId ? { ...p, status } : p));
  };

  const removeFromQueue = (patientId: number) => {
    setQueue(prev => prev.filter(p => p.id !== patientId));
  }

  const value = {
    doctors,
    addDoctor,
    updateDoctor,
    deleteDoctor,
    appointments,
    addAppointment,
    updateAppointmentStatus,
    queue,
    addToQueue,
    updateQueueStatus,
    removeFromQueue,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
