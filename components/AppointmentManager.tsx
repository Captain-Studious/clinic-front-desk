import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { AppointmentStatus, Doctor } from '../types';
import Button from './ui/Button';
import Card from './ui/Card';
import Modal from './ui/Modal';
import Input from './ui/Input';
import Select from './ui/Select';
import Badge from './ui/Badge';

const AppointmentManager: React.FC = () => {
    const { appointments, addAppointment, updateAppointmentStatus, doctors } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({ patientName: '', doctorId: '', date: '', time: '' });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleBookAppointment = () => {
        const { patientName, doctorId, date, time } = formData;
        if (patientName && doctorId && date && time) {
            const doctor = doctors.find(d => d.id === parseInt(doctorId));
            if (doctor) {
                const [year, month, day] = date.split('-').map(Number);
                const [hour, minute] = time.split(':').map(Number);
                const startTime = new Date(year, month - 1, day, hour, minute);

                addAppointment({ patientName, doctor, startTime });
                setIsModalOpen(false);
                setFormData({ patientName: '', doctorId: '', date: '', time: '' });
            }
        }
    };
    
    const sortedAppointments = [...appointments].sort((a,b) => new Date(b.startTime).getTime() - new Date(a.startTime).getTime());

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                 <div>
                    <h1 className="text-3xl font-bold text-light">Appointment Management</h1>
                    <p className="text-text-secondary mt-1">Book, reschedule, or cancel appointments.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>Book New Appointment</Button>
            </div>

            <Card>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Patient</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Doctor</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Date & Time</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-dark divide-y divide-gray-700">
                            {sortedAppointments.map((app) => (
                                <tr key={app.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-light">{app.patientName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                                        {app.doctor.name}
                                        <div className="text-xs text-gray-500">{app.doctor.specialization}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">
                                        {new Date(app.startTime).toLocaleDateString()}
                                        <div className="text-xs text-gray-500">{new Date(app.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <Badge status={app.status} />
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        <Select
                                            value={app.status}
                                            onChange={(e) => updateAppointmentStatus(app.id, e.target.value as AppointmentStatus)}
                                            className="text-xs w-36 py-1"
                                        >
                                            {Object.values(AppointmentStatus).map(s => <option key={s} value={s}>{s}</option>)}
                                        </Select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {appointments.length === 0 && <p className="text-center py-8 text-text-secondary">No appointments found.</p>}
                </div>
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Book New Appointment">
                <div className="space-y-4">
                    <Input label="Patient Name" name="patientName" value={formData.patientName} onChange={handleInputChange} />
                    <Select label="Doctor" name="doctorId" value={formData.doctorId} onChange={handleInputChange}>
                        <option value="">Select a doctor</option>
                        {doctors.map(d => <option key={d.id} value={d.id}>{d.name} - {d.specialization}</option>)}
                    </Select>
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Date" name="date" type="date" value={formData.date} onChange={handleInputChange} />
                        <Input label="Time" name="time" type="time" value={formData.time} onChange={handleInputChange} />
                    </div>
                    <div className="flex justify-end gap-2 pt-4">
                        <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleBookAppointment}>Book Appointment</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default AppointmentManager;