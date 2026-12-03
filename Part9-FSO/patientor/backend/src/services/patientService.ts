import patientsData from '../../data/patients.ts';
import type { Patient, NonSensitivePatient, NewEntry, NewPatient, Entry } from '../types.ts';
import { v1 as uuid } from 'uuid';

const getEntries = (): Patient[] => {
  return patientsData;
};

const getEntry = (id: string): Patient | undefined => {
  return patientsData.find((patient) => patient.id === id);
};

const getNonSensitiveEntries = (): NonSensitivePatient[] => {
  return patientsData.map(({ ssn: _ssn, ...rest }) => rest);
};

const addEntry = (entry: NewPatient): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    ...entry,
    entries: entry.entries.map((newEntry) => ({
      id: uuid(),
      ...newEntry,
    })),
  };
  patientsData.push(newPatient);
  return newPatient;
};

const addPatientEntry = (patientId: string, entry: NewEntry): Entry | undefined => {
  const patient = getEntry(patientId);
  if (!patient) {
    return undefined;
  }

  const newEntry: Entry = {
    id: uuid(),
    ...entry,
  };
  patient.entries.push(newEntry);
  return newEntry;
};

export default { getEntries, getNonSensitiveEntries, addEntry, getEntry, addPatientEntry };