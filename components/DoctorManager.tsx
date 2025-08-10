import React, { useState, useEffect } from 'react';
import { useAppContext } from '../contexts/AppContext';
import { Doctor, DoctorSpecialization, Gender } from '../types';
import Button from './ui/Button';
import Card from './ui/Card';
import Modal from './ui/Modal';
import Input from './ui/Input';
import Select from './ui/Select';

const emptyDoctorForm = {
    name: '',
    specialization: DoctorSpecialization.GENERAL_PRACTITIONER,
    gender: Gender.MALE,
    location: '',
    availability: '',
};

type DoctorFormData = Omit<Doctor, 'id'|'avatar'|'availability'> & { availability: string };

const DoctorManager: React.FC = () => {
    const { doctors, addDoctor, updateDoctor, deleteDoctor } = useAppContext();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
    const [formData, setFormData] = useState<DoctorFormData>(emptyDoctorForm);

    useEffect(() => {
        if (editingDoctor) {
            setFormData({
                ...editingDoctor,
                availability: editingDoctor.availability.join(', '),
            });
        } else {
            setFormData(emptyDoctorForm);
        }
    }, [editingDoctor]);

    const openAddModal = () => {
        setEditingDoctor(null);
        setIsModalOpen(true);
    };

    const openEditModal = (doctor: Doctor) => {
        setEditingDoctor(doctor);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingDoctor(null);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = () => {
        const doctorData = { ...formData, availability: formData.availability.split(',').map(s => s.trim()) };
        if (editingDoctor) {
            updateDoctor({ ...doctorData, id: editingDoctor.id, avatar: editingDoctor.avatar });
        } else {
            addDoctor(doctorData);
        }
        closeModal();
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-light">Doctor Management</h1>
                    <p className="text-text-secondary mt-1">Add, edit, or remove doctor profiles.</p>
                </div>
                <Button onClick={openAddModal}>Add New Doctor</Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {doctors.map(doctor => (
                    <Card key={doctor.id} className="flex flex-col">
                        <div className="flex items-center mb-4">
                            <img src={doctor.avatar} alt={doctor.name} className="w-16 h-16 rounded-full mr-4" />
                            <div>
                                <h3 className="font-bold text-lg text-light">{doctor.name}</h3>
                                <p className="text-primary font-medium">{doctor.specialization}</p>
                            </div>
                        </div>
                        <div className="text-sm text-text-secondary space-y-2 flex-grow">
                            <p><strong>Gender:</strong> {doctor.gender}</p>
                            <p><strong>Location:</strong> {doctor.location}</p>
                            <p><strong>Availability:</strong> {doctor.availability.join(', ')}</p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-gray-700 flex justify-end gap-2">
                            <Button variant="ghost" onClick={() => openEditModal(doctor)}>Edit</Button>
                            <Button variant="danger" onClick={() => deleteDoctor(doctor.id)}>Delete</Button>
                        </div>
                    </Card>
                ))}
            </div>

            <Modal isOpen={isModalOpen} onClose={closeModal} title={editingDoctor ? 'Edit Doctor Profile' : 'Add New Doctor'}>
                <div className="space-y-4">
                    <Input label="Full Name" name="name" value={formData.name} onChange={handleInputChange} />
                    <Select label="Specialization" name="specialization" value={formData.specialization} onChange={handleInputChange}>
                        {Object.values(DoctorSpecialization).map(spec => <option key={spec} value={spec}>{spec}</option>)}
                    </Select>
                    <Select label="Gender" name="gender" value={formData.gender} onChange={handleInputChange}>
                        {Object.values(Gender).map(g => <option key={g} value={g}>{g}</option>)}
                    </Select>
                    <Input label="Location" name="location" value={formData.location} onChange={handleInputChange} />
                    <Input label="Availability (comma-separated)" name="availability" value={formData.availability} onChange={handleInputChange} placeholder="e.g., Mon 9-12, Tue 14-17"/>
                    <div className="flex justify-end gap-2 pt-4">
                        <Button variant="ghost" onClick={closeModal}>Cancel</Button>
                        <Button onClick={handleSubmit}>{editingDoctor ? 'Save Changes' : 'Add Doctor'}</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default DoctorManager;