import React from 'react';
import Card from './ui/Card';
import { useAppContext } from '../contexts/AppContext';
import { Link } from 'react-router-dom';
import { Appointment, QueuePatient, QueueStatus, AppointmentStatus } from '../types';
import Badge from './ui/Badge';
import { UsersIcon, CalendarDaysIcon, MedicalIcon } from './icons/Icons';

const StatCard: React.FC<{ icon: React.ReactNode, title: string, value: string | number, color: string }> = ({ icon, title, value, color }) => (
    <Card className="flex items-center p-4">
        <div className={`p-3 rounded-full mr-4 ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-text-secondary">{title}</p>
            <p className="text-2xl font-bold text-light">{value}</p>
        </div>
    </Card>
);

const Dashboard: React.FC = () => {
    const { queue, appointments, doctors } = useAppContext();

    const waitingPatients = queue.filter(p => p.status === QueueStatus.WAITING).length;
    const upcomingAppointments = appointments.filter(a => a.status === AppointmentStatus.BOOKED && new Date(a.startTime) >= new Date()).length;

    const recentAppointments = appointments
        .filter(a => a.status === AppointmentStatus.BOOKED)
        .sort((a, b) => new Date(a.startTime).getTime() - new Date(b.startTime).getTime())
        .slice(0, 5);
        
    const currentQueue = queue
        .filter(p => p.status === QueueStatus.WAITING || p.status === QueueStatus.WITH_DOCTOR)
        .slice(0, 5);

    return (
        <div className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold text-light">Dashboard</h1>
                <p className="text-text-secondary mt-1">Welcome! Here's a summary of today's activities.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard icon={<UsersIcon className="h-6 w-6 text-yellow-400"/>} title="Patients in Queue" value={waitingPatients} color="bg-yellow-500/10" />
                <StatCard icon={<CalendarDaysIcon className="h-6 w-6 text-blue-400"/>} title="Upcoming Appointments" value={upcomingAppointments} color="bg-blue-500/10" />
                <StatCard icon={<MedicalIcon className="h-6 w-6 text-emerald-400"/>} title="Available Doctors" value={doctors.length} color="bg-emerald-500/10" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <Card>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-light">Current Queue</h2>
                        <Link to="/queue" className="text-sm font-medium text-primary hover:underline">View All</Link>
                    </div>
                    <div className="space-y-3">
                        {currentQueue.length > 0 ? currentQueue.map(p => (
                            <div key={p.id} className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
                                <div>
                                    <p className="font-semibold text-light">#{p.queueNumber} - {p.name}</p>
                                    <p className="text-sm text-text-secondary">{p.doctor?.name || 'Any Doctor'}</p>
                                </div>
                                <Badge status={p.status} />
                            </div>
                        )) : <p className="text-text-secondary text-center py-4">The queue is empty.</p>}
                    </div>
                </Card>

                <Card>
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-semibold text-light">Upcoming Appointments</h2>
                        <Link to="/appointments" className="text-sm font-medium text-primary hover:underline">View All</Link>
                    </div>
                    <div className="space-y-3">
                        {recentAppointments.length > 0 ? recentAppointments.map(a => (
                            <div key={a.id} className="flex justify-between items-center p-3 bg-dark-bg rounded-lg">
                                <div>
                                    <p className="font-semibold text-light">{a.patientName}</p>
                                    <p className="text-sm text-text-secondary">{a.doctor.name} - {a.doctor.specialization}</p>
                                </div>
                                <span className="text-sm font-medium text-text-secondary">{new Date(a.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                        )) : <p className="text-text-secondary text-center py-4">No upcoming appointments.</p>}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default Dashboard;