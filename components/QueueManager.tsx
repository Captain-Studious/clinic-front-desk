import React, { useState } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { QueueStatus, Doctor } from '../types';
import Button from './ui/Button';
import Card from './ui/Card';
import Modal from './ui/Modal';
import Input from './ui/Input';
import Select from './ui/Select';
import Badge from './ui/Badge';

const QueueManager: React.FC = () => {
    const { queue, addToQueue, updateQueueStatus, removeFromQueue, doctors } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [patientName, setPatientName] = useState('');
    const [selectedDoctorId, setSelectedDoctorId] = useState<string>('');

    const handleAddPatient = () => {
        if (patientName.trim()) {
            const selectedDoctor = doctors.find(d => d.id === parseInt(selectedDoctorId)) || null;
            addToQueue(patientName, selectedDoctor);
            setPatientName('');
            setSelectedDoctorId('');
            setIsModalOpen(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-light">Patient Queue</h1>
                    <p className="text-text-secondary mt-1">Manage walk-in patients.</p>
                </div>
                <Button onClick={() => setIsModalOpen(true)}>Add Walk-in Patient</Button>
            </div>
            
            <Card>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-700">
                        <thead className="bg-gray-700/50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Queue #</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Patient Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Assigned Doctor</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-dark divide-y divide-gray-700">
                            {queue.map((patient) => (
                                <tr key={patient.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-primary">#{patient.queueNumber}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-light">{patient.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-text-secondary">{patient.doctor?.name || 'Any Available'}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <Badge status={patient.status} />
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2 flex items-center">
                                        <Select
                                            value={patient.status}
                                            onChange={(e) => updateQueueStatus(patient.id, e.target.value as QueueStatus)}
                                            className="text-xs w-36 py-1"
                                        >
                                            {Object.values(QueueStatus).map(s => <option key={s} value={s}>{s}</option>)}
                                        </Select>
                                        <Button variant="danger" onClick={() => removeFromQueue(patient.id)} className="px-2 py-1 text-xs">Remove</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                     {queue.length === 0 && <p className="text-center py-8 text-text-secondary">The queue is currently empty.</p>}
                </div>
            </Card>

            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add New Patient to Queue">
                <div className="space-y-4">
                    <Input
                        label="Patient Name"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Enter patient's full name"
                    />
                    <Select
                        label="Assign to Doctor (optional)"
                        value={selectedDoctorId}
                        onChange={(e) => setSelectedDoctorId(e.target.value)}
                    >
                        <option value="">Any Available Doctor</option>
                        {doctors.map(doctor => (
                            <option key={doctor.id} value={doctor.id}>{doctor.name} - {doctor.specialization}</option>
                        ))}
                    </Select>
                    <div className="flex justify-end gap-2 pt-4">
                        <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
                        <Button onClick={handleAddPatient}>Add Patient</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default QueueManager;