import express, { type Response } from 'express';
import patientService from '../services/patientService.ts';
import type { Entry, Patient, NonSensitivePatient } from '../types.ts';
import { parseNewEntry, parseNewPatient } from '../utils.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatient[]>) => {
    const data = patientService.getNonSensitiveEntries();
    res.send(data);
});

router.get('/:id', (req, res: Response<Patient | { error: string }>) => {
    const patient = patientService.getEntry(req.params.id);
    if (patient) {
        res.send(patient);
    } else {
        res.status(404).send({ error: 'Patient not found' });
    }
});

router.post('/', (req, res: Response<Patient | { error: string }>) => {
    try {
        const newPatient = parseNewPatient(req.body);
        const addedPatient = patientService.addEntry(newPatient);
        return res.status(200).send(addedPatient);
    } catch (error: unknown) {
        if (error instanceof Error) {
            return res.status(400).send({ error: error.message });
        }
        return res.status(400).send({ error: 'malformatted parameters' });
    }
});

router.post('/:id/entries', (req, res: Response<Entry | { error: string }>) => {
    try {
        const newEntry = parseNewEntry(req.body);
        const addedEntry = patientService.addPatientEntry(req.params.id, newEntry);
        if (!addedEntry) {
            return res.status(404).send({ error: 'Patient not found' });
        }
        return res.status(201).send(addedEntry);
    } catch (error: unknown) {
        if (error instanceof Error) {
            return res.status(400).send({ error: error.message });
        }
        return res.status(400).send({ error: 'malformatted parameters' });
    }
});

export default router;