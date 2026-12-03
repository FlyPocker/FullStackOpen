import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Button } from '@mui/material';
import patientService from '../../services/patients';
import diagnosisService from '../../services/diagnoses';
import type { Diagnosis, Entry, Patient } from '../../types';
import PatientEntryDetails from './PatientEntryDetails';
import PatientEntryForm from './PatientEntryForm';

const PatientPage = () => {
  const { id } = useParams<{ id: string }>();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [isEntryFormOpen, setIsEntryFormOpen] = useState(false);
  
    useEffect(() => {
    const fetchPatient = async () => {
      if (id) {
        const fetchedPatient = await patientService.getById(id);
        setPatient(fetchedPatient);
      }
    };
    const fetchDiagnoses = async () => {
      const fetchedDiagnoses = await diagnosisService.getAll();
      setDiagnoses(fetchedDiagnoses);
    };

    void fetchPatient();
    void fetchDiagnoses();
  }, [id]);

  if (!patient) {
    return <div>Patient not found</div>;
  }

  const handleEntryAdded = (entry: Entry) => {
    setPatient((currentPatient) => currentPatient
      ? { ...currentPatient, entries: [entry, ...currentPatient.entries] }
      : currentPatient);
  };

  return (
    <div>
      <h2>{patient.name}</h2>
      <p>SSN: {patient.ssn}</p>
      <p>Gender: {patient.gender}</p>
      <p>Occupation: {patient.occupation}</p>
        {!isEntryFormOpen && (
          <Button variant="contained" onClick={() => setIsEntryFormOpen(true)}>
            Add New Entry
          </Button>
        )}
        {isEntryFormOpen && (
          <PatientEntryForm
            patientId={patient.id}
            diagnoses={diagnoses}
            onEntryAdded={handleEntryAdded}
            onClose={() => setIsEntryFormOpen(false)}
          />
        )}
        <h3>Entries</h3>
      {patient.entries.map((entry) => <PatientEntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />)}
    </div>
  );
};

export default PatientPage;